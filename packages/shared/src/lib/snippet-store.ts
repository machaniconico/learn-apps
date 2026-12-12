import type { EditorContent } from "./editor-storage";

export interface Snippet extends EditorContent {
  id: string;
  title: string;
  updatedAt: number;
}

export const MAX_SNIPPETS = 20;
export const MAX_SNIPPET_TITLE = 80;

type SnippetError = "limit" | "quota" | "unavailable" | "missing" | "duplicate" | "title";
export type SnippetResult =
  | { ok: true; snippets: Snippet[]; snippet: Snippet }
  | { ok: false; error: SnippetError };

type StorageAccess = Pick<Storage, "getItem" | "setItem">;

export function snippetKey(appId: string): string {
  return `learn-apps:v1:${appId}:snippets`;
}

function isSnippet(value: unknown): value is Snippet {
  if (!value || typeof value !== "object") return false;
  const { id, title, code, stdin, updatedAt } = value as Partial<Snippet>;
  return typeof id === "string" && id.length > 0
    && typeof title === "string" && Boolean(title.trim())
    && typeof code === "string" && typeof stdin === "string"
    && typeof updatedAt === "number" && Number.isFinite(updatedAt);
}

function parseSnippets(raw: string | null): Snippet[] {
  try {
    const data: unknown = JSON.parse(raw ?? "null");
    if (!Array.isArray(data)) return [];
    const ids = new Set<string>();
    return data.filter((value): value is Snippet => {
      if (!isSnippet(value) || ids.has(value.id)) return false;
      ids.add(value.id);
      return true;
    }).slice(0, MAX_SNIPPETS);
  } catch {
    return [];
  }
}

export function createSnippetStore(appId: string, storage?: StorageAccess) {
  const key = snippetKey(appId);
  const target = () => storage ?? window.localStorage;

  function read(): Snippet[] {
    try {
      return parseSnippets(target().getItem(key));
    } catch {
      return [];
    }
  }

  function mutate(change: (snippets: Snippet[]) => SnippetResult): SnippetResult {
    try {
      const backend = target();
      const result = change(parseSnippets(backend.getItem(key)));
      if (result.ok) backend.setItem(key, JSON.stringify(result.snippets));
      return result;
    } catch (error) {
      return { ok: false, error: error instanceof Error && error.name === "QuotaExceededError" ? "quota" : "unavailable" };
    }
  }

  function add(snippets: Snippet[], snippet: Snippet): SnippetResult {
    if (snippets.length >= MAX_SNIPPETS) return { ok: false, error: "limit" };
    if (snippets.some(({ id }) => id === snippet.id)) return { ok: false, error: "duplicate" };
    return { ok: true, snippets: [...snippets, snippet], snippet };
  }

  function create(snippets: Snippet[], title: string, { code, stdin }: EditorContent): SnippetResult {
    title = title.trim().slice(0, MAX_SNIPPET_TITLE);
    if (!title) return { ok: false, error: "title" };
    const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    return add(snippets, { id, title, code, stdin, updatedAt: Date.now() });
  }

  function update(id: string, patch: Partial<Pick<Snippet, "title" | "code" | "stdin">>) {
    return mutate((snippets) => {
      const current = snippets.find((snippet) => snippet.id === id);
      if (!current) return { ok: false, error: "missing" };
      const title = (patch.title ?? current.title).trim().slice(0, MAX_SNIPPET_TITLE);
      if (!title) return { ok: false, error: "title" };
      const snippet = { ...current, ...patch, title, updatedAt: Date.now() };
      return { ok: true, snippets: snippets.map((item) => item.id === id ? snippet : item), snippet };
    });
  }

  return {
    read,
    create: (title: string, content: EditorContent) => mutate((snippets) => create(snippets, title, content)),
    save: (id: string, { code, stdin }: EditorContent) => update(id, { code, stdin }),
    rename: (id: string, title: string) => update(id, { title }),
    duplicate: (id: string, content?: EditorContent) => mutate((snippets) => {
      const source = snippets.find((snippet) => snippet.id === id);
      if (!source) return { ok: false, error: "missing" };
      const suffix = " のコピー";
      return create(snippets, source.title.slice(0, MAX_SNIPPET_TITLE - suffix.length) + suffix, content ?? source);
    }),
    remove: (id: string) => mutate((snippets) => {
      const snippet = snippets.find((item) => item.id === id);
      return snippet
        ? { ok: true, snippets: snippets.filter((item) => item.id !== id), snippet }
        : { ok: false, error: "missing" };
    }),
    restore: (snippet: Snippet) => mutate((snippets) => add(snippets, snippet)),
  };
}
