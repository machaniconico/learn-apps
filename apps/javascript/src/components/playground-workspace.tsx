"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createSnippetStore, MAX_SNIPPETS, MAX_SNIPPET_TITLE, snippetKey } from "@learn-apps/shared/lib/snippet-store";
import { encodeSharedCode } from "@learn-apps/shared/lib/url-share";
import { parsePlaygroundCode, type PlaygroundCode } from "../lib/playground-preview";

export interface PlaygroundTemplate extends PlaygroundCode {
  title: string;
}

interface PlaygroundWorkspaceProps {
  code: PlaygroundCode;
  templates: readonly PlaygroundTemplate[];
  ready: boolean;
  onLoad: (code: PlaygroundCode) => void;
}

export const playgroundButton = "min-h-11 cursor-pointer rounded-md border border-gray-600 px-2.5 text-sm font-medium text-gray-200 hover:bg-gray-800 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-500 disabled:cursor-default disabled:opacity-50 aria-pressed:border-emerald-600 aria-pressed:bg-gray-800";
const field = "min-h-11 min-w-0 max-w-full rounded-md border border-gray-600 bg-gray-950 px-2.5 text-sm text-gray-100 focus-visible:outline-2 focus-visible:outline-cyan-500 disabled:opacity-50";
const language = "javascript";

export function PlaygroundWorkspace({ code, templates, ready, onLoad }: PlaygroundWorkspaceProps) {
  const store = useMemo(() => createSnippetStore(language), []);
  const [snippets, setSnippets] = useState<ReturnType<typeof store.read>>([]);
  const [selected, setSelected] = useState("");
  const [title, setTitle] = useState("");
  const [notice, setNotice] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    const update = () => setSnippets(store.read());
    update();
    function onStorage(event: StorageEvent) {
      if (event.key === snippetKey(language) || event.key === null) update();
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [store]);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = store.create(title, { code: JSON.stringify(code), stdin: "" });
    if (!result.ok) {
      setNotice(result.error === "limit" ? `スニペットは ${MAX_SNIPPETS} 件まで保存できます。` : "スニペットを保存できませんでした。");
      return;
    }
    setSnippets(result.snippets);
    setSelected(result.snippet.id);
    setTitle("");
    setNotice("スニペットを保存しました。");
  }

  function loadSnippet() {
    const snippet = snippets.find((item) => item.id === selected);
    const next = parsePlaygroundCode(snippet?.code ?? null);
    if (next) {
      onLoad(next);
      setNotice(`「${snippet?.title}」を読み込みました。`);
    } else {
      setNotice("スニペットを読み込めませんでした。");
    }
  }

  function removeSnippet() {
    const result = store.remove(selected);
    if (result.ok) {
      setSnippets(result.snippets);
      setSelected("");
    }
    setNotice(result.ok ? "スニペットを削除しました。" : "スニペットを削除できませんでした。");
  }

  async function share() {
    setSharing(true);
    setShareUrl("");
    const result = await encodeSharedCode({ v: 1, lang: language, code: JSON.stringify(code) });
    setSharing(false);
    if (!result.ok) {
      setNotice(result.error);
      return;
    }
    const url = new URL(window.location.href);
    url.hash = result.hash;
    setShareUrl(url.href);
    try {
      await navigator.clipboard.writeText(url.href);
      setNotice("共有リンクをコピーしました。");
    } catch {
      setNotice("共有リンクを作成しました。リンク欄からコピーできます。");
    }
  }

  const savedSelection = snippets.some(({ id }) => id === selected) ? selected : "";
  return (
    <section aria-label="ワークスペースの操作" className="grid gap-2 border-b border-gray-700 bg-gray-900 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <select aria-label="テンプレート" value="" disabled={!ready} className={field} onChange={(event) => {
          const template = templates[Number(event.target.value)];
          if (event.target.value && template) {
            onLoad({ html: template.html, css: template.css, js: template.js });
            setSelected("");
            setNotice(`「${template.title}」を読み込みました。`);
          }
        }}>
          <option value="" disabled>テンプレート</option>
          {templates.map(({ title }, index) => <option key={title} value={index}>{title}</option>)}
        </select>
        <button type="button" className={playgroundButton} disabled={!ready || sharing} onClick={share}>
          {sharing ? "共有リンクを作成中" : "URL共有"}
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-gray-700 pt-2">
        <select aria-label="保存したスニペット" value={savedSelection} disabled={!ready || snippets.length === 0}
          className={field} onChange={(event) => setSelected(event.target.value)}>
          <option value="">保存したスニペット</option>
          {snippets.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
        </select>
        <button type="button" className={playgroundButton} disabled={!ready || !savedSelection} onClick={loadSnippet}>読み込む</button>
        <button type="button" className={playgroundButton} disabled={!ready || !savedSelection} onClick={removeSnippet}>削除</button>
        <form className="flex min-w-0 flex-wrap gap-2 sm:ml-auto" onSubmit={save}>
          <input aria-label="新しいスニペット名" placeholder="スニペット名" maxLength={MAX_SNIPPET_TITLE}
            className={`${field} w-44`} value={title} disabled={!ready} onChange={(event) => setTitle(event.target.value)} />
          <button type="submit" className={playgroundButton} disabled={!ready || !title.trim() || snippets.length >= MAX_SNIPPETS}>
            新規保存
          </button>
          <span className="self-center text-xs text-gray-300">{snippets.length} / {MAX_SNIPPETS} 件</span>
        </form>
      </div>
      {shareUrl && <label className="flex flex-wrap items-center gap-2 text-sm text-gray-200">
        共有リンク
        <input className={`${field} grow font-mono`} value={shareUrl} readOnly onFocus={(event) => event.target.select()} />
      </label>}
      {notice && <p role="status" className="text-sm text-gray-200">{notice}</p>}
    </section>
  );
}
