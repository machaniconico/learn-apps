import { describe, expect, it } from "vitest";
import { createSnippetStore, MAX_SNIPPETS, snippetKey, type SnippetResult } from "../snippet-store";

const app = "go";
const content = { code: "package main", stdin: "標準入力" };

function memoryStorage() {
  const entries = new Map<string, string>();
  return {
    getItem: (key: string) => entries.get(key) ?? null,
    setItem: (key: string, value: string) => { entries.set(key, value); },
  };
}

function success(result: SnippetResult) {
  if (!result.ok) throw new Error(result.error);
  return result.snippet;
}

describe("snippet storage", () => {
  it("creates, edits, renames, duplicates and deletes snippets", () => {
    const storage = memoryStorage();
    const store = createSnippetStore(app, storage);
    const note = success(store.create("  最初のノート  ", content));
    expect(note).toMatchObject({ ...content, title: "最初のノート" });
    expect(storage.getItem(snippetKey(app))).toBe(JSON.stringify([note]));

    const updated = success(store.save(note.id, { code: "updated", stdin: "" }));
    expect(updated).toMatchObject({ id: note.id, title: note.title, code: "updated", stdin: "" });
    const renamed = success(store.rename(note.id, "別の名前"));
    const copy = success(store.duplicate(note.id));
    expect(copy).toMatchObject({ title: "別の名前 のコピー", code: "updated", stdin: "" });
    expect(copy.id).not.toBe(renamed.id);

    expect(success(store.remove(note.id))).toEqual(renamed);
    expect(store.read()).toEqual([copy]);
    expect(store.save(note.id, content)).toEqual({ ok: false, error: "missing" });
    expect(createSnippetStore("sql", storage).read()).toEqual([]);
  });

  it("preserves the deleted note for undo, including its identifier", () => {
    const store = createSnippetStore(app, memoryStorage());
    const note = success(store.create("Undo", content));
    const removed = success(store.remove(note.id));
    expect(store.read()).toEqual([]);
    expect(success(store.restore(removed))).toEqual(note);
    expect(store.restore(removed)).toEqual({ ok: false, error: "duplicate" });
    expect(store.read()).toEqual([note]);
  });

  it("limits create, duplicate and undo to 20 persisted notes", () => {
    const store = createSnippetStore(app, memoryStorage());
    const first = success(store.create("1", content));
    for (let index = 1; index < MAX_SNIPPETS; index++) success(store.create(String(index + 1), content));
    expect(store.create("21", content)).toEqual({ ok: false, error: "limit" });
    expect(store.duplicate(first.id)).toEqual({ ok: false, error: "limit" });
    const removed = success(store.remove(first.id));
    success(store.create("replacement", content));
    expect(store.restore(removed)).toEqual({ ok: false, error: "limit" });
    expect(store.read()).toHaveLength(20);
  });

  it("recovers from malformed JSON and drops invalid or duplicate records", () => {
    const storage = memoryStorage();
    const store = createSnippetStore(app, storage);
    const key = snippetKey(app);
    storage.setItem(key, "{oops");
    expect(store.read()).toEqual([]);
    const valid = success(store.create("復元", content));
    storage.setItem(key, JSON.stringify([null, { id: "bad" }, valid, valid]));
    expect(store.read()).toEqual([valid]);
  });

  it("reports quota exhaustion without updating the saved list", () => {
    const storage = memoryStorage();
    const store = createSnippetStore(app, storage);
    const note = success(store.create("保存済み", content));
    const full = createSnippetStore(app, {
      getItem: storage.getItem,
      setItem: () => { throw new DOMException("Storage full", "QuotaExceededError"); },
    });
    expect(full.rename(note.id, "未保存")).toEqual({ ok: false, error: "quota" });
    expect(full.read()).toEqual([note]);
  });
});
