"use client";

import { useEffect, useRef, useState } from "react";
import { python } from "@codemirror/lang-python";
import { CodeEditor, type CodeEditorProps, type ExecutionResult } from "@learn-apps/shared";
import { lintPython } from "../lib/linter";

type PythonPlaygroundProps = Omit<CodeEditorProps,
  "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const DEFAULT_CODE = `# Pythonコードを書いて実行してみよう！
print("Hello, Python!")

result = 2 ** 10
print(f"2の10乗 = {result}")

fruits = ["りんご", "バナナ", "みかん"]
for fruit in fruits:
    print(f"フルーツ: {fruit}")
`;

const languageExtensions = [python()];
const commentOptions = { lineCommentPrefixes: ["#"], blockCommentPairs: [] };
const runningLabels = {
  loading: "Pythonを読み込み中...",
  packages: "パッケージを読み込み中...",
  running: "実行中...",
};
type Phase = keyof typeof runningLabels;
type WorkerReply = { id: number } & ({ phase: Phase } | { result: ExecutionResult } | { error: string });
const cancelled: ExecutionResult = { stdout: "", stderr: "", exitCode: 1, status: "cancelled" };

export function PythonPlayground({ defaultCode = DEFAULT_CODE, ...props }: PythonPlaygroundProps) {
  const workerRef = useRef<Worker>(null);
  const requestId = useRef(0);
  const [phase, setPhase] = useState<Phase>("loading");

  useEffect(() => () => {
    workerRef.current?.terminate();
    workerRef.current = null;
  }, []);

  async function run(code: string, stdin: string, signal?: AbortSignal): Promise<ExecutionResult> {
    if (signal?.aborted) return cancelled;
    const id = ++requestId.current;
    setPhase(workerRef.current ? "packages" : "loading");

    const worker = workerRef.current ?? new Worker("/pyodide-worker.js");
    workerRef.current = worker;
    return new Promise((resolve) => {
      function finish(result: ExecutionResult, dispose = false) {
        worker.removeEventListener("message", onMessage);
        worker.removeEventListener("error", onError);
        worker.removeEventListener("messageerror", onError);
        signal?.removeEventListener("abort", abort);
        if (dispose) {
          worker.terminate();
          if (workerRef.current === worker) workerRef.current = null;
        }
        resolve(result);
      }

      function abort() {
        finish(cancelled, true);
      }

      function fail(message: string) {
        finish({
          stdout: "", stderr: `Pythonの実行環境でエラーが発生しました。\n${message}`,
          exitCode: 1, status: "infrastructure_error",
        }, true);
      }

      function onError(event: Event) {
        fail(event instanceof ErrorEvent && event.message ? event.message : "Workerとの通信に失敗しました。");
      }

      function onMessage({ data }: MessageEvent<WorkerReply>) {
        if (data.id !== id) return;
        if ("phase" in data) setPhase(data.phase);
        else if ("error" in data) fail(data.error);
        else finish(data.result);
      }

      worker.addEventListener("message", onMessage);
      worker.addEventListener("error", onError);
      worker.addEventListener("messageerror", onError);
      signal?.addEventListener("abort", abort, { once: true });
      try {
        worker.postMessage({ id, code, stdin });
      } catch (error) {
        fail(error instanceof Error ? error.message : String(error));
      }
    });
  }

  return (
    <CodeEditor
      language="python"
      languageLabel="Python"
      subtitle="プレイグラウンド"
      accentTextClass="text-green-400"
      accentButtonClass="bg-green-600 hover:bg-green-500 disabled:bg-green-800"
      defaultCode={defaultCode}
      languageExtensions={languageExtensions}
      linter={lintPython}
      commentOptions={commentOptions}
      onRun={run}
      runningLabel={runningLabels[phase]}
      symbolSnippets={["()", "[]", "{}", ":", '""', "''", "==", "!=", "<=", ">=", 'f""', "\\n"]}
      freespacePath="/playground"
      {...props}
    />
  );
}
