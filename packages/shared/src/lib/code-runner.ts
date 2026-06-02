// Code execution runner.
//
// Programs are compiled/run on Glot.io (https://glot.io), reached through our
// own Cloudflare Worker proxy so the Glot API token stays server-side and is
// never shipped to the browser. The Worker lives in `workers/code-runner/`.
//
// History: we previously used the public Piston API (emkc.org), which became
// whitelist-only on 2026-02-15 and started returning HTTP 401 for everyone.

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
): Promise<ExecutionResult> {
  if (!SUPPORTED_LANGUAGES.has(lang)) {
    throw new Error(`未対応の言語: ${lang}`);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch(RUNNER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: lang, code }),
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
    // Glot returns compile and runtime errors together in `stderr`; `error` is
    // for runner-level failures (timeouts, etc). Both go to stderr for display.
    const stderr = [data.stderr, data.error]
      .filter((s): s is string => Boolean(s && s.trim()))
      .join("\n");

    return {
      stdout,
      stderr,
      exitCode: stderr ? 1 : 0,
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
