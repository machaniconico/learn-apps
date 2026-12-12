const EXTENSIONS: Record<string, string> = {
  c: ".c", cpp: ".cpp", csharp: ".cs", dart: ".dart", go: ".go", java: ".java",
  kotlin: ".kt", php: ".php", python: ".py", ruby: ".rb", rust: ".rs", sql: ".sql", swift: ".swift",
};

const MAX_FILE_SIZE = 50_000;

export function codeFileExtension(language: string): string {
  return Object.hasOwn(EXTENSIONS, language) ? EXTENSIONS[language] : ".txt";
}

export function downloadCodeFile(language: string, code: string, title?: string): void {
  const name = (title ?? "snippet").trim().replace(/[^\p{L}\p{N}._-]+/gu, "-").replace(/^\.+/, "");
  const extension = codeFileExtension(language);
  const url = URL.createObjectURL(new Blob([code], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = (name || "snippet") + (name.endsWith(extension) ? "" : extension);
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function readCodeFile(file: File): Promise<{ ok: true; code: string } | { ok: false; error: string }> {
  if (file.size > MAX_FILE_SIZE) {
    return { ok: false, error: "50 KB（50,000 バイト）以内のテキストファイルを選んでください。" };
  }
  if (/^(?:image|audio|video|font)\//i.test(file.type) || /^(?:application\/(?:pdf|zip|wasm))$/i.test(file.type)) {
    return { ok: false, error: "UTF-8 のテキストファイルを選んでください。" };
  }
  try {
    const code = new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer());
    // Allow tab, form feed, and line breaks in source files.
    if (/[\u0000-\u0008\u000B\u000E-\u001F\u007F]/.test(code)) {
      return { ok: false, error: "UTF-8 のテキストファイルを選んでください。" };
    }
    return { ok: true, code };
  } catch {
    return { ok: false, error: "ファイルを読み込めませんでした。UTF-8 のテキストファイルを選んでください。" };
  }
}
