"use client";

import { useCallback, useMemo } from "react";
import { sql } from "@codemirror/lang-sql";
import { CodeEditor, type ExecutionResult } from "@learn-apps/shared";
import { lintSql } from "../lib/linter";
import { runSql } from "../lib/sql-runner";

interface SqlEditorProps {
  defaultCode: string;
  expectedOutput?: string;
  setupSql?: string;
}

export function SqlEditor({
  defaultCode,
  expectedOutput,
  setupSql,
}: SqlEditorProps) {
  const languageExtensions = useMemo(() => [sql()], []);

  const handleRun = useCallback(
    async (code: string): Promise<ExecutionResult> => {
      const fullCode = setupSql ? `${setupSql}\n${code}` : code;
      return runSql(fullCode);
    },
    [setupSql],
  );

  const topBanner = setupSql ? (
    <div className="border-b border-gray-800 p-3 bg-gray-900/50">
      <span className="text-xs text-gray-500 font-semibold">テーブル定義</span>
      <pre className="text-xs text-gray-400 mt-1 whitespace-pre-wrap">
        {setupSql}
      </pre>
    </div>
  ) : undefined;

  return (
    <CodeEditor
      language="sql"
      languageLabel="SQL"
      accentTextClass="text-blue-400"
      accentButtonClass="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800"
      defaultCode={defaultCode}
      height="auto"
      minHeight="80px"
      expectedOutput={expectedOutput}
      languageExtensions={languageExtensions}
      linter={lintSql}
      commentOptions={{ lineCommentPrefixes: ["--"] }}
      onRun={handleRun}
      enableStdin={false}
      topBanner={topBanner}
      symbolSnippets={["SELECT ", "FROM ", "WHERE ", "GROUP BY ", "ORDER BY ", "JOIN ", "()", "''", ";", "*", "=", "<>"]}
    />
  );
}
