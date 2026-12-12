import type { Database, QueryExecResult, SqlJsStatic, SqlValue, Statement } from "sql.js";

type SqlRunResult = {
  stdout: string;
  stderr: string;
  exitCode: number;
  compilationError?: string;
};

let initPromise: Promise<SqlJsStatic> | null = null;

async function getSqlJs(): Promise<SqlJsStatic> {
  initPromise ??= (async () => {
    const initSqlJs = (await import("sql.js")).default;
    if (typeof window === "undefined") return initSqlJs();

    // sql.js also caches its initialization promise. Fetch and validate before
    // calling it so a failed download does not poison the underlying factory.
    const response = await fetch("/sql-wasm.wasm");
    if (!response.ok) throw new Error(`SQLite の読み込みに失敗しました（HTTP ${response.status}）。`);
    const wasmBinary = new Uint8Array(await response.arrayBuffer());
    if (!WebAssembly.validate(wasmBinary)) throw new Error("SQLite のファイルが破損しています。");
    return initSqlJs({ wasmBinary });
  })().catch((error: unknown) => {
    initPromise = null;
    throw error;
  });

  return initPromise;
}

function formatValue(value: SqlValue): string {
  if (value === null) return "NULL";
  if (value instanceof Uint8Array) return `[blob ${value.byteLength} bytes]`;
  return String(value);
}

function formatResultSet(result: QueryExecResult): string {
  const rows = result.values.map((row) => row.map(formatValue));
  const widths = result.columns.map((column) => column.length);
  for (const row of rows) {
    for (let index = 0; index < widths.length; index++) {
      widths[index] = Math.max(widths[index], row[index]?.length ?? 0);
    }
  }

  const formatRow = (row: string[]) =>
    row.map((cell, index) => cell.padEnd(widths[index])).join(" | ");

  return [
    formatRow(result.columns),
    widths.map((width) => "-".repeat(width)).join("-+-"),
    ...rows.map(formatRow),
  ].join("\n");
}

function formatResults(results: QueryExecResult[]): string {
  if (results.length === 0) {
    return "クエリを実行しました（結果セットなし）";
  }

  return results.map(formatResultSet).join("\n\n");
}

export async function runSql(code: string): Promise<SqlRunResult> {
  let db: InstanceType<SqlJsStatic["Database"]> | null = null;

  try {
    const sqlJs = await getSqlJs();
    db = new sqlJs.Database();
    const results = db.exec(code);

    return {
      stdout: formatResults(results),
      stderr: "",
      exitCode: 0,
    };
  } catch (error) {
    return {
      stdout: "",
      stderr: error instanceof Error ? error.message : String(error),
      exitCode: 1,
    };
  } finally {
    try {
      db?.close();
    } catch {
      // Keep the runner's contract: SQL execution reports errors, never throws.
    }
  }
}

export type { SqlValue };

export const SQL_RESULT_LIMIT = 200;

export interface SqlTableResult {
  columns: string[];
  rows: SqlValue[][];
  totalRows: number;
  truncated: boolean;
}

export interface SqlSandboxResult extends SqlRunResult {
  tables: SqlTableResult[];
  rowsAffected: number;
}

export interface SqlSchemaTable {
  schema: string;
  name: string;
  columns: { name: string; type: string }[];
  rowCount: number | null;
}

export function quoteSqlIdentifier(name: string): string {
  return `"${name.replaceAll('"', '""')}"`;
}

function readResult(statement: Statement): SqlTableResult {
  const columns = statement.getColumnNames();
  const rows: SqlValue[][] = [];
  let totalRows = 0;
  while (statement.step()) {
    totalRows++;
    if (rows.length < SQL_RESULT_LIMIT) rows.push(statement.get());
  }
  return { columns, rows, totalRows, truncated: totalRows > rows.length };
}

function scalar(db: Database, sql: string): number {
  return Number(db.exec(sql)[0]?.values[0]?.[0]);
}

function executeStatements(db: Database, code: string, tables: SqlTableResult[]) {
  if (code.includes("\0")) throw new Error("SQL 文に NUL 文字が含まれています。");
  let remaining = code;
  while (remaining) {
    let statement: Statement;
    try {
      statement = db.prepare(remaining);
    } catch (error) {
      // SQLite prepared no statement from the trailing whitespace or comments.
      if (error === "Nothing to prepare") break;
      throw error;
    }
    try {
      // sqlite3_sql returns the exact source prefix consumed by sqlite3_prepare,
      // including comments, quoted semicolons, and entire trigger bodies.
      remaining = remaining.slice(statement.getSQL().length);
      const table = readResult(statement);
      if (table.columns.length) tables.push(table);
    } finally {
      statement.free();
    }
  }
}

export class SqlSandboxSession {
  private db: Database | null = null;
  private version = 0;

  async reset(presetSql = ""): Promise<void> {
    const version = ++this.version;
    const sqlJs = await getSqlJs();
    if (version !== this.version) return;

    const next = new sqlJs.Database();
    try {
      if (presetSql) executeStatements(next, presetSql, []);
    } catch (error) {
      next.close();
      throw error;
    }
    this.db?.close();
    this.db = next;
  }

  async run(code: string, signal?: AbortSignal): Promise<SqlSandboxResult> {
    const tables: SqlTableResult[] = [];
    let rowsAffected = 0;
    const version = this.version;
    try {
      const sqlJs = await getSqlJs();
      signal?.throwIfAborted();
      if (version !== this.version) throw new Error("データベースが切り替わりました。");
      const db = this.db ??= new sqlJs.Database();
      const before = scalar(db, "SELECT total_changes()");
      try {
        executeStatements(db, code, tables);
      } finally {
        rowsAffected = scalar(db, "SELECT total_changes()") - before;
      }
      const stdout = tables.length ? tables.map(({ columns, rows, totalRows, truncated }) => {
        const formatted = formatResultSet({ columns, values: rows });
        return truncated ? `${formatted}\n… ${totalRows} 行` : formatted;
      }).join("\n\n") : formatResults([]);
      return { stdout, stderr: "", exitCode: 0, tables, rowsAffected };
    } catch (error) {
      return { stdout: "", stderr: error instanceof Error ? error.message : String(error),
        exitCode: 1, tables, rowsAffected };
    }
  }

  schema(): SqlSchemaTable[] {
    const db = this.db;
    if (!db) return [];
    const tables = (db.exec("PRAGMA table_list")[0]?.values ?? []).flatMap(([schema, name, type]) => {
      if (typeof schema !== "string" || typeof name !== "string" || name.startsWith("sqlite_")
        || (type !== "table" && type !== "virtual")) return [];
      const tableName = quoteSqlIdentifier(name);
      const dbName = quoteSqlIdentifier(schema);
      const columns = (db.exec(`PRAGMA ${dbName}.table_xinfo(${tableName})`)[0]?.values ?? [])
        .map(([, name, type]) => ({ name: String(name), type: String(type) }));
      let rowCount = null;
      try {
        rowCount = scalar(db, `SELECT count(*) FROM ${dbName}.${tableName}`);
      } catch {
        // Broken virtual tables can still expose a schema.
      }
      return [{ schema, name, columns, rowCount }];
    });
    return tables.sort((a, b) => a.schema.localeCompare(b.schema) || a.name.localeCompare(b.name));
  }

  close(): void {
    this.version++;
    this.db?.close();
    this.db = null;
  }
}
