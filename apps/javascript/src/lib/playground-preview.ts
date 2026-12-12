export type PlaygroundCode = Record<"html" | "css" | "js", string>;
export type ConsoleLevel = "log" | "info" | "warn" | "error" | "table";
export interface ConsoleEntry {
  type: "console" | "error" | "unhandledrejection";
  level: ConsoleLevel;
  args: string[];
  line?: number;
}

export function parsePlaygroundCode(raw: string | null): PlaygroundCode | null {
  try {
    const value = JSON.parse(raw ?? "null");
    if (value && typeof value.html === "string" && typeof value.css === "string" && typeof value.js === "string") {
      return { html: value.html, css: value.css, js: value.js };
    }
  } catch {
    return null;
  }
  return null;
}

// Encoding every '<' also prevents HTML's legacy script comment states. The
// JavaScript parser gets the exact original source, including raw templates.
function scriptString(value: string) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

export function createPreviewDocument(code: PlaygroundCode, id: string, runId: number) {
  const fullDocument = /<!doctype\b|<html[\s>]/i.test(code.html);
  const markup = fullDocument ? code.html : `<!DOCTYPE html><html lang="ja"><head></head><body>${code.html}</body></html>`;
  const doc = new DOMParser().parseFromString(markup, "text/html");

  const bridge = doc.createElement("script");
  bridge.textContent = `
(() => {
  const send = window.parent.postMessage.bind(window.parent);
  const report = (type, level, args, line) => {
    send({ source: "playground", id: ${scriptString(id)}, runId: ${runId}, type, level, args, line }, "*");
  };

  function summarize(value, depth = 0) {
    if (typeof value === "string") return value.slice(0, 2000);
    if (value === null || typeof value === "number" || typeof value === "boolean") return value;
    if (typeof value === "bigint") return String(value) + "n";
    if (typeof value !== "object") return String(value);
    if (value instanceof Error) return String(value);
    if (depth >= 2) return Array.isArray(value) ? "[…]" : "{…}";
    if (Array.isArray(value)) return value.slice(0, 12).map((item) => summarize(item, depth + 1));
    const entries = [];
    for (const key in value) {
      if (!Object.prototype.hasOwnProperty.call(value, key)) continue;
      entries.push([key.slice(0, 120), summarize(value[key], depth + 1)]);
      if (entries.length === 12) break;
    }
    return Object.fromEntries(entries);
  }

  function format(value, table) {
    try {
      const summary = summarize(value);
      const text = typeof summary === "object" ? JSON.stringify(summary, null, table ? 2 : 0) : String(summary);
      return text.length > 2000 ? text.slice(0, 2000) + "…" : text;
    } catch {
      return "[表示できない値]";
    }
  }

  for (const level of ["log", "info", "warn", "error", "table"]) {
    const original = console[level].bind(console);
    console[level] = (...args) => {
      report("console", level, args.slice(0, 12).map((arg) => format(arg, level === "table")));
      original(...args);
    };
  }
  window.addEventListener("error", (event) => {
    report("error", "error", [format(event.message)], event.lineno);
  });
  window.addEventListener("unhandledrejection", (event) => {
    report("unhandledrejection", "error", [format(event.reason)]);
  });

  const style = document.createElement("style");
  style.textContent = ${scriptString(`body {
  font-family: Arial, Helvetica, sans-serif;
  padding: 16px;
  margin: 0;
  background: #ffffff;
  color: #111827;
}
${code.css}`)};
  document.currentScript.after(style);
})();
`;
  const charset = doc.createElement("meta");
  charset.setAttribute("charset", "utf-8");
  doc.head.prepend(charset, bridge);
  if (!doc.querySelector('meta[name="viewport" i]')) {
    const viewport = doc.createElement("meta");
    viewport.name = "viewport";
    viewport.content = "width=device-width, initial-scale=1";
    bridge.after(viewport);
  }
  if (code.js) {
    const launcher = doc.createElement("script");
    launcher.textContent = `
(() => {
  const script = document.createElement("script");
  script.textContent = ${scriptString(`(() => {\n${code.js}\n})();`)};
  document.currentScript.after(script);
})();
`;
    doc.body.append(launcher);
  }

  const doctype = doc.doctype ? new XMLSerializer().serializeToString(doc.doctype) : "<!DOCTYPE html>";
  return doctype + doc.documentElement.outerHTML;
}

export function readConsoleEntry(data: unknown, id: string, runId: number): ConsoleEntry | null {
  if (!data || typeof data !== "object") return null;
  const message = data as Partial<ConsoleEntry> & { source?: string; id?: string; runId?: number };
  const { type, level, args, line } = message;
  if (message.source !== "playground" || message.id !== id || message.runId !== runId) return null;
  if (type !== "console" && type !== "error" && type !== "unhandledrejection") return null;
  if (level !== "log" && level !== "info" && level !== "warn" && level !== "error" && level !== "table") return null;
  if (!Array.isArray(args) || args.length > 12 || args.some((arg) => typeof arg !== "string")) return null;
  return { type, level, args: args.map((arg) => arg.slice(0, 2001)), line: typeof line === "number" ? line : undefined };
}
