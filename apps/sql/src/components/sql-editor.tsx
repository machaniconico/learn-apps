"use client";

import { useCallback } from "react";
import { sql } from "@codemirror/lang-sql";
import { CodeEditor, storageKeyFor } from "@learn-apps/shared";
import type { ExecutionResult } from "@learn-apps/shared";
import { lintSql } from "../lib/linter";
import { runSql } from "../lib/sql-runner";

interface SqlEditorProps {
  defaultCode: string;
  expectedOutput?: string;
  setupSql?: string;
}

const sqlLanguage = sql();

// NUL separator between setupSql and defaultCode, kept identical to the previous
// inline hash seed so existing autosaved code stays reachable under the same key.
const SEED_SEP = String.fromCharCode(0);

// Split one output row into trimmed cells. The runner emits "a | b | c"; the
// separator row (dashes + "+") has no pipe, so fall back to runs of whitespace.
function splitCells(line: string): string[] {
  if (line.includes("|")) return line.split("|").map((cell) => cell.trim());
  return line
    .trim()
    .split(/\s{2,}/)
    .map((cell) => cell.trim());
}

// Tolerant SQL output comparison. sql.js returns SQLite REAL values as JS
// numbers, so "8333.0" prints as "8333"; comparing cell-by-cell and treating
// numeric cells numerically keeps such equivalent output from reading as a
// mismatch. Rows/cells that differ in count, or expected data with no pipe
// separators at all (legacy .mode-column output the runner never produces),
// return false — which only yields the neutral reference panel, never a
// false "incorrect" verdict.
function sqlOutputEquals(stdout: string, expected: string): boolean {
  if (!expected.includes("|")) return false;

  const actualLines = stdout.trim().split("\n");
  const expectedLines = expected.trim().split("\n");
  if (actualLines.length !== expectedLines.length) return false;

  for (let i = 0; i < expectedLines.length; i += 1) {
    const actualCells = splitCells(actualLines[i]);
    const expectedCells = splitCells(expectedLines[i]);
    if (actualCells.length !== expectedCells.length) return false;

    for (let j = 0; j < expectedCells.length; j += 1) {
      const a = actualCells[j];
      const e = expectedCells[j];
      const an = Number(a);
      const en = Number(e);
      const bothNumeric =
        a !== "" && e !== "" && !Number.isNaN(an) && !Number.isNaN(en);
      if (bothNumeric ? an !== en : a !== e) return false;
    }
  }

  return true;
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
      outputEquals={sqlOutputEquals}
      storageKey={storageKeyFor(
        "sql-editor:",
        `${setupSql ?? ""}${SEED_SEP}${defaultCode}`,
      )}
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
