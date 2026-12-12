export interface SharedCode {
  v: 1;
  lang: string;
  code: string;
  stdin?: string;
  title?: string;
}

const PREFIX = "#code=v1:";
const MAX_COMPRESSED_LENGTH = 8_000;
const MAX_CONTENT_LENGTH = 50_000;
const TOO_LONG = "共有リンクに収まらないため、ファイルとして保存してください。";

type EncodeResult = { ok: true; hash: string } | { ok: false; error: string };

function isSharedCode(value: unknown): value is SharedCode {
  if (!value || typeof value !== "object") return false;
  const { v, lang, code, stdin, title } = value as Partial<SharedCode>;
  return v === 1 && typeof lang === "string" && /^[a-z][a-z0-9-]{0,31}$/.test(lang)
    && typeof code === "string"
    && (stdin === undefined || typeof stdin === "string")
    && (title === undefined || typeof title === "string");
}

function fits({ code, stdin, title }: SharedCode): boolean {
  return code.length + (stdin?.length ?? 0) + (title?.length ?? 0) <= MAX_CONTENT_LENGTH;
}

export async function encodeSharedCode(payload: SharedCode): Promise<EncodeResult> {
  if (!isSharedCode(payload)) return { ok: false, error: "共有するコードの形式が無効です。" };
  if (!fits(payload)) return { ok: false, error: TOO_LONG };
  try {
    const { compressToEncodedURIComponent } = await import("lz-string");
    const { v, lang, code, stdin, title } = payload;
    const compressed = compressToEncodedURIComponent(JSON.stringify({ v, lang, code, stdin, title }));
    return compressed.length <= MAX_COMPRESSED_LENGTH
      ? { ok: true, hash: PREFIX + compressed }
      : { ok: false, error: TOO_LONG };
  } catch {
    return { ok: false, error: "共有リンクを作成できませんでした。" };
  }
}

export async function decodeSharedCode(hash: string): Promise<SharedCode | null> {
  if (!hash.startsWith(PREFIX) || hash.length > PREFIX.length + MAX_COMPRESSED_LENGTH) return null;
  const compressed = hash.slice(PREFIX.length);
  if (!/^[A-Za-z0-9+\-$]+$/.test(compressed)) return null;
  try {
    const { compressToEncodedURIComponent, decompressFromEncodedURIComponent } = await import("lz-string");
    const json = decompressFromEncodedURIComponent(compressed);
    if (!json || json.length > MAX_CONTENT_LENGTH * 6 + 256) return null;
    const payload: unknown = JSON.parse(json);
    if (!isSharedCode(payload) || !fits(payload) || compressToEncodedURIComponent(json) !== compressed) return null;
    const { v, lang, code, stdin, title } = payload;
    return { v, lang, code, ...(stdin === undefined ? {} : { stdin }), ...(title === undefined ? {} : { title }) };
  } catch {
    return null;
  }
}
