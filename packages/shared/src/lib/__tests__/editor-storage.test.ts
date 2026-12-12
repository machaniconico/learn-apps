import { describe, expect, it } from "vitest";
import {
  consumeForkPayload, editorDraftKey, hashEditorCode, parseEditorDraft,
  readEditorDraft, saveForkPayload, writeEditorDraft, type EditorDraft,
} from "../editor-storage";

function memoryStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); },
  };
}

const code = 'println!("こんにちは");';
const draft: EditorDraft = { v: 1, code, stdin: "1\n2", updatedAt: 123, baseHash: hashEditorCode(code) };

describe("editor draft storage", () => {
  it("round-trips code, stdin and the baseline hash under a language-scoped key", () => {
    const storage = memoryStorage();
    const key = editorDraftKey("rust", "freespace");
    expect(key).toBe("learn-apps:v1:rust:draft:freespace");
    expect(writeEditorDraft(key, draft, storage)).toBe("saved");
    expect(readEditorDraft(key, storage)).toEqual(draft);
    expect(readEditorDraft(editorDraftKey("c", "freespace"), storage)).toBeNull();
    expect(hashEditorCode(code + "\n")).not.toBe(draft.baseHash);
  });

  it.each(["{", "null", '{"v":2}', JSON.stringify({ ...draft, baseHash: false }),
    JSON.stringify({ ...draft, updatedAt: null })])("ignores invalid drafts: %s", (raw) => {
    expect(parseEditorDraft(raw)).toBeNull();
  });

  it("handles quota errors and unavailable storage", () => {
    const quota = { setItem() { throw new DOMException("full", "QuotaExceededError"); } };
    const blocked = { setItem() { throw new DOMException("disabled", "SecurityError"); } };
    expect(writeEditorDraft("draft", draft, quota)).toBe("quota");
    expect(writeEditorDraft("draft", draft, blocked)).toBe("unavailable");
    expect(readEditorDraft("draft", { getItem() { throw new Error("blocked"); } })).toBeNull();
  });

  it("consumes a fork once at its destination, regardless of the trailing slash", () => {
    const storage = memoryStorage();
    const content = { code, stdin: "42" };
    expect(saveForkPayload("/freespace", content, storage)).toBe(true);
    expect(consumeForkPayload("/learn", storage)).toBeNull();
    expect(consumeForkPayload("/freespace/", storage)).toEqual(content);
    expect(consumeForkPayload("/freespace", storage)).toBeNull();
  });
});
