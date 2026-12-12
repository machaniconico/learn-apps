"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FreespaceShell, type CodeEditorHandle, type ExecutionResult } from "@learn-apps/shared";
import { SqlEditor } from "../../components/sql-editor";
import { quoteSqlIdentifier, SqlSandboxSession, type SqlSandboxResult, type SqlSchemaTable } from "../../lib/sql-runner";
import { SqlResults } from "./sql-results";
import { CHALLENGES, PRESETS, TEMPLATES } from "./workspace-data";

type Preset = typeof PRESETS[number];
const control = "min-h-11 rounded-md border border-gray-700 bg-gray-950 px-3 text-sm text-gray-200 focus-visible:outline-2 focus-visible:outline-cyan-300 disabled:opacity-50";
const insertButton = "min-h-11 cursor-pointer rounded-md px-2 text-left font-mono text-sm text-gray-100 hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-cyan-300";
const errorMessage = (error: unknown) => error instanceof Error ? error.message : String(error);

function isSandboxResult(result: ExecutionResult): result is SqlSandboxResult {
  return "tables" in result && Array.isArray(result.tables) && "rowsAffected" in result;
}

export default function SqlFreespacePage() {
  const [session] = useState(() => new SqlSandboxSession());
  const editorRef = useRef<CodeEditorHandle>(null);
  const [preset, setPreset] = useState<Preset>(PRESETS[0]);
  const [schema, setSchema] = useState<SqlSchemaTable[]>([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);
  const [initialized, setInitialized] = useState(false);
  const [version, setVersion] = useState(0);
  const operation = useRef(0);

  const refreshSchema = useCallback(() => {
    try {
      setSchema(session.schema());
    } catch (error) {
      setError(`スキーマを取得できませんでした。 ${errorMessage(error)}`);
    }
  }, [session]);

  const reset = useCallback(async (next: Preset) => {
    const request = ++operation.current;
    setBusy(true);
    setError("");
    setStatus("データベースを読み込んでいます。");
    try {
      await session.reset(next.sql);
      if (request !== operation.current) return;
      setPreset(next);
      setInitialized(true);
      setVersion((value) => value + 1);
      setStatus(`「${next.label}」を読み込みました。`);
      refreshSchema();
    } catch (error) {
      if (request !== operation.current) return;
      setStatus("");
      setError(errorMessage(error));
    } finally {
      if (request === operation.current) setBusy(false);
    }
  }, [refreshSchema, session]);

  useEffect(() => {
    void reset(PRESETS[0]);
    return () => {
      operation.current++;
      session.close();
    };
  }, [reset, session]);

  async function run(code: string, _stdin: string, signal?: AbortSignal) {
    const request = ++operation.current;
    setBusy(true);
    setStatus("");
    setError("");
    try {
      return await session.run(code, signal);
    } finally {
      if (request === operation.current) {
        refreshSchema();
        setBusy(false);
      }
    }
  }

  function choosePreset(next: Preset) {
    if (initialized && !window.confirm("現在のデータベースの変更を破棄しますか？")) return;
    void reset(next);
  }

  const tools = (
    <section aria-label="データベース" className="min-w-0 rounded-xl border border-gray-700 bg-gray-900 p-2 sm:p-3">
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="sql-preset" className="text-sm font-semibold text-gray-100">プリセットDB</label>
        <select id="sql-preset" className={control} value={preset.id} disabled={busy} onChange={(event) => {
          const next = PRESETS.find(({ id }) => id === event.target.value);
          if (next) choosePreset(next);
        }}>
          {PRESETS.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
        </select>
        <button type="button" className={`${control} cursor-pointer hover:bg-gray-800 disabled:cursor-default`}
          disabled={busy} onClick={() => choosePreset(preset)}>DB初期化</button>
        <span role="status" className="text-sm text-gray-300">{status}</span>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-gray-100">{error}</p>}
      <details open className="mt-2 border-t border-gray-700">
        <summary className="min-h-11 cursor-pointer rounded-md px-1 py-3 text-sm font-semibold text-gray-200 focus-visible:outline-2 focus-visible:outline-cyan-300">
          スキーマブラウザ · {schema.length} テーブル
        </summary>
        {schema.length > 0 ? (
          <ul className="grid max-h-64 gap-2 overflow-auto md:grid-cols-2 xl:grid-cols-3">
            {schema.map((table) => (
              <li key={JSON.stringify([table.schema, table.name])} className="min-w-0 rounded-lg border border-gray-700 bg-gray-950 p-1.5">
                <header className="flex flex-wrap items-center justify-between gap-x-2">
                  <button type="button" className={`${insertButton} break-all font-semibold`}
                    aria-label={`テーブル ${table.name} を挿入`}
                    onClick={() => editorRef.current?.insertText(table.schema === "main" ? quoteSqlIdentifier(table.name)
                      : `${quoteSqlIdentifier(table.schema)}.${quoteSqlIdentifier(table.name)}`)}>
                    {table.schema === "main" ? table.name : `${table.schema}.${table.name}`}
                  </button>
                  <span className="px-2 text-xs text-gray-300">{table.rowCount === null ? "行数を取得できません" : `${table.rowCount.toLocaleString("ja-JP")} 行`}</span>
                </header>
                <ul className="flex flex-wrap gap-x-1 border-t border-gray-800">
                  {table.columns.map((column) => (
                    <li key={column.name} className="max-w-full">
                      <button type="button" className={`${insertButton} max-w-full break-all`}
                        aria-label={`${table.name} の列 ${column.name} を挿入`}
                        onClick={() => editorRef.current?.insertText(quoteSqlIdentifier(column.name))}>
                        {column.name} <span className="text-xs text-gray-300">{column.type || "型指定なし"}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        ) : <p className="px-1 pb-2 text-sm text-gray-300">{initialized ? "テーブルがありません。" : "DB を読み込むとテーブルが表示されます。"}</p>}
      </details>
    </section>
  );

  return <FreespaceShell language="sql" title="SQL フリースペース" description="SQLite のデータベースを切り替え、クエリを書いて結果を確かめられます。"
    templates={TEMPLATES} challenges={CHALLENGES} editor={SqlEditor} tools={tools}
    editorOptions={{
      editorRef,
      onRun: run,
      executionVersion: version,
      executionDisabled: busy || !initialized,
      renderOutput: (result) => isSandboxResult(result) ? <SqlResults result={result} /> : undefined,
    }} />;
}
