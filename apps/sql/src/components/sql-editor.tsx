"use client";

import { useCallback } from "react";
import { sql } from "@codemirror/lang-sql";
import { CodeEditor } from "@learn-apps/shared";
import type { ExecutionResult } from "@learn-apps/shared";
import { lintSql } from "../lib/linter";
import { runSql } from "../lib/sql-runner";

interface SqlEditorProps {
  defaultCode: string;
  expectedOutput?: string;
  setupSql?: string;
}

const sqlLanguage = sql();

function storageKeyFor(defaultCode: string, setupSql?: string): string {
  const source = `${setupSql ?? ""}\u0000${defaultCode}`;
  let hash = 2166136261;

  for (let index = 0; index < source.length; index += 1) {
    hash ^= source.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return `sql-editor:${(hash >>> 0).toString(36)}`;
}

function outputText(result: ExecutionResult): string {
  if (result.compilationError) return result.compilationError;
  return `${result.stdout ?? ""}${result.stderr ?? ""}` || "(出力なし)";
}

function renderSqlOutput(result: ExecutionResult) {
  return (
    <pre className="font-mono text-gray-200 whitespace-pre-wrap">
      {outputText(result)}
    </pre>
  );
}

export function SqlEditor({
  defaultCode,
  expectedOutput,
  setupSql,
}: SqlEditorProps) {
  const runner = useCallback(
    (code: string) => runSql(setupSql ? `${setupSql}\n${code}` : code),
    [setupSql],
  );

  const editor = (
    <CodeEditor
      defaultCode={defaultCode}
      expectedOutput={expectedOutput}
      storageKey={storageKeyFor(defaultCode, setupSql)}
      height="auto"
      label="SQL"
      accent="blue"
      langExtension={sqlLanguage}
      runner={runner}
      lintFn={lintSql}
      renderOutput={renderSqlOutput}
    />
  );

  return !setupSql ? (
    <div className="[&_.cm-editor]:min-h-[80px]">{editor}</div>
  ) : (
    <div className="rounded-xl overflow-hidden border border-gray-800 bg-gray-950">
      <div className="border-b border-gray-800 p-3 bg-gray-900/50">
        <span className="text-xs text-gray-500 font-semibold">
          テーブル定義
        </span>
        <pre className="text-xs text-gray-400 mt-1 whitespace-pre-wrap">
          {setupSql}
        </pre>
      </div>
      <div className="[&>div]:rounded-none [&>div]:border-0 [&_.cm-editor]:min-h-[80px]">
        {editor}
      </div>
    </div>
  );
}
