// Code execution runner.
//
// Programs are compiled/run on Judge0 (https://judge0.com), reached through our
// own Cloudflare Worker proxy (`workers/code-runner/`) so API credentials stay
// server-side and are never shipped to the browser.
//
// History:
// - 2026-02-15: Public Piston API (emkc.org) became whitelist-only (HTTP 401).
// - 2026-12: Migrated Worker from Glot.io (old `/api/run` returned 404) to Judge0.

// Deployed Worker URL (workers/code-runner). Override per-build with
// NEXT_PUBLIC_CODE_RUNNER_URL.
const DEFAULT_RUNNER_URL = "https://learn-code-runner.machakikumon.workers.dev";

const RUNNER_URL =
  process.env.NEXT_PUBLIC_CODE_RUNNER_URL?.trim() || DEFAULT_RUNNER_URL;

export type ExecutionStatus =
  | "success"
  | "compile_error"
  | "runtime_error"
  | "timeout"
  | "infrastructure_error"
  | "cancelled";

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  compilationError?: string;
  status?: ExecutionStatus;
  durationMs?: number;
}

// SQL and Python have their own browser runners.
const SUPPORTED_LANGUAGES = new Set([
  "c",
  "cpp",
  "csharp",
  "java",
  "go",
  "ruby",
  "php",
  "swift",
  "kotlin",
  "dart",
  "rust",
]);

interface RunnerResponse {
  stdout?: string;
  stderr?: string;
  error?: string;
  message?: string;
  status?: ExecutionStatus;
  exitCode?: number;
  compilationError?: string;
}

function legacyStatus(error: string): ExecutionStatus {
  if (!error) return "success";
  if (/compilation error/i.test(error)) return "compile_error";
  if (/time limit|timed? out|timeout/i.test(error)) return "timeout";
  if (/internal error|execution failed|exec format error|in queue|processing/i.test(error)) {
    return "infrastructure_error";
  }
  return "runtime_error";
}

export async function executeCode(
  lang: string,
  code: string,
  stdin?: string,
  signal?: AbortSignal,
): Promise<ExecutionResult> {
  if (!SUPPORTED_LANGUAGES.has(lang)) {
    throw new Error(`未対応の言語: ${lang}`);
  }

  const started = performance.now();
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  signal?.addEventListener("abort", abort, { once: true });
  const timeout = setTimeout(abort, 30_000);

  const failure = (status: ExecutionStatus, stderr: string): ExecutionResult => ({
    stdout: "", stderr, exitCode: 1, status, durationMs: performance.now() - started,
  });

  try {
    controller.signal.throwIfAborted();
    const response = await fetch(RUNNER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: lang, code, stdin: stdin || undefined }),
      signal: controller.signal,
    });
    let data: RunnerResponse;
    try {
      data = await response.json() as RunnerResponse;
    } catch (error) {
      if (response.ok || controller.signal.aborted) throw error;
      data = {};
    }
    controller.signal.throwIfAborted();

    if (!response.ok) {
      const detail = data?.message || data?.error || `APIエラー (${response.status})`;
      return failure(
        response.status === 408 || response.status === 504 ? "timeout" : "infrastructure_error",
        detail,
      );
    }

    if (!data || typeof data.stdout !== "string") {
      return failure("infrastructure_error", "実行サービスから無効な応答が返りました");
    }

    const error = data.error?.trim() ?? "";
    const status = data.status ?? legacyStatus(error);
    const stderr = data.stderr ?? "";
    const compilationError = status === "compile_error"
      ? data.compilationError || stderr || error || "コンパイルに失敗しました"
      : undefined;
    return {
      stdout: data.stdout,
      stderr: status === "compile_error" && !data.compilationError
        ? ""
        : [stderr, status === "compile_error" ? "" : error].filter(Boolean).join("\n"),
      exitCode: data.exitCode ?? (status === "success" ? 0 : 1),
      status,
      durationMs: performance.now() - started,
      compilationError,
    };
  } catch (error) {
    if (signal?.aborted) return failure("cancelled", "");
    if (controller.signal.aborted) {
      return failure("timeout", "実行がタイムアウトしました（30秒）");
    }
    return failure("infrastructure_error", error instanceof Error ? error.message : String(error));
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", abort);
  }
}
