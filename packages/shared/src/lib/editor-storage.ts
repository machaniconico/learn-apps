export interface EditorContent {
  code: string;
  stdin: string;
}

export interface EditorDraft extends EditorContent {
  v: 1;
  updatedAt: number;
  baseHash: string;
}

type ReadStorage = Pick<Storage, "getItem">;
type WriteStorage = Pick<Storage, "setItem">;
type DraftWriteResult = "saved" | "quota" | "unavailable";

export const DRAFT_SAVE_DELAY = 800;

export function hashEditorCode(code: string): string {
  let hash = 2166136261;
  for (let i = 0; i < code.length; i++) {
    hash = Math.imul(hash ^ code.charCodeAt(i), 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function editorDraftKey(language: string, storageKey: string): string {
  return `learn-apps:v1:${language}:draft:${storageKey}`;
}

type ParsedContent = EditorContent & { v: 1; updatedAt?: unknown; baseHash?: unknown };

function parseContent(raw: string | null): ParsedContent | null {
  try {
    const value = JSON.parse(raw ?? "null");
    return value?.v === 1 && typeof value.code === "string" &&
      typeof value.stdin === "string" ? value : null;
  } catch {
    return null;
  }
}

export function parseEditorDraft(raw: string | null): EditorDraft | null {
  const value = parseContent(raw);
  return value && typeof value.baseHash === "string" &&
    typeof value.updatedAt === "number" && Number.isFinite(value.updatedAt)
    ? { v: 1, code: value.code, stdin: value.stdin, baseHash: value.baseHash, updatedAt: value.updatedAt }
    : null;
}

export function readEditorDraft(key: string, storage?: ReadStorage): EditorDraft | null {
  try {
    return parseEditorDraft((storage ?? window.localStorage).getItem(key));
  } catch {
    return null;
  }
}

export function writeEditorDraft(
  key: string,
  draft: EditorDraft,
  storage?: WriteStorage,
): DraftWriteResult {
  try {
    (storage ?? window.localStorage).setItem(key, JSON.stringify(draft));
    return "saved";
  } catch (error) {
    return error instanceof Error && error.name === "QuotaExceededError"
      ? "quota"
      : "unavailable";
  }
}

function forkKey(path: string): string {
  return `learn-apps:v1:fork:${path.replace(/\/+$/, "") || "/"}`;
}

export function saveForkPayload(path: string, content: EditorContent, storage?: WriteStorage): boolean {
  try {
    (storage ?? window.sessionStorage).setItem(forkKey(path), JSON.stringify({ ...content, v: 1 }));
    return true;
  } catch {
    return false;
  }
}

export function consumeForkPayload(
  path: string,
  storage?: Pick<Storage, "getItem" | "removeItem">,
): EditorContent | null {
  try {
    const target = storage ?? window.sessionStorage;
    const key = forkKey(path);
    const raw = target.getItem(key);
    if (raw !== null) target.removeItem(key);
    const value = parseContent(raw);
    return value ? { code: value.code, stdin: value.stdin } : null;
  } catch {
    return null;
  }
}
