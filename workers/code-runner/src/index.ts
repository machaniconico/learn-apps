// Cloudflare Worker: code execution proxy for the learn-apps (Judge0 backend).
//
// Browser apps POST { language, code, stdin? } here; this Worker forwards the
// submission to a Judge0 CE instance (hosted via RapidAPI, ce.judge0.com, or
// self-hosted Docker) and returns the normalized { stdout, stderr, error } JSON
// expected by @learn-apps/shared.

export interface Env {
  /** Base URL of the Judge0 instance, e.g. "https://judge0-ce.p.rapidapi.com" or "https://judge0.example.com". */
  JUDGE0_BASE_URL?: string;
  /** Optional RapidAPI key (sets X-RapidAPI-Key and X-RapidAPI-Host headers). */
  JUDGE0_RAPIDAPI_KEY?: string;
  /** Optional self-hosted Judge0 authentication token (sets X-Auth-Token header). */
  JUDGE0_AUTH_TOKEN?: string;
  /** Optional JSON map overriding language IDs, e.g. '{"rust":108,"go":107}'. */
  JUDGE0_LANGUAGE_IDS?: string;
}

const DEFAULT_JUDGE0_BASE = "https://ce.judge0.com";
const MAX_CODE_LENGTH = 50_000;
const MAX_STDIN_LENGTH = 50_000;
const LANG_CACHE_TTL_MS = 10 * 60 * 1000;

interface LangMatcher {
  /** Fallback Judge0 CE language_id if GET /languages is unavailable. */
  fallbackId: number;
  /** Regex matching Judge0 /languages `name` entries for this language. */
  pattern: RegExp;
  /** Optional compiler flags (e.g. Rust edition 2021). */
  compilerOptions?: string;
}

// App language id -> Judge0 language matching rules + fallback IDs.
// NOTE: SQL is not proxied here — the sql app runs SQLite in-browser via sql.js.
const LANGS: Record<string, LangMatcher> = {
  c: { fallbackId: 50, pattern: /^C\s*\(GCC\b/i },
  cpp: { fallbackId: 54, pattern: /^C\+\+\s*\(GCC\b/i },
  csharp: { fallbackId: 51, pattern: /^C#\s*\(/i },
  java: { fallbackId: 62, pattern: /^Java\s*\(/i },
  go: { fallbackId: 60, pattern: /^Go\s*\(/i },
  ruby: { fallbackId: 72, pattern: /^Ruby\s*\(/i },
  php: { fallbackId: 68, pattern: /^PHP\s*\(/i },
  swift: { fallbackId: 83, pattern: /^Swift\s*\(/i },
  kotlin: { fallbackId: 78, pattern: /^Kotlin\s*\(/i },
  dart: { fallbackId: 90, pattern: /^Dart\s*\(/i },
  rust: { fallbackId: 73, pattern: /^Rust\s*\(/i, compilerOptions: "--edition=2021" },
};

interface Judge0Language {
  id: number;
  name: string;
}

interface Judge0SubmissionResponse {
  stdout?: string | null;
  stderr?: string | null;
  compile_output?: string | null;
  message?: string | null;
  status?: { id?: number; description?: string };
  exit_code?: number | null;
}

// Per-isolate cache of resolved language IDs keyed by Judge0 base URL.
let langCache: { baseUrl: string; expiresAt: number; map: Record<string, { id: number; name: string }> } | null = null;

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  let u: URL;
  try {
    u = new URL(origin);
  } catch {
    return false;
  }
  if (u.protocol === "https:" && (u.hostname === "pages.dev" || u.hostname.endsWith(".pages.dev"))) {
    return true;
  }
  if (u.protocol === "https:" && (u.hostname === "machaniconico.com" || u.hostname.endsWith(".machaniconico.com"))) {
    return true;
  }
  if (u.protocol === "http:" && (u.hostname === "localhost" || u.hostname === "127.0.0.1")) {
    return true;
  }
  return false;
}

function corsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  if (origin && isAllowedOrigin(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function json(obj: unknown, status: number, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

function encodeBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decodeBase64Utf8(b64: string | null | undefined): string {
  if (!b64) return "";
  try {
    const clean = b64.replace(/\s+/g, "");
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
  } catch {
    return b64;
  }
}

function parseVersionTuple(name: string): number[] {
  const m = name.match(/(\d+(?:\.\d+)*)/);
  if (!m) return [0];
  return m[1].split(".").map((n) => parseInt(n, 10) || 0);
}

function compareVersions(a: number[], b: number[]): number {
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const diff = (a[i] ?? 0) - (b[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function buildJudge0Headers(baseUrl: string, env: Env): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (env.JUDGE0_RAPIDAPI_KEY) {
    headers["X-RapidAPI-Key"] = env.JUDGE0_RAPIDAPI_KEY;
    try {
      headers["X-RapidAPI-Host"] = new URL(baseUrl).hostname;
    } catch {
      /* ignore invalid URL here; fetch will report */
    }
  }
  if (env.JUDGE0_AUTH_TOKEN) {
    headers["X-Auth-Token"] = env.JUDGE0_AUTH_TOKEN;
  }
  return headers;
}

async function resolveLanguage(
  language: string,
  baseUrl: string,
  headers: Record<string, string>,
  env: Env,
): Promise<{ id: number; name: string }> {
  // 1. Explicit env override takes precedence.
  if (env.JUDGE0_LANGUAGE_IDS) {
    try {
      const overrides = JSON.parse(env.JUDGE0_LANGUAGE_IDS) as Record<string, unknown>;
      if (Object.prototype.hasOwnProperty.call(overrides, language) && typeof overrides[language] === "number") {
        return { id: overrides[language] as number, name: "" };
      }
    } catch {
      /* ignore malformed override JSON */
    }
  }

  // 2. Dynamic resolution via GET /languages (cached per isolate) so we always
  //    pick the newest available runtime version on the configured Judge0 instance.
  const now = Date.now();
  if (!langCache || langCache.baseUrl !== baseUrl || langCache.expiresAt <= now) {
    try {
      const res = await fetch(`${baseUrl}/languages`, { method: "GET", headers });
      if (res.ok) {
        const list = (await res.json()) as Judge0Language[];
        if (Array.isArray(list)) {
          const resolved: Record<string, { id: number; name: string }> = {};
          for (const [key, conf] of Object.entries(LANGS)) {
            const matches = list.filter((item) => typeof item?.name === "string" && conf.pattern.test(item.name));
            if (matches.length > 0) {
              matches.sort((a, b) => compareVersions(parseVersionTuple(b.name), parseVersionTuple(a.name)));
              resolved[key] = { id: matches[0].id, name: matches[0].name };
            }
          }
          langCache = { baseUrl, expiresAt: now + LANG_CACHE_TTL_MS, map: resolved };
        }
      }
    } catch {
      /* fall through to fallback IDs */
    }
  }

  if (langCache && langCache.baseUrl === baseUrl && langCache.map[language]) {
    return langCache.map[language];
  }

  return { id: LANGS[language].fallbackId, name: "" };
}

function shouldPassRustEdition2021(runtimeName: string): boolean {
  if (!runtimeName) return true;
  const ver = parseVersionTuple(runtimeName);
  // Rust edition 2021 was stabilized in Rust 1.56.0.
  return compareVersions(ver, [1, 56, 0]) >= 0;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    const cors = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return json({ message: "Method not allowed" }, 405, cors);
    }
    if (origin && !isAllowedOrigin(origin)) {
      return json({ message: "Origin not allowed" }, 403, cors);
    }

    let payload: { language?: unknown; code?: unknown; stdin?: unknown };
    try {
      const parsed = await request.json();
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return json({ message: "Invalid JSON object body" }, 400, cors);
      }
      payload = parsed as typeof payload;
    } catch {
      return json({ message: "Invalid JSON body" }, 400, cors);
    }

    const language = typeof payload.language === "string" ? payload.language : "";
    if (typeof payload.code !== "string") {
      return json({ message: "Field 'code' must be a string" }, 400, cors);
    }
    const code = payload.code;
    const stdin = typeof payload.stdin === "string" ? payload.stdin : "";

    const conf = Object.prototype.hasOwnProperty.call(LANGS, language) ? LANGS[language] : undefined;
    if (!conf) {
      return json({ message: `Unsupported language: ${language}` }, 400, cors);
    }
    if (code.length > MAX_CODE_LENGTH) {
      return json({ message: "Code too long" }, 413, cors);
    }
    if (stdin.length > MAX_STDIN_LENGTH) {
      return json({ message: "Stdin too long" }, 413, cors);
    }

    const baseUrl = (env.JUDGE0_BASE_URL?.trim() || DEFAULT_JUDGE0_BASE).replace(/\/+$/, "");
    const headers = buildJudge0Headers(baseUrl, env);
    const resolved = await resolveLanguage(language, baseUrl, headers, env);

    const submission: Record<string, unknown> = {
      language_id: resolved.id,
      source_code: encodeBase64Utf8(code),
      stdin: encodeBase64Utf8(stdin),
      cpu_time_limit: 5,
      wall_time_limit: 10,
    };
    if (conf.compilerOptions) {
      if (language !== "rust" || shouldPassRustEdition2021(resolved.name)) {
        submission.compiler_options = conf.compilerOptions;
      }
    }

    let judgeRes: Response;
    try {
      judgeRes = await fetch(
        `${baseUrl}/submissions?base64_encoded=true&wait=true&fields=stdout,stderr,compile_output,message,status,exit_code`,
        {
          method: "POST",
          headers,
          body: JSON.stringify(submission),
        },
      );
    } catch {
      return json({ message: "Upstream request to Judge0 failed" }, 502, cors);
    }

    const rawBody = await judgeRes.text();
    if (!judgeRes.ok) {
      try {
        const errObj = JSON.parse(rawBody) as { error?: string; message?: string };
        return json(
          { message: errObj.message || errObj.error || `Judge0 error (${judgeRes.status})` },
          judgeRes.status,
          cors,
        );
      } catch {
        return json({ message: `Judge0 upstream error (${judgeRes.status})` }, judgeRes.status, cors);
      }
    }

    let data: Judge0SubmissionResponse;
    try {
      data = JSON.parse(rawBody) as Judge0SubmissionResponse;
    } catch {
      return json({ message: "Invalid JSON returned by Judge0" }, 502, cors);
    }

    const stdout = decodeBase64Utf8(data.stdout);
    const stderrRaw = decodeBase64Utf8(data.stderr);
    const compileOutput = decodeBase64Utf8(data.compile_output);
    const message = decodeBase64Utf8(data.message);
    const statusId = data.status?.id ?? 0;
    const statusDesc = data.status?.description ?? "";

    const status = statusId === 3 ? "success"
      : statusId === 5 ? "timeout"
      : statusId === 6 ? "compile_error"
      : statusId === 4 || (statusId >= 7 && statusId <= 12) ? "runtime_error"
      : "infrastructure_error";
    const compilationError = status === "compile_error" ? compileOutput || statusDesc : undefined;
    const stderr = [compilationError ? "" : compileOutput, stderrRaw, message].filter(Boolean).join("\n");
    const error = status === "success" ? "" : statusDesc || "Execution failed";

    return json({
      stdout, stderr, error, status, compilationError,
      exitCode: data.exit_code ?? (status === "success" ? 0 : 1),
    }, 200, cors);
  },
};
