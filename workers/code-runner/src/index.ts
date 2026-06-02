// Cloudflare Worker: code execution proxy for the learn-apps.
//
// The browser apps POST { language, code } here; this Worker forwards the code
// to Glot.io (https://glot.io) using a server-side API token and returns Glot's
// JSON result. Keeping the token in a Worker secret means it is never exposed to
// the client. CORS is restricted to the learn-apps origins.

export interface Env {
  GLOT_TOKEN: string;
}

const GLOT_BASE = "https://glot.io/api/run";
const MAX_CODE_LENGTH = 50_000;

// App language id -> Glot language id + source filename.
const LANGS: Record<string, { glot: string; file: string }> = {
  c: { glot: "c", file: "main.c" },
  cpp: { glot: "cpp", file: "main.cpp" },
  csharp: { glot: "csharp", file: "main.cs" },
  java: { glot: "java", file: "Main.java" },
  go: { glot: "go", file: "main.go" },
  ruby: { glot: "ruby", file: "main.rb" },
  php: { glot: "php", file: "main.php" },
  swift: { glot: "swift", file: "main.swift" },
  kotlin: { glot: "kotlin", file: "main.kt" },
  dart: { glot: "dart", file: "main.dart" },
  // NOTE: SQL is not proxied here — Glot has no SQL runtime. The sql app runs
  // SQLite in-browser via sql.js instead.
};

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  let u: URL;
  try {
    u = new URL(origin);
  } catch {
    return false;
  }
  // Cloudflare Pages production + preview deploys (e.g. cpp-learn-app.pages.dev,
  // code-study-7bg.pages.dev, <hash>.<project>.pages.dev).
  if (u.protocol === "https:" && (u.hostname === "pages.dev" || u.hostname.endsWith(".pages.dev"))) {
    return true;
  }
  // Custom domains.
  if (u.protocol === "https:" && (u.hostname === "machaniconico.com" || u.hostname.endsWith(".machaniconico.com"))) {
    return true;
  }
  // Local development.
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
    // Reject browser requests from non-allowlisted origins. Requests without an
    // Origin header (curl, health checks) are allowed through.
    if (origin && !isAllowedOrigin(origin)) {
      return json({ message: "Origin not allowed" }, 403, cors);
    }
    if (!env.GLOT_TOKEN) {
      return json({ message: "Server misconfigured: missing GLOT_TOKEN" }, 500, cors);
    }

    let payload: { language?: string; code?: string; stdin?: string };
    try {
      payload = (await request.json()) as typeof payload;
    } catch {
      return json({ message: "Invalid JSON body" }, 400, cors);
    }

    const language = String(payload.language ?? "");
    const code = typeof payload.code === "string" ? payload.code : "";
    const conf = LANGS[language];
    if (!conf) {
      return json({ message: `Unsupported language: ${language}` }, 400, cors);
    }
    if (code.length > MAX_CODE_LENGTH) {
      return json({ message: "Code too long" }, 413, cors);
    }

    const glotBody = JSON.stringify({
      files: [{ name: conf.file, content: code }],
      stdin: typeof payload.stdin === "string" ? payload.stdin : "",
      command: "",
    });

    let glotRes: Response;
    try {
      glotRes = await fetch(`${GLOT_BASE}/${conf.glot}/latest`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${env.GLOT_TOKEN}`,
        },
        body: glotBody,
      });
    } catch {
      return json({ message: "Upstream request to Glot failed" }, 502, cors);
    }

    const body = await glotRes.text();
    // Forward Glot's JSON (stdout/stderr/error) and status, with our CORS headers.
    return new Response(body, {
      status: glotRes.ok ? 200 : glotRes.status,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  },
};
