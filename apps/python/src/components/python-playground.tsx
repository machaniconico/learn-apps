"use client";

import { useState, useCallback, useMemo, useRef } from "react";
import { python } from "@codemirror/lang-python";
import { CodeEditor, type ExecutionResult } from "@learn-apps/shared";
import { lintPython } from "../lib/linter";

interface PythonPlaygroundProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    loadPyodide: (config: { indexURL: string }) => Promise<any>;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    _pyodideInstance: any;
  }
}

const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/";

const DEFAULT_CODE = `# Pythonコードを書いて実行してみよう！
print("Hello, Python!")

# 計算もできます
result = 2 ** 10
print(f"2の10乗 = {result}")

# リスト操作
fruits = ["りんご", "バナナ", "みかん"]
for fruit in fruits:
    print(f"フルーツ: {fruit}")
`;

export function PythonPlayground({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  expectedOutput,
}: PythonPlaygroundProps) {
  const [pyodideReady, setPyodideReady] = useState(false);
  const [loadingPackages, setLoadingPackages] = useState(false);
  const pyodideRef = useRef<unknown>(null);

  const languageExtensions = useMemo(() => [python()], []);

  const loadPyodideInstance = useCallback(async () => {
    if (pyodideRef.current) return pyodideRef.current;
    if (window._pyodideInstance) {
      pyodideRef.current = window._pyodideInstance;
      return pyodideRef.current;
    }

    if (!window.loadPyodide) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = `${PYODIDE_CDN}pyodide.js`;
        script.onload = () => resolve();
        script.onerror = () =>
          reject(new Error("Pyodideスクリプトの読み込みに失敗しました"));
        document.head.appendChild(script);
      });
    }

    const pyodide = await window.loadPyodide({ indexURL: PYODIDE_CDN });
    window._pyodideInstance = pyodide;
    pyodideRef.current = pyodide;
    return pyodide;
  }, []);

  const handleRun = useCallback(
    async (code: string, stdin: string): Promise<ExecutionResult> => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const pyodide: any = await loadPyodideInstance();
        setPyodideReady(true);

        setLoadingPackages(true);
        await pyodide.loadPackagesFromImports(code);
        setLoadingPackages(false);

        pyodide.globals.set("_user_stdin", stdin);
        pyodide.runPython(`
import sys
import io
_stdout_capture = io.StringIO()
_stderr_capture = io.StringIO()
sys.stdout = _stdout_capture
sys.stderr = _stderr_capture
sys.stdin = io.StringIO(_user_stdin)
`);

        let runtimeErr = "";
        try {
          pyodide.runPython(code);
        } catch (err: unknown) {
          runtimeErr = err instanceof Error ? err.message : String(err);
        }

        const stdout: string = pyodide.runPython("_stdout_capture.getvalue()");
        const stderrText: string = pyodide.runPython("_stderr_capture.getvalue()");

        pyodide.runPython(`
sys.stdout = sys.__stdout__
sys.stderr = sys.__stderr__
sys.stdin = sys.__stdin__
`);

        const stderrParts: string[] = [];
        if (stderrText) stderrParts.push(stderrText);
        if (runtimeErr) stderrParts.push(runtimeErr);
        const stderr = stderrParts.join("\n");

        return {
          stdout,
          stderr,
          exitCode: stderr ? 1 : 0,
        };
      } catch (err: unknown) {
        setLoadingPackages(false);
        const msg = err instanceof Error ? err.message : String(err);
        return {
          stdout: "",
          stderr: `Pyodideの読み込みに失敗しました:\n${msg}`,
          exitCode: 1,
        };
      }
    },
    [loadPyodideInstance],
  );

  const runningLabel = !pyodideReady
    ? "Pythonを読み込み中..."
    : loadingPackages
      ? "パッケージを読み込み中..."
      : "実行中...";

  return (
    <CodeEditor
      language="python"
      languageLabel="Python"
      subtitle="プレイグラウンド"
      accentTextClass="text-green-400"
      accentButtonClass="bg-green-600 hover:bg-green-500 disabled:bg-green-800"
      defaultCode={defaultCode}
      height={height}
      expectedOutput={expectedOutput}
      languageExtensions={languageExtensions}
      linter={lintPython}
      commentOptions={{ lineCommentPrefixes: ["#"], blockCommentPairs: [] }}
      onRun={handleRun}
      runningLabel={runningLabel}
      symbolSnippets={["()", "[]", "{}", ":", '""', "''", "==", "!=", "<=", ">=", "f\"\"", "\\n"]}
    />
  );
}
