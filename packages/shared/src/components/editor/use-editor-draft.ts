import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import {
  consumeForkPayload,
  DRAFT_SAVE_DELAY,
  editorDraftKey,
  parseEditorDraft,
  readEditorDraft,
  writeEditorDraft,
  type EditorContent,
  type EditorDraft,
} from "../../lib/editor-storage";

type DraftNotice =
  | { kind: "restored" | "fork"; previous: EditorContent }
  | { kind: "baseChanged" | "external"; draft: EditorDraft };

const sameContent = (a: EditorContent, b: EditorContent) =>
  a.code === b.code && a.stdin === b.stdin;

export function useEditorDraft({
  language, storageKey, baseHash, draftBase, rootRef, variant, content, composing, compositionRef, applyContent, enabled = true,
}: {
  enabled?: boolean;
  language: string;
  storageKey?: string;
  baseHash: string;
  draftBase?: string;
  rootRef: RefObject<HTMLDivElement | null>;
  variant: "lesson" | "free";
  content: EditorContent;
  composing: boolean;
  compositionRef: RefObject<boolean>;
  applyContent: (next: EditorContent) => void;
}) {
  const current = useRef(content);
  const baseline = useRef(content);
  const conflict = useRef(false);
  const initialized = useRef(false);
  const [key, setKey] = useState<string>();
  const [notice, setNotice] = useState<DraftNotice>();
  const [writeResult, setWriteResult] = useState<{ status: ReturnType<typeof writeEditorDraft> }>();
  const [revision, setRevision] = useState(0);

  useLayoutEffect(() => {
    current.current = content;
  }, [content]);

  useLayoutEffect(() => {
    if (!enabled || initialized.current) return;
    initialized.current = true;
    const path = window.location.pathname;
    // DOM order distinguishes identical examples and is stable across hydration
    // and client navigation. Different starter code has its own ordinal group.
    const peers = draftBase === undefined ? [] :
      Array.from(document.querySelectorAll<HTMLElement>("[data-editor-draft-base]"))
        .filter((element) => element.dataset.editorDraftBase === draftBase);
    const ordinal = peers.findIndex((element) => element === rootRef.current);
    const draftKey = editorDraftKey(language, storageKey ?? `${path}:${baseHash}:${ordinal}`);
    const saved = readEditorDraft(draftKey);
    const fork = variant === "free" ? consumeForkPayload(path) : null;
    const initial = current.current;
    baseline.current = saved?.baseHash === baseHash ? saved : initial;

    if (fork) {
      applyContent(fork);
      setNotice({ kind: "fork", previous: baseline.current });
    } else if (saved?.baseHash === baseHash) {
      if (!sameContent(saved, initial)) {
        applyContent(saved);
        setNotice({ kind: "restored", previous: initial });
      }
      setWriteResult({ status: "saved" });
    } else if (saved) {
      setNotice({ kind: "baseChanged", draft: saved });
    }
    setKey(draftKey);
  }, [applyContent, baseHash, draftBase, enabled, language, rootRef, storageKey, variant]);

  const flush = useCallback(() => {
    if (!key || compositionRef.current || conflict.current ||
      sameContent(current.current, baseline.current)) return;
    const draft: EditorDraft = { ...current.current, v: 1, baseHash, updatedAt: Date.now() };
    const result = writeEditorDraft(key, draft);
    if (result === "saved") baseline.current = draft;
    setWriteResult({ status: result });
  }, [baseHash, compositionRef, key]);

  useEffect(() => {
    if (!key || composing || conflict.current || sameContent(content, baseline.current)) return;
    const timeout = window.setTimeout(flush, DRAFT_SAVE_DELAY);
    return () => window.clearTimeout(timeout);
  }, [composing, content, flush, key, revision]);

  useEffect(() => {
    if (!key) return;
    function handleStorage(event: StorageEvent) {
      if (event.key !== key) return;
      try {
        if (event.storageArea !== window.localStorage) return;
      } catch {
        return;
      }
      const next = parseEditorDraft(event.newValue);
      if (!next) return;
      if (sameContent(next, current.current)) {
        baseline.current = next;
        setWriteResult({ status: "saved" });
        return;
      }
      conflict.current = true;
      setNotice({ kind: "external", draft: next });
    }
    window.addEventListener("storage", handleStorage);
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [flush, key]);

  function dismissNotice() {
    if (notice?.kind === "external") {
      baseline.current = notice.draft;
      conflict.current = false;
      setRevision((value) => value + 1);
    }
    setNotice(undefined);
  }

  function useNoticeContent() {
    if (!notice) return;
    if ("previous" in notice) {
      applyContent(notice.previous);
    } else {
      if (notice.kind === "external") baseline.current = notice.draft;
      conflict.current = false;
      setRevision((value) => value + 1);
      applyContent(notice.draft);
      if (notice.kind === "external") setWriteResult({ status: "saved" });
    }
    setNotice(undefined);
  }

  const saveStatus = conflict.current ? "保存を一時停止"
    : writeResult?.status === "quota" ? "保存できません（容量不足）"
    : writeResult?.status === "unavailable" ? "自動保存を利用できません"
    : !sameContent(content, baseline.current) ? "保存待ち"
    : writeResult?.status === "saved" ? "保存済み" : "自動保存オン";

  return { notice, dismissNotice, useNoticeContent, saveStatus, flush };
}
