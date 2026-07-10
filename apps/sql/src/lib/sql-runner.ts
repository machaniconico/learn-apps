type SqlRunResult = {
  stdout: string;
  stderr: string;
  exitCode: number;
  compilationError?: string;
};

type SqlValue = string | number | Uint8Array | null;

type QueryResult = {
  columns: string[];
  values: SqlValue[][];
};

type SqlJsStatic = {
  Database: new () => {
    exec: (code: string) => QueryResult[];
    close: () => void;
  };
};

let SQL: SqlJsStatic | null = null;
let initPromise: Promise<SqlJsStatic> | null = null;

async function getSqlJs(): Promise<SqlJsStatic> {
  if (SQL) return SQL;

  initPromise ??= (async () => {
    const initSqlJs = (await import("sql.js")).default;
    SQL = await initSqlJs({ locateFile: () => "/sql-wasm.wasm" });
    return SQL;
  })();

  return initPromise;
}

function formatValue(value: SqlValue): string {
  if (value === null) return "NULL";
  if (value instanceof Uint8Array) return `[blob ${value.byteLength} bytes]`;
  return String(value);
}

function formatResultSet(result: QueryResult): string {
  const rows = result.values.map((row) => row.map(formatValue));
  const widths = result.columns.map((column, index) =>
    Math.max(
      column.length,
      ...rows.map((row) => row[index]?.length ?? 0),
    ),
  );

  const formatRow = (row: string[]) =>
    row
      .map((cell, index) =>
        index === row.length - 1 ? cell : cell.padEnd(widths[index]),
      )
      .join(" | ");

  return [
    formatRow(result.columns),
    widths.map((width) => "-".repeat(width)).join("-+-"),
    ...rows.map(formatRow),
  ].join("\n");
}

function formatResults(results: QueryResult[]): string {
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
