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

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  compilationError?: string;
}

// Languages we support via the Glot Worker. The Worker maps these to Glot
// language ids + filenames; the keys here are the identifiers each app passes
// to executeCode().
//
// NOTE: "sql" is intentionally NOT here. Glot has no SQL runtime, so the sql app
// runs SQLite in-browser via sql.js (see apps/sql/src/lib/sql-runner.ts).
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
}

export async function executeCode(
  lang: string,
  code: string,
  stdin?: string,
): Promise<ExecutionResult> {
  if (!SUPPORTED_LANGUAGES.has(lang)) {
    throw new Error(`未対応の言語: ${lang}`);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const payload: { language: string; code: string; stdin?: string } = {
      language: lang,
      code,
    };
    if (stdin !== undefined && stdin.length > 0) {
      payload.stdin = stdin;
    }

    const response = await fetch(RUNNER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      // Surface the proxy/Glot message when available, otherwise the status.
      let detail = "";
      try {
        const body = (await response.json()) as RunnerResponse;
        detail = body.message || body.error || "";
      } catch {
        /* non-JSON body */
      }
      throw new Error(
        detail ? `実行エラー: ${detail}` : `APIエラー: ${response.status}`,
      );
    }

    const data = (await response.json()) as RunnerResponse;

    const stdout = data.stdout ?? "";
    const rawStderr = data.stderr?.trim() ?? "";
    const rawError = data.error?.trim() ?? "";
    // Glot returns compile and runtime errors together in `stderr`; `error` is
    // for runner-level failures (non-zero exit, timeouts, etc).
    const stderr = [rawStderr, rawError]
      .filter((s): s is string => Boolean(s))
      .join("\n");

    // Glot sets `error` on non-zero exit / compile failure / timeout.
    // Do not treat stderr alone as failure because valid programs can write to
    // stderr (e.g. eprintln!, compiler warnings, panic hooks caught by catch_unwind).
    return {
      stdout,
      stderr,
      exitCode: rawError ? 1 : 0,
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error("実行がタイムアウトしました（30秒）");
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
