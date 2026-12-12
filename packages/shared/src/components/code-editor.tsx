"use client";

import {
  useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, type CSSProperties, type ReactNode, type Ref,
} from "react";
import { undo, undoDepth } from "@codemirror/commands";
import { openSearchPanel } from "@codemirror/search";
import type { Extension } from "@codemirror/state";
import type { EditorView } from "@codemirror/view";
import { executeCode, type ExecutionResult } from "../lib/code-runner";
import { createEditorLinter } from "../lib/editor-linter";
import { hashEditorCode, saveForkPayload, type EditorContent } from "../lib/editor-storage";
import { checkFullWidthChars, fixFullWidthChars, type BracketCheckOptions, type LintMessage } from "../lib/lint";
import { FORMAT_LABEL, formatEditor } from "../lib/editor-format";
import { editorColors } from "../lib/editor-theme";
import { useDocumentTheme } from "../lib/use-document-theme";
import { detectStdinRequirement } from "../lib/stdin-detector";
import { EditorCore, replaceEditorCode } from "./editor/editor-core";
import { EditorNotice, type EditorNoticeData } from "./editor/editor-notice";
import { EditorOutputPanel, type EditorRun, type EditorTab } from "./editor/editor-output-panel";
import { EditorPanes } from "./editor/editor-panes";
import { EditorStatusBar } from "./editor/editor-status-bar";
import { editorButton, EditorToolbar, type EditorAction } from "./editor/editor-toolbar";
import { useEditorDraft } from "./editor/use-editor-draft";

export interface CodeEditorHandle {
  insertText: (text: string) => void;
}

export interface CodeEditorProps {
  language: string;
  languageLabel: string;
  subtitle?: string;
  accentTextClass?: string;
  accentButtonClass?: string;
  defaultCode: string;
  height?: string;
  minHeight?: string;
  languageExtensions: Extension[];
  linter?: (code: string) => LintMessage[];
  commentOptions?: BracketCheckOptions;
  onRun?: (code: string, stdin: string, signal?: AbortSignal) => Promise<ExecutionResult>;
  runningLabel?: string;
  expectedOutput?: string;
  enableStdin?: boolean;
  topBanner?: ReactNode;
  symbolSnippets?: string[];
  variant?: "lesson" | "free";
  storageKey?: string;
  value?: string;
  onChange?: (code: string) => void;
  freespacePath?: string;
  onFork?: (code: string, stdin: string) => void;
  layout?: "vertical" | "horizontal";
  defaultLayout?: "vertical" | "horizontal";
  splitStorageKey?: string;
  persistDraft?: boolean;
  draftStatus?: string;
  stdinValue?: string;
  onStdinChange?: (stdin: string) => void;
  editorRef?: Ref<CodeEditorHandle>;
  renderOutput?: (result: ExecutionResult) => ReactNode;
  executionVersion?: number;
  executionDisabled?: boolean;
}

const DEFAULT_SYMBOLS = ["{}", "()", "[]", ";", ":", '"', "'", "=", "==", "!=", "<", ">", "&&", "||", "\\n"];
const FONT_SIZES = [12, 14, 16, 18];

interface ActiveRun extends EditorContent {
  controller: AbortController;
  started: number;
}

export function CodeEditor(props: CodeEditorProps) {
  const baseHash = hashEditorCode(props.defaultCode);
  const key = JSON.stringify([props.language, props.storageKey, props.variant, baseHash]);
  return <EditorSession key={key} {...props} baseHash={baseHash} />;
}

function EditorSession({
  language, languageLabel, subtitle = "エディタ", accentTextClass = "text-cyan-400",
  accentButtonClass = "bg-cyan-700 hover:bg-cyan-600", defaultCode, height = "300px",
  minHeight, languageExtensions, linter, commentOptions, onRun, runningLabel = "実行中...",
  expectedOutput, enableStdin = true, topBanner, symbolSnippets = DEFAULT_SYMBOLS,
  variant = "lesson", storageKey, value, onChange, freespacePath, onFork, layout, defaultLayout,
  splitStorageKey, persistDraft = true, draftStatus, stdinValue, onStdinChange, editorRef, renderOutput,
  executionVersion, executionDisabled = false, baseHash,
}: CodeEditorProps & { baseHash: string }) {
  const [localCode, setLocalCode] = useState(defaultCode);
  const code = value ?? localCode;
  const [localStdin, setLocalStdin] = useState("");
  const stdin = stdinValue ?? localStdin;
  const setStdin = useCallback((next: string) => {
    setLocalStdin(next);
    onStdinChange?.(next);
  }, [onStdinChange]);
  const [tab, setTab] = useState<EditorTab>("output");
  const isLight = useDocumentTheme() === "light";
  const [history, setHistory] = useState<EditorRun[]>([]);
  const nextRunId = useRef(0);
  const [selectedRunId, setSelectedRunId] = useState<number>();
  const [cleared, setCleared] = useState(false);
  const currentHistory = history.filter((entry) => entry.version === executionVersion);
  const latestRun = currentHistory[0];
  const run = cleared ? undefined : currentHistory.find((entry) => entry.id === selectedRunId) ?? latestRun;
  const [running, setRunning] = useState(false);
  const [lint, setLint] = useState({ source: "", problems: [] as LintMessage[], fullWidthCount: 0 });
  const [reference, setReference] = useState(false);
  const [trace, setTrace] = useState(false);
  const [symbols, setSymbols] = useState<boolean>();
  const [touch, setTouch] = useState(false);
  const [fontIndex, setFontIndex] = useState(1);
  const [wrap, setWrap] = useState(false);
  const [localLayout, setLocalLayout] = useState(defaultLayout ?? (variant === "free" ? "horizontal" : "vertical"));
  const [composing, setComposing] = useState(false);
  const [position, setPosition] = useState({ line: 1, col: 1 });
  const [feedback, setFeedback] = useState<{ text: string; undoDepth?: number; error?: boolean }>();

  const rootRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView>(null);
  const compositionRef = useRef(false);
  const activeRun = useRef<ActiveRun | null>(null);
  const previousCopy = useRef(0);
  const showSymbols = symbols ?? touch;
  const currentLayout = layout ?? localLayout;

  useEffect(() => {
    const pointer = window.matchMedia("(pointer: coarse)");
    const update = () => setTouch(pointer.matches);
    update();
    pointer.addEventListener("change", update);
    return () => pointer.removeEventListener("change", update);
  }, []);

  useEffect(() => () => {
    activeRun.current?.controller.abort();
    activeRun.current = null;
  }, []);

  const handleCodeChange = useCallback((next: string) => {
    setLocalCode(next);
    onChange?.(next);
    const view = viewRef.current;
    if (view) {
      const depth = undoDepth(view.state);
      setFeedback((current) => current?.undoDepth !== undefined &&
        depth < current.undoDepth ? undefined : current);
    }
  }, [onChange]);

  const applyContent = useCallback((next: EditorContent) => {
    setStdin(next.stdin);
    const view = viewRef.current;
    if (view) {
      replaceEditorCode(view, next.code);
    } else if (next.code !== code) {
      handleCodeChange(next.code);
    }
  }, [code, handleCodeChange, setStdin]);

  const handleComposition = useCallback((active: boolean) => {
    compositionRef.current = active;
    setComposing(active);
  }, []);

  const content = useMemo(() => ({ code, stdin }), [code, stdin]);
  const draftBase = persistDraft && storageKey === undefined ? `${language}:${baseHash}` : undefined;
  const draft = useEditorDraft({
    language, storageKey, baseHash, draftBase, rootRef, variant,
    content, composing, compositionRef, applyContent, enabled: persistDraft,
  });
  const lintExtension = useMemo(() => createEditorLinter((source) => {
    const fullWidth = checkFullWidthChars(source, commentOptions);
    const problems = [...fullWidth, ...(linter?.(source) ?? [])];
    setLint({ source, problems, fullWidthCount: fullWidth.length });
    return problems;
  }), [commentOptions, linter]);
  const extensions = useMemo(() => [...languageExtensions, lintExtension], [languageExtensions, lintExtension]);
  const needsInput = useMemo(() => enableStdin && !stdin && detectStdinRequirement(language, code),
    [code, enableStdin, language, stdin]);
  const handlePosition = useCallback((line: number, col: number) => {
    setPosition((previous) => previous.line === line && previous.col === col ? previous : { line, col });
  }, []);

  function finishRun(active: ActiveRun, result: ExecutionResult) {
    if (activeRun.current !== active) return;
    activeRun.current = null;
    setRunning(false);
    const completed: EditorRun = {
      id: ++nextRunId.current,
      timestamp: Date.now(),
      version: executionVersion,
      code: active.code,
      stdin: active.stdin,
      result: {
        ...result,
        status: result.status ?? (result.compilationError ? "compile_error"
          : result.exitCode === 0 ? "success" : "runtime_error"),
        durationMs: result.durationMs ?? performance.now() - active.started,
      },
    };
    setHistory((previous) => [completed, ...previous].slice(0, 5));
    setSelectedRunId(undefined);
    setCleared(false);
  }

  async function runCode() {
    if (activeRun.current || compositionRef.current || executionDisabled) return;
    setTab("output");
    const active = { ...content, controller: new AbortController(), started: performance.now() };
    activeRun.current = active;
    setRunning(true);
    try {
      const signal = active.controller.signal;
      const result = await (onRun
        ? onRun(active.code, active.stdin, signal)
        : executeCode(language, active.code, active.stdin, signal));
      finishRun(active, result);
    } catch (error) {
      finishRun(active, {
        stdout: "", stderr: error instanceof Error ? error.message : String(error),
        exitCode: 1, status: "infrastructure_error",
      });
    }
  }

  function stopRun() {
    const active = activeRun.current;
    if (!active) return;
    active.controller.abort();
    finishRun(active, { stdout: "", stderr: "", exitCode: 1, status: "cancelled" });
    setTab("output");
  }

  function editCode(next: string, message: string) {
    const view = viewRef.current;
    if (!view || composing) return;
    if (replaceEditorCode(view, next)) {
      setFeedback({ text: message, undoDepth: undoDepth(view.state) });
    }
    view.focus();
  }

  function toggleTrace() {
    if (trace) {
      setTrace(false);
      return;
    }
    setTrace(true);
    setReference(false);
    editCode("", "写経を始めました");
  }

  function jumpToLocation(line: number, col: number) {
    const view = viewRef.current;
    if (!view) return;
    const target = view.state.doc.line(Math.max(1, Math.min(line, view.state.doc.lines)));
    const anchor = Math.min(target.from + Math.max(0, col - 1), target.to);
    view.dispatch({ selection: { anchor }, scrollIntoView: true });
    view.focus();
  }

  const insertText = useCallback((symbol: string, cursorOffset = symbol.length) => {
    const view = viewRef.current;
    if (!view || compositionRef.current) return;
    const { from, to } = view.state.selection.main;
    view.dispatch({
      changes: { from, to, insert: symbol },
      selection: { anchor: from + cursorOffset },
      scrollIntoView: true,
    });
    view.focus();
  }, []);
  useImperativeHandle(editorRef, () => ({ insertText }), [insertText]);

  async function copyCode() {
    const copyId = ++previousCopy.current;
    let message;
    try {
      await navigator.clipboard.writeText(code);
      message = { text: "コードをコピーしました" };
    } catch {
      message = { text: "コードをコピーできませんでした", error: true };
    }
    if (copyId === previousCopy.current) setFeedback(message);
  }

  function fork() {
    if (onFork) {
      onFork(code, stdin);
    } else if (freespacePath) {
      const destination = new URL(freespacePath, window.location.href);
      if (destination.origin !== window.location.origin || !saveForkPayload(destination.pathname, content)) {
        setFeedback({ text: "コードをフリースペースに引き継げませんでした", error: true });
        return;
      }
      draft.flush();
      window.location.assign(destination.href);
    }
  }

  const actions: EditorAction[] = [
    { label: "コピー", run: copyCode },
    { label: "検索・置換", run: () => { if (viewRef.current) openSearchPanel(viewRef.current); } },
    { label: FORMAT_LABEL, disabled: composing, run: () => {
      const view = viewRef.current;
      if (view && formatEditor(view, language)) view.focus();
    } },
    { label: "初期コードに戻す", run: () => editCode(defaultCode, "初期コードに戻しました"), disabled: composing },
    { label: "全消去", run: () => editCode("", "コードを消去しました"), disabled: composing },
    { label: "記号バー", run: () => setSymbols(!showSymbols), pressed: showSymbols, keepOpen: true },
    { label: "行の折り返し", run: () => setWrap(!wrap), pressed: wrap, keepOpen: true },
    { label: "文字を小さく", run: () => setFontIndex(fontIndex - 1), disabled: fontIndex === 0 },
    { label: "文字を大きく", run: () => setFontIndex(fontIndex + 1), disabled: fontIndex === FONT_SIZES.length - 1 },
  ];
  if (layout === undefined) {
    actions.push({
      label: "出力を横に表示", pressed: currentLayout === "horizontal", keepOpen: true,
      run: () => setLocalLayout(currentLayout === "horizontal" ? "vertical" : "horizontal"),
    });
  }
  if (variant === "lesson") {
    actions.unshift({ label: "写経モード", run: toggleTrace, pressed: trace, disabled: composing });
    if (onFork || freespacePath) actions.unshift({ label: "フリースペースで試す", run: fork, disabled: composing });
  }

  const draftNotice = draft.notice;
  let notice: EditorNoticeData | undefined;
  if (draftNotice?.kind === "external") {
    notice = { text: "別のタブで下書きが更新されました", tone: "warning", actions: [
      { label: "更新を読み込む", run: draft.useNoticeContent },
      { label: "この編集を保存", run: draft.dismissNotice },
    ] };
  } else if (feedback) {
    const dismiss = () => setFeedback(undefined);
    notice = { text: feedback.text, tone: feedback.error ? "error" : undefined, actions: feedback.undoDepth !== undefined
      ? [{ label: "元に戻す", run: () => {
        const view = viewRef.current;
        if (view) {
          undo(view);
          view.focus();
        }
      } }, { label: "閉じる", run: dismiss }]
      : [{ label: "閉じる", run: dismiss }] };
  } else if (draftNotice) {
    notice = {
      text: draftNotice.kind === "fork" ? "レッスンのコードと標準入力を引き継ぎました"
        : draftNotice.kind === "restored" ? "下書きを復元しました" : "教材が更新されました。以前の下書きが残っています",
      actions: [
        { label: draftNotice.kind === "baseChanged" ? "下書きを復元する" : "復元前に戻す", run: draft.useNoticeContent },
        { label: "閉じる", run: draft.dismissNotice },
      ],
    };
  } else if (lint.fullWidthCount > 0 && lint.source === code && !composing) {
    notice = {
      text: `全角文字が ${lint.fullWidthCount} 件あります`, tone: "warning",
      actions: [{
        label: "半角に直す",
        run: () => editCode(fixFullWidthChars(code, commentOptions), "全角文字を半角に直しました"),
      }],
    };
  } else if (needsInput) {
    notice = {
      text: "このコードは標準入力を読み取ります",
      actions: [{ label: "標準入力を開く", run: () => setTab("stdin") }],
    };
  }

  const showingReference = variant === "lesson" && (reference || trace);
  const stale = Boolean(run && (run.code !== code || run.stdin !== stdin));
  return (
    <div ref={rootRef} data-editor-draft-base={draftBase} style={editorColors(isLight)} className="min-w-0 rounded-xl border border-[color:var(--editor-border)] bg-[var(--editor-panel)] text-[color:var(--editor-text)]">
      {topBanner}
      <EditorToolbar
        languageLabel={languageLabel} subtitle={subtitle}
        accentTextClass={isLight ? "text-[color:var(--editor-text)]" : accentTextClass} accentButtonClass={isLight ? "bg-sky-800 hover:bg-sky-900" : accentButtonClass}
        reference={variant === "lesson" ? {
          label: "お手本", pressed: showingReference,
          run: () => { if (trace) setTrace(false); else setReference(!reference); },
        } : undefined}
        actions={actions} running={running} runDisabled={executionDisabled || composing} runningLabel={runningLabel} onRun={runCode} onStop={stopRun}
      />
      <EditorNotice notice={notice} />
      <EditorPanes horizontal={currentLayout === "horizontal"} storageKey={splitStorageKey} editor={
        <div className="min-w-0">
          <div className={trace ? "grid min-w-0 md:grid-cols-2" : undefined}>
            {showingReference && (
              <section aria-label="お手本コード"
                className={`min-w-0 border-b border-[color:var(--editor-border)] bg-[var(--editor-surface)] ${trace ? "md:border-r md:border-b-0" : ""}`}>
                <h3 className="border-b border-[color:var(--editor-border)] px-3 py-2 text-sm font-medium text-[color:var(--editor-text)]">{trace ? "お手本 · 写経モード" : "お手本コード"}</h3>
                <pre tabIndex={0} aria-label="お手本コード"
                  style={{ "--editor-height": height } as CSSProperties}
                  className={`overflow-auto whitespace-pre-wrap break-words px-3 py-2 font-mono text-sm text-[color:var(--editor-muted)] ${trace ? "max-h-28 md:max-h-[var(--editor-height)]" : "max-h-48"}`}>
                  {defaultCode}
                </pre>
              </section>
            )}
            <EditorCore viewRef={viewRef} code={code} height={height} minHeight={minHeight}
              language={language} isLight={isLight} label={`${languageLabel} ${subtitle}`} extensions={extensions} fontSize={FONT_SIZES[fontIndex]}
              wrap={wrap} onChange={handleCodeChange} onPosition={handlePosition}
              composing={composing} onComposition={handleComposition} onRun={runCode} />
          </div>
          {showSymbols && (
            <div role="group" aria-label="記号入力" className="flex flex-wrap gap-1 border-t border-[color:var(--editor-border)] px-2 py-1">
              {symbolSnippets.map((symbol, index) => (
                <button key={`${symbol}-${index}`} type="button" disabled={composing}
                  className={`${editorButton} min-w-11 border border-[color:var(--editor-border)] font-mono`}
                  onClick={() => insertText(symbol, ["{}", "()", "[]"].includes(symbol) ? 1 : symbol.length)}>{symbol}</button>
              ))}
            </div>
          )}
        </div>
      } output={
        <EditorOutputPanel tab={tab} onTab={setTab} stdin={stdin} onStdin={setStdin}
          enableStdin={enableStdin} needsInput={needsInput} onComposition={handleComposition} run={run} stale={stale} running={running}
          runningLabel={runningLabel} expectedOutput={expectedOutput} problems={lint.problems}
          language={language} onSelectLocation={jumpToLocation} onClearOutput={() => setCleared(true)}
          history={currentHistory} onSelectRun={(id) => { setSelectedRunId(id); setCleared(false); }}
          renderOutput={renderOutput} />
      } />
      <EditorStatusBar {...position} saveStatus={draftStatus ?? draft.saveStatus} durationMs={running || cleared ? undefined : latestRun?.result.durationMs}
        exitCode={running || cleared || latestRun?.result.status === "cancelled" ? undefined : latestRun?.result.exitCode} />
    </div>
  );
}
