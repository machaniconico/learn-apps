"use client";

import {
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import { python } from "@codemirror/lang-python";
import { CodeEditor } from "@learn-apps/shared";
import type { ExecutionResult } from "@learn-apps/shared";
import { lintPython } from "../lib/linter";

interface PythonPlaygroundProps {
  defaultCode?: string;
  height?: string;
}

interface PyodideInstance {
  runPython: (code: string) => unknown;
}

declare global {
  interface Window {
    loadPyodide: (config: { indexURL: string }) => Promise<PyodideInstance>;
    _pyodideInstance: PyodideInstance | undefined;
  }
}

const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/";
const PYTHON_EXTENSION = python();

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

function storageKeyFor(code: string): string {
  let hash = 2166136261;
  for (let i = 0; i < code.length; i += 1) {
    hash = Math.imul(hash ^ code.charCodeAt(i), 16777619);
  }
  return `python-editor-${(hash >>> 0).toString(36)}`;
}

export function PythonPlayground({
  defaultCode = DEFAULT_CODE,
  height = "300px",
}: PythonPlaygroundProps) {
  const [initializing, setInitializing] = useState(false);
  const pyodideRef = useRef<PyodideInstance | null>(null);

  const loadPyodideInstance = useCallback(async () => {
    if (pyodideRef.current) return pyodideRef.current;
    if (window._pyodideInstance) {
      pyodideRef.current = window._pyodideInstance;
      return pyodideRef.current;
    }

    // Load the Pyodide script if not already loaded.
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

  const runner = useCallback(
    async (code: string): Promise<ExecutionResult> => {
      try {
        const needsInitialization =
          !pyodideRef.current && !window._pyodideInstance;
        if (needsInitialization) setInitializing(true);
        const pyodide = await loadPyodideInstance();
        if (needsInitialization) setInitializing(false);

        const captured: string[] = [];

        // Redirect stdout/stderr while the submitted program runs.
        pyodide.runPython(`
import sys
import io
_stdout_capture = io.StringIO()
_stderr_capture = io.StringIO()
sys.stdout = _stdout_capture
sys.stderr = _stderr_capture
`);

        try {
          pyodide.runPython(code);
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : String(err);
          captured.push(`[エラー] ${message}`);
        }

        const stdout = pyodide.runPython("_stdout_capture.getvalue()") as string;
        const stderr = pyodide.runPython("_stderr_capture.getvalue()") as string;

        // Restore the browser console streams for the next execution.
        pyodide.runPython(`
sys.stdout = sys.__stdout__
sys.stderr = sys.__stderr__
`);

        const stderrParts: string[] = [];
        if (stderr) stderrParts.push(`[stderr]\n${stderr}`);
        if (captured.length > 0) stderrParts.push(captured.join("\n"));

        return {
          stdout,
          stderr: stderrParts.join(""),
          exitCode: stderrParts.length > 0 ? 1 : 0,
        };
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        return {
          stdout: "",
          stderr: `Pyodideの読み込みに失敗しました:\n${message}`,
          exitCode: 1,
        };
      } finally {
        setInitializing(false);
      }
    },
    [loadPyodideInstance],
  );

  const storageKey = useMemo(() => storageKeyFor(defaultCode), [defaultCode]);
  const loadingState = useMemo(
    () => ({ active: initializing, message: "Pythonを読み込み中..." }),
    [initializing],
  );

  return (
    <CodeEditor
      defaultCode={defaultCode}
      height={height}
      storageKey={storageKey}
      label="Python"
      accent="green"
      langExtension={PYTHON_EXTENSION}
      runner={runner}
      lintFn={lintPython}
      loading={loadingState}
    />
  );
}
