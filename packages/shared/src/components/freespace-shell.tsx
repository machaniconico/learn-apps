"use client";

import {
  useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState,
  type ComponentType, type FormEvent, type ReactNode,
} from "react";
import { codeFileExtension, downloadCodeFile, readCodeFile } from "../lib/file-io";
import {
  consumeForkPayload, DRAFT_SAVE_DELAY, editorDraftKey, hashEditorCode,
  readEditorDraft, writeEditorDraft, type EditorContent,
} from "../lib/editor-storage";
import {
  createSnippetStore, MAX_SNIPPETS, MAX_SNIPPET_TITLE, snippetKey, type Snippet, type SnippetResult,
} from "../lib/snippet-store";
import { decodeSharedCode, encodeSharedCode } from "../lib/url-share";
import type { CodeEditorProps } from "./code-editor";
import { EditorNotice, type EditorNoticeData } from "./editor/editor-notice";
import { editorButton } from "./editor/editor-toolbar";

export interface FreespaceTemplate {
  title: string;
  code: string;
  stdin?: string;
}

export interface FreespaceChallenge extends FreespaceTemplate {
  description: string;
  expectedOutput?: string;
}

type FreeEditorProps = Pick<CodeEditorProps, "defaultCode" | "height" | "variant" |
  "value" | "onChange" | "stdinValue" | "onStdinChange" | "expectedOutput" |
  "layout" | "splitStorageKey" | "persistDraft" | "draftStatus">;

interface FreespaceShellProps {
  language: string;
  title: string;
  description: string;
  templates: readonly [FreespaceTemplate, ...FreespaceTemplate[]];
  challenges: readonly FreespaceChallenge[];
  editor: ComponentType<FreeEditorProps>;
  editorOptions?: Pick<CodeEditorProps, "onRun" | "editorRef" | "renderOutput" | "executionVersion" | "executionDisabled">;
  tools?: ReactNode;
}

type DetachedDocument = EditorContent & { id: string; title: string; kind: "share" | "fork" | "file" | "note"; changed: boolean };
const button = `${editorButton} whitespace-nowrap border border-gray-700`;
const field = "min-h-11 min-w-0 max-w-full rounded-md border border-gray-600 bg-gray-950 px-2.5 text-sm text-gray-100 focus-visible:outline-2 focus-visible:outline-cyan-300";
const storageErrors = {
  limit: "ノートは20件まで保存できます。空きを作ってからお試しください。",
  quota: "ブラウザの保存容量が不足しています。ファイルとして保存できます。",
  unavailable: "ブラウザに保存できませんでした。ファイルとして保存できます。",
  missing: "ノートが見つかりません。別のタブで削除された可能性があります。",
  duplicate: "このノートはすでに復元されています。",
  title: "ノートの名前を入力してください。",
};

const sameContent = (a: EditorContent, b: EditorContent) => a.code === b.code && a.stdin === b.stdin;
const templateContent = ({ code, stdin = "" }: FreespaceTemplate): EditorContent => ({ code, stdin });

export function FreespaceShell({
  language, title, description, templates, challenges, editor: Editor, editorOptions, tools,
}: FreespaceShellProps) {
  const initial = useMemo(() => templateContent(templates[0]), [templates]);
  const store = useMemo(() => createSnippetStore(language), [language]);
  const draftKey = editorDraftKey(language, "freespace");
  const [draft, setDraft] = useState(initial);
  const [draftStatus, setDraftStatus] = useState("自動保存オン");
  const [active, setActive] = useState<DetachedDocument | null>(null);
  const [pendingShared, setPendingShared] = useState<DetachedDocument | null>(null);
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [deleted, setDeleted] = useState<Snippet>();
  const [rename, setRename] = useState<string>();
  const [challenge, setChallenge] = useState<FreespaceChallenge>();
  const [starter, setStarter] = useState(templates[0]);
  const [notice, setNotice] = useState<EditorNoticeData>();
  const [shareUrl, setShareUrl] = useState("");
  const [sharing, setSharing] = useState(false);
  const [reading, setReading] = useState(false);
  const [ready, setReady] = useState(false);
  const [layout, setLayout] = useState<"vertical" | "horizontal">("horizontal");
  const [focused, setFocused] = useState(false);
  const [revision, setRevision] = useState(0);
  const pendingDraft = useRef<EditorContent | null>(null);
  const baselineDraft = useRef<EditorContent | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const overlay = useRef<HTMLDialogElement>(null);
  const focusButton = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const content = active ?? draft;
  const note = active?.kind === "note" ? active : undefined;
  const noteSaved = note && snippets.find(({ id }) => id === note.id);
  const dirty = Boolean(active?.changed && (!noteSaved || !sameContent(active, noteSaved)));
  const workspace = useRef({ active, revision, dirty });

  useLayoutEffect(() => {
    workspace.current = { active, revision, dirty };
  }, [active, revision, dirty]);

  const flushDraft = useCallback((overwrite = false) => {
    const next = pendingDraft.current;
    if (!next) return;
    const saved = readEditorDraft(draftKey);
    const baseline = baselineDraft.current;
    if (!overwrite && saved && (!baseline || !sameContent(saved, baseline)) && !sameContent(next, saved)) {
      setDraftStatus("保存を一時停止");
      setNotice({
        text: "別のタブでも下書きが編集されました。",
        tone: "warning",
        actions: [
          { label: "別のタブの下書きを開く", run: () => {
            pendingDraft.current = null;
            const latest = readEditorDraft(draftKey) ?? saved;
            baselineDraft.current = latest;
            setDraft(latest);
            setDraftStatus("保存済み");
            setRevision((value) => value + 1);
            setNotice(undefined);
          } },
          { label: "この下書きを保存", run: () => { flushDraft(true); } },
        ],
      });
      return;
    }
    const result = writeEditorDraft(draftKey, { ...next, v: 1, baseHash: hashEditorCode(initial.code), updatedAt: Date.now() });
    if (result === "saved") {
      pendingDraft.current = null;
      baselineDraft.current = next;
      setDraftStatus("保存済み");
      if (overwrite) setNotice({ text: "下書きを保存しました。" });
    } else {
      setDraftStatus("保存できません");
      setNotice({ text: storageErrors[result], tone: "error" });
    }
  }, [draftKey, initial]);

  useEffect(() => {
    let cancelled = false;
    let hashRequest = 0;
    let fork = consumeForkPayload(window.location.pathname);
    const saved = readEditorDraft(draftKey);
    baselineDraft.current = saved;
    if (saved) {
      setDraft(saved);
      setDraftStatus("保存済み");
    }
    setSnippets(store.read());

    async function loadHash(first: boolean) {
      const request = ++hashRequest;
      const hash = window.location.hash;
      if (hash.startsWith("#code=")) {
        const shared = await decodeSharedCode(hash);
        if (cancelled || request !== hashRequest) return;
        if (shared?.lang === language) {
          const sharedDocument: DetachedDocument = {
            id: "share", kind: "share", title: shared.title || "共有コード",
            code: shared.code, stdin: shared.stdin ?? "", changed: false,
          };
          const current = workspace.current;
          if (first || (!current.dirty && current.active?.kind !== "note")) {
            setActive(sharedDocument);
            setStarter({ title: sharedDocument.title, code: sharedDocument.code });
            setChallenge(undefined);
            setShareUrl("");
            setPendingShared(null);
            setRevision((value) => value + 1);
          } else {
            setPendingShared(sharedDocument);
          }
          setReady(true);
          return;
        }
        setNotice({
          text: shared ? "別の言語の共有リンクです。" : "共有リンクが無効か、対応する上限を超えています。",
          tone: "error",
        });
      }
      setPendingShared(null);
      if (fork) {
        setActive({ ...fork, id: "fork", kind: "fork", title: "レッスンのコード", changed: false });
        setStarter({ title: "レッスンのコード", code: fork.code });
        fork = null;
      }
      setReady(true);
    }
    function handleHash() { void loadHash(false); }
    function handleStorage(event: StorageEvent) {
      if (event.key === snippetKey(language) || event.key === null) setSnippets(store.read());
      if (event.key === draftKey && !pendingDraft.current) {
        const updated = readEditorDraft(draftKey);
        baselineDraft.current = updated;
        setDraft(updated ?? initial);
        setDraftStatus(updated ? "保存済み" : "自動保存オン");
      }
    }
    void loadHash(true);
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("storage", handleStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("storage", handleStorage);
    };
  }, [draftKey, initial, language, store]);

  useEffect(() => {
    const timer = pendingDraft.current ? window.setTimeout(flushDraft, DRAFT_SAVE_DELAY) : undefined;
    return () => window.clearTimeout(timer);
  }, [draft, flushDraft]);

  useEffect(() => {
    const handlePageHide = () => flushDraft();
    window.addEventListener("pagehide", handlePageHide);
    return () => {
      window.removeEventListener("pagehide", handlePageHide);
      flushDraft();
    };
  }, [flushDraft]);

  useEffect(() => {
    if (!focused) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = previous; };
  }, [focused]);

  function toggleFocus() {
    const dialog = overlay.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
    } else {
      dialog.showModal();
      setFocused(true);
      focusButton.current?.focus();
    }
  }

  function edit(patch: Partial<EditorContent>) {
    if (active) {
      setActive((current) => current ? { ...current, ...patch, changed: true } : current);
    } else {
      const next = { ...(pendingDraft.current ?? draft), ...patch };
      pendingDraft.current = next;
      setDraft(next);
      setDraftStatus("保存待ち");
    }
    setShareUrl("");
  }

  function canLeave() {
    return !workspace.current.dirty || window.confirm("保存していない変更を破棄して切り替えますか？");
  }

  function clearShareHash() {
    if (window.location.hash.startsWith("#code=")) {
      const url = new URL(window.location.href);
      url.hash = "";
      window.history.replaceState(window.history.state, "", url.href);
    }
    setPendingShared(null);
  }

  function openDocument(next: DetachedDocument | null) {
    flushDraft();
    setActive(next);
    setChallenge(undefined);
    setStarter(next ? { title: next.title, code: next.code } : templates[0]);
    setShareUrl("");
    setRename(undefined);
    setRevision((value) => value + 1);
    if (next?.kind !== "share") clearShareHash();
  }

  function openNote(next: Snippet) {
    openDocument({ ...next, kind: "note", changed: false });
  }

  function applyStarter(item: FreespaceTemplate, task?: FreespaceChallenge) {
    if (!sameContent(content, templateContent(item)) &&
      !window.confirm("エディタのコードと標準入力を置き換えますか？")) return;
    setStarter(item);
    setChallenge(task);
    edit(templateContent(item));
  }

  function applySnippetResult(result: SnippetResult, onSuccess: (snippet: Snippet) => void, message: string) {
    if (!result.ok) {
      setNotice({ text: storageErrors[result.error], tone: "error" });
      return;
    }
    setSnippets(result.snippets);
    onSuccess(result.snippet);
    setNotice({ text: message });
  }

  function createNote() {
    applySnippetResult(store.create(note ? "新しいノート" : (active?.title ?? "新しいノート"),
      note ? { code: "", stdin: "" } : content), openNote, "ノートを作成しました。");
  }

  function renameNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!note || rename === undefined) return;
    applySnippetResult(store.rename(note.id, rename), (saved) => {
      setActive({ ...note, title: saved.title });
      setRename(undefined);
    }, "ノートの名前を変更しました。");
  }

  async function share() {
    setSharing(true);
    setShareUrl("");
    try {
      const result = await encodeSharedCode({
        v: 1, lang: language, code: content.code, stdin: content.stdin || undefined, title: active?.title,
      });
      if (!result.ok) {
        setNotice({ text: result.error, tone: "error" });
        return;
      }
      const url = new URL(window.location.href);
      url.hash = result.hash;
      setShareUrl(url.href);
      try {
        await navigator.clipboard.writeText(url.href);
        setNotice({ text: "共有リンクをコピーしました。" });
      } catch {
        setNotice({ text: "共有リンクを選択してコピーできます。" });
      }
    } finally {
      setSharing(false);
    }
  }

  async function openFile(file: File) {
    setReading(true);
    const request = workspace.current.revision;
    try {
      const result = await readCodeFile(file);
      if (request !== workspace.current.revision) return;
      if (!result.ok) {
        setNotice({ text: result.error, tone: "error" });
      } else if (canLeave()) {
        openDocument({ id: "file", kind: "file", title: file.name, code: result.code, stdin: "", changed: false });
        setNotice({ text: "ファイルを読み込みました。" });
      }
    } finally {
      setReading(false);
    }
  }

  return (
    <dialog ref={overlay} aria-labelledby={titleId}
      className={`${focused ? "fixed inset-0 h-dvh max-h-none overflow-auto" : "relative inset-auto block"} m-0 w-full max-w-none border-0 bg-gray-950 text-gray-100`}
      onClose={() => { setFocused(false); focusButton.current?.focus(); }}
      onKeyDownCapture={(event) => {
        if (focused && event.key === "Escape" && !event.nativeEvent.isComposing) {
          event.preventDefault();
          event.stopPropagation();
          overlay.current?.close();
        }
      }}>
      <div className={`mx-auto grid max-w-[90rem] gap-4 px-3 sm:px-6 ${focused ? "py-2" : "py-5 sm:py-8"}`}>
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span aria-hidden="true" className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-gray-700 bg-gray-900 font-mono text-lg text-gray-200">&gt;_</span>
            <div>
              <h1 id={titleId} className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h1>
              <p className="mt-1 text-sm text-gray-300">{description}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="hidden lg:block">
              <button type="button" aria-pressed={layout === "horizontal"} className={button}
                onClick={() => setLayout(layout === "horizontal" ? "vertical" : "horizontal")}>
                {layout === "horizontal" ? "横並び" : "縦並び"}
              </button>
            </div>
            <button type="button" ref={focusButton} aria-pressed={focused} className={button} onClick={toggleFocus}>
              {focused ? "集中モードを終了" : "集中モード"}
            </button>
          </div>
        </header>

        <section aria-label="ワークスペースの操作" className="grid gap-2 rounded-xl border border-gray-700 bg-gray-900 p-2 sm:p-3">
          <div className="flex flex-wrap items-center gap-2">
            <select aria-label="テンプレート" className={`${field} w-[calc(50%-0.25rem)] sm:w-auto`} value="" disabled={!ready} onChange={(event) => {
              const item = templates[Number(event.target.value)];
              if (event.target.value && item) applyStarter(item);
            }}>
              <option value="" disabled>テンプレート</option>
              {templates.map(({ title }, index) => <option key={title} value={index}>{title}</option>)}
            </select>
            <select aria-label="ミニお題" className={`${field} w-[calc(50%-0.25rem)] sm:w-auto`} value="" disabled={!ready} onChange={(event) => {
              const task = challenges[Number(event.target.value)];
              if (event.target.value && task) applyStarter(task, task);
            }}>
              <option value="" disabled>ミニお題</option>
              {challenges.map(({ title }, index) => <option key={title} value={index}>{title}</option>)}
            </select>
            <div className="flex flex-wrap gap-2 sm:ml-auto">
              <button type="button" className={button} disabled={!ready || sharing} onClick={share}>{sharing ? "共有リンクを作成中" : "URL共有"}</button>
              <button type="button" className={button} disabled={!ready} onClick={() => downloadCodeFile(language, content.code, active?.title)}>ファイル保存</button>
              <button type="button" className={button} disabled={!ready || reading} onClick={() => fileInput.current?.click()}>{reading ? "読み込み中" : "ファイル読込"}</button>
              <input ref={fileInput} type="file" aria-label="コードファイル" accept={`text/*,${codeFileExtension(language)}`} hidden
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (file) void openFile(file);
                }} />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-gray-700 pt-2">
            <label htmlFor={`${titleId}-notebook`} className="text-sm font-medium text-gray-200">マイ・ノートブック</label>
            <select id={`${titleId}-notebook`} className={`${field} w-48`} value={active?.id ?? ""} disabled={!ready} onChange={(event) => {
              if (!canLeave()) return;
              const next = snippets.find(({ id }) => id === event.target.value);
              if (next) openNote(next);
              else openDocument(null);
            }}>
              <option value="">下書き</option>
              {active && active.kind !== "note" && <option value={active.id}>{active.title}</option>}
              {note && !noteSaved && <option value={note.id}>{note.title}（削除済み）</option>}
              {snippets.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
            </select>
            <button type="button" className={button} disabled={!ready || snippets.length >= MAX_SNIPPETS}
              onClick={() => { if (!note || canLeave()) createNote(); }}>{note ? "新規ノート" : "コードから新規ノート"}</button>
            {note && (
              <>
                <button type="button" className={button} disabled={!dirty || !noteSaved}
                  onClick={() => applySnippetResult(store.save(note.id, note), () => setActive({ ...note, changed: false }), "ノートを保存しました。")}>ノートを保存</button>
                <button type="button" className={button} disabled={!noteSaved} onClick={() => setRename(note.title)}>名前変更</button>
                <button type="button" className={button} disabled={!noteSaved || snippets.length >= MAX_SNIPPETS}
                  onClick={() => applySnippetResult(store.duplicate(note.id, note), openNote, "ノートを複製しました。")}>複製</button>
                <button type="button" className={button} disabled={!noteSaved} onClick={() => {
                  if (canLeave()) applySnippetResult(store.remove(note.id), (removed) => {
                    setDeleted(removed);
                    openDocument(null);
                  }, "ノートを削除しました。");
                }}>削除</button>
              </>
            )}
            {deleted && <button type="button" className={button} onClick={() =>
              applySnippetResult(store.restore(deleted), () => setDeleted(undefined), "削除したノートを復元しました。")}>削除を取り消す</button>}
            <span className="ml-auto text-sm text-gray-300">{snippets.length} / {MAX_SNIPPETS} 件</span>
          </div>
          {rename !== undefined && (
            <form onSubmit={renameNote} className="flex flex-wrap items-center gap-2" onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                setRename(undefined);
              }
            }}>
              <label htmlFor={`${titleId}-rename`} className="text-sm text-gray-200">ノートの名前</label>
              <input id={`${titleId}-rename`} className={field} autoFocus required maxLength={MAX_SNIPPET_TITLE}
                value={rename} onChange={(event) => setRename(event.target.value)} />
              <button className={button} type="submit" disabled={!rename.trim()}>変更する</button>
              <button className={button} type="button" onClick={() => setRename(undefined)}>キャンセル</button>
            </form>
          )}
          {shareUrl && <label className="flex flex-wrap items-center gap-2 text-sm text-gray-200">
            共有リンク
            <input className={`${field} grow font-mono`} readOnly value={shareUrl} onFocus={(event) => event.target.select()} />
          </label>}
        </section>

        {pendingShared && <EditorNotice notice={{ text: "新しい共有リンクを開けます。", actions: [
          { label: "共有コードを開く", run: () => {
            if (canLeave()) {
              openDocument(pendingShared);
              setPendingShared(null);
            }
          } },
        ] }} />}
        {active?.kind === "share" && <EditorNotice notice={{
          text: "共有されたコードを読み込みました。内容を確認してから［実行］を押してください。",
          actions: [{ label: "下書きに戻る", run: () => { if (canLeave()) openDocument(null); } }],
        }} />}
        {active?.kind === "fork" && <EditorNotice notice={{
          text: "レッスンのコードと標準入力を引き継ぎました。",
          actions: [{ label: "下書きに戻る", run: () => { if (canLeave()) openDocument(null); } }],
        }} />}
        {notice && <EditorNotice notice={{ ...notice, actions: [...(notice.actions ?? []),
          { label: "通知を閉じる", run: () => setNotice(undefined) }] }} />}
        {challenge && <aside className="rounded-lg border border-gray-700 bg-gray-900 p-3 text-sm text-gray-200">
          <h2 className="font-semibold">{challenge.title}</h2>
          <p className="mt-1">{challenge.description}</p>
          {challenge.expectedOutput !== undefined && (
            <pre className="mt-2 overflow-auto whitespace-pre-wrap font-mono text-xs">期待される出力：{challenge.expectedOutput}</pre>
          )}
        </aside>}
        {tools}
        {ready ? <Editor {...editorOptions} key={revision} defaultCode={starter.code} height={focused ? "clamp(320px, 62dvh, 900px)" : "min(55dvh, 480px)"}
          variant="free" persistDraft={false} draftStatus={note ? (dirty ? "ノートに未保存" : noteSaved ? "ノートに保存済み" : "ノートは削除済み")
            : active ? "一時編集" : draftStatus} value={content.code} onChange={(code) => edit({ code })}
          stdinValue={content.stdin} onStdinChange={(stdin) => edit({ stdin })}
          expectedOutput={challenge?.expectedOutput} layout={layout}
          splitStorageKey={`learn-apps:v1:${language}:freespace:split`} />
          : <p role="status" className="p-3 text-sm text-gray-300">エディタを読み込み中です。</p>}
      </div>
    </dialog>
  );
}
