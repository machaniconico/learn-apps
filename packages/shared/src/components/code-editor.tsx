"use client";

import {
  useState,
  useCallback,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import CodeMirror, { type ReactCodeMirrorRef } from "@uiw/react-codemirror";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView, keymap, placeholder as cmPlaceholder } from "@codemirror/view";
import { Prec, type Extension } from "@codemirror/state";
import { indentWithTab } from "@codemirror/commands";
import { ProblemsPanel } from "./problems-panel";
import { executeCode, type ExecutionResult } from "../lib/code-runner";
import { createEditorLinter } from "../lib/editor-linter";
import {
  checkFullWidthChars,
  fixFullWidthChars,
  type BracketCheckOptions,
  type LintMessage,
} from "../lib/lint";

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
  onRun?: (code: string, stdin: string) => Promise<ExecutionResult>;
  runningLabel?: string;
  expectedOutput?: string;
  enableStdin?: boolean;
  topBanner?: ReactNode;
  symbolSnippets?: string[];
}

const DEFAULT_SYMBOLS = [
  "{}",
  "()",
  "[]",
  ";",
  ":",
  '"',
  "'",
  "=",
  "==",
  "!=",
  "<",
  ">",
  "&&",
  "||",
  "\\n",
];

const FONT_SIZES = [12, 14, 16, 18] as const;

function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .trim();
}

export function CodeEditor({
  language,
  languageLabel,
  subtitle = "エディタ",
  accentTextClass = "text-cyan-400",
  accentButtonClass = "bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-800",
  defaultCode,
  height = "300px",
  minHeight,
  languageExtensions,
  linter: langLinter,
  commentOptions,
  onRun,
  runningLabel = "実行中...",
  expectedOutput,
  enableStdin = true,
  topBanner,
  symbolSnippets = DEFAULT_SYMBOLS,
}: CodeEditorProps) {
  const [code, setCode] = useState(defaultCode);
  const [stdin, setStdin] = useState("");
  const [showStdin, setShowStdin] = useState(false);
  const [output, setOutput] = useState("");
  const [lastStdout, setLastStdout] = useState<string | null>(null);
  const [lastExitCode, setLastExitCode] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [problems, setProblems] = useState<LintMessage[]>([]);
  const [runtimeErrors, setRuntimeErrors] = useState<string[]>([]);
  const [showReference, setShowReference] = useState(false);
  const [showSymbols, setShowSymbols] = useState(false);
  const [fontSizeIdx, setFontSizeIdx] = useState(1); // 14px
  const [copied, setCopied] = useState(false);
  const [undoSnapshot, setUndoSnapshot] = useState<string | null>(null);

  const cmRef = useRef<ReactCodeMirrorRef>(null);
  const runCodeRef = useRef<() => void>(() => {});

  const fullWidthCount = useMemo(
    () => checkFullWidthChars(code, commentOptions).length,
    [code, commentOptions],
  );

  const combinedLinter = useCallback(
    (source: string): LintMessage[] => {
      const fw = checkFullWidthChars(source, commentOptions);
      const base = langLinter ? langLinter(source) : [];
      return [...fw, ...base];
    },
    [langLinter, commentOptions],
  );

  const lintExtension = useMemo(
    () => createEditorLinter(combinedLinter, setProblems),
    [combinedLinter],
  );

  const placeholderExtension = useMemo(
    () => cmPlaceholder(defaultCode),
    [defaultCode],
  );

  const keymapExtension = useMemo(
    () =>
      Prec.highest(
        keymap.of([
          {
            key: "Mod-Enter",
            run: () => {
              runCodeRef.current();
              return true;
            },
          },
          indentWithTab,
        ]),
      ),
    [],
  );

  const fontSizeTheme = useMemo(
    () =>
      EditorView.theme({
        "&": { fontSize: `${FONT_SIZES[fontSizeIdx]}px` },
      }),
    [fontSizeIdx],
  );

  const extensions = useMemo(
    () => [
      ...languageExtensions,
      keymapExtension,
      lintExtension,
      placeholderExtension,
      fontSizeTheme,
    ],
    [
      languageExtensions,
      keymapExtension,
      lintExtension,
      placeholderExtension,
      fontSizeTheme,
    ],
  );

  const runCode = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    setOutput("");
    setLastStdout(null);
    setLastExitCode(null);
    setRuntimeErrors([]);

    try {
      const result = onRun
        ? await onRun(code, stdin)
        : await executeCode(language, code, stdin);
      const parts: string[] = [];
      if (result.compilationError) {
        parts.push(result.compilationError);
        setRuntimeErrors([result.compilationError]);
      } else {
        if (result.stdout) parts.push(result.stdout);
        if (result.stderr) {
          parts.push(result.stderr);
          setRuntimeErrors([result.stderr]);
        }
      }
      setLastStdout(result.stdout ?? "");
      setLastExitCode(result.exitCode);
      setOutput(parts.join("") || "(出力なし)");
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setOutput(`実行エラー: ${msg}`);
      setLastExitCode(1);
      setRuntimeErrors([msg]);
    } finally {
      setLoading(false);
    }
  }, [loading, onRun, code, stdin, language]);

  runCodeRef.current = runCode;

  const handleReset = useCallback(() => {
    setCode(defaultCode);
    setOutput("");
    setLastStdout(null);
    setLastExitCode(null);
    setRuntimeErrors([]);
    setUndoSnapshot(null);
  }, [defaultCode]);

  const handleClear = useCallback(() => {
    if (code.trim().length > 0) {
      setUndoSnapshot(code);
    }
    setCode("");
  }, [code]);

  const handleTraceMode = useCallback(() => {
    if (code.trim().length > 0) {
      setUndoSnapshot(code);
    }
    setCode("");
    setOutput("");
    setLastStdout(null);
    setLastExitCode(null);
    setRuntimeErrors([]);
    setTimeout(() => {
      cmRef.current?.view?.focus();
    }, 0);
  }, [code]);

  const handleUndoClear = useCallback(() => {
    if (undoSnapshot !== null) {
      setCode(undoSnapshot);
      setUndoSnapshot(null);
    }
  }, [undoSnapshot]);

  const handleFixFullWidth = useCallback(() => {
    const fixed = fixFullWidthChars(code, commentOptions);
    if (fixed !== code) {
      setCode(fixed);
    }
  }, [code, commentOptions]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }, [code]);

  const handleJumpToLocation = useCallback((line: number, col: number) => {
    const view = cmRef.current?.view;
    if (!view) return;
    const safeLine = Math.min(Math.max(1, line), view.state.doc.lines);
    const lineObj = view.state.doc.line(safeLine);
    const anchor = Math.min(lineObj.from + Math.max(0, col - 1), lineObj.to);
    view.dispatch({
      selection: { anchor },
      scrollIntoView: true,
    });
    view.focus();
  }, []);

  const handleInsertSymbol = useCallback((snippet: string) => {
    const view = cmRef.current?.view;
    if (!view) {
      setCode((prev) => prev + snippet);
      return;
    }
    const { from, to } = view.state.selection.main;
    const cursorOffset =
      snippet === "{}" || snippet === "()" || snippet === "[]"
        ? 1
        : snippet.length;
    view.dispatch({
      changes: { from, to, insert: snippet },
      selection: { anchor: from + cursorOffset },
      scrollIntoView: true,
    });
    view.focus();
  }, []);

  const matchResult = useMemo(() => {
    if (!expectedOutput || lastStdout === null || loading) return null;
    const actual = normalizeOutput(lastStdout);
    const expected = normalizeOutput(expectedOutput);
    const passed = lastExitCode === 0 && actual === expected;
    return { passed, expected };
  }, [expectedOutput, lastStdout, lastExitCode, loading]);

  return (
    <div className="rounded-xl border border-gray-700 overflow-hidden bg-gray-900">
      {topBanner}

      {/* Header toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <span className={`${accentTextClass} font-mono text-sm font-semibold`}>
            {languageLabel}
          </span>
          <span className="text-gray-500 text-xs">{subtitle}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {fullWidthCount > 0 && (
            <button
              type="button"
              onClick={handleFixFullWidth}
              className="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 px-2 py-1 rounded transition-colors font-medium"
              title="コード内の全角スペース・全角記号を半角に変換します"
            >
              全角を半角に直す ({fullWidthCount})
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowReference((v) => !v)}
            className={`text-xs px-2 py-1 rounded transition-colors ${
              showReference
                ? "bg-amber-500/20 text-amber-300"
                : "text-gray-400 hover:text-gray-200 hover:bg-gray-700"
            }`}
            title="お手本コードを上に表示して見比べます"
          >
            💡 お手本
          </button>

          <button
            type="button"
            onClick={handleTraceMode}
            className="text-xs text-gray-400 hover:text-gray-200 px-2 py-1 rounded hover:bg-gray-700 transition-colors"
            title="エディタを空にしてお手本を薄く表示し、自分で打ち直す練習ができます"
          >
            ✍️ 写経
          </button>

          <button
            type="button"
            onClick={() => setShowSymbols((v) => !v)}
            className={`text-xs px-2 py-1 rounded transition-colors ${
              showSymbols
                ? "bg-gray-700 text-gray-100"
                : "text-gray-400 hover:text-gray-200 hover:bg-gray-700"
            }`}
            title="よく使う記号のワンタップ入力バーを開閉します"
          >
            記号
          </button>

          {enableStdin && (
            <button
              type="button"
              onClick={() => setShowStdin((v) => !v)}
              className={`text-xs px-2 py-1 rounded transition-colors ${
                showStdin || stdin.length > 0
                  ? "bg-gray-700 text-gray-100"
                  : "text-gray-400 hover:text-gray-200 hover:bg-gray-700"
              }`}
              title="標準入力（stdin）を設定します"
            >
              入力{stdin.length > 0 ? "●" : ""}
            </button>
          )}

          <div className="flex items-center border border-gray-700 rounded overflow-hidden">
            <button
              type="button"
              onClick={() => setFontSizeIdx((i) => Math.max(0, i - 1))}
              disabled={fontSizeIdx === 0}
              className="text-xs text-gray-400 hover:text-gray-200 hover:bg-gray-700 disabled:opacity-40 px-1.5 py-1 transition-colors"
              title="文字を小さく"
            >
              A-
            </button>
            <button
              type="button"
              onClick={() =>
                setFontSizeIdx((i) => Math.min(FONT_SIZES.length - 1, i + 1))
              }
              disabled={fontSizeIdx === FONT_SIZES.length - 1}
              className="text-xs text-gray-400 hover:text-gray-200 hover:bg-gray-700 disabled:opacity-40 px-1.5 py-1 border-l border-gray-700 transition-colors"
              title="文字を大きく"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="text-xs text-gray-400 hover:text-gray-200 px-2 py-1 rounded hover:bg-gray-700 transition-colors"
            title="コードをコピー"
          >
            {copied ? "コピー済" : "コピー"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-gray-400 hover:text-gray-200 px-2 py-1 rounded hover:bg-gray-700 transition-colors"
            title="初期コードに戻す"
          >
            リセット
          </button>

          {undoSnapshot !== null ? (
            <button
              type="button"
              onClick={handleUndoClear}
              className="text-xs bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 px-2 py-1 rounded transition-colors"
              title="消去前のコードに戻します"
            >
              元に戻す
            </button>
          ) : (
            <button
              type="button"
              onClick={handleClear}
              className="text-xs text-gray-400 hover:text-gray-200 px-2 py-1 rounded hover:bg-gray-700 transition-colors"
              title="エディタを空にする"
            >
              全消去
            </button>
          )}

          {output && (
            <button
              type="button"
              onClick={() => {
                setOutput("");
                setLastStdout(null);
                setLastExitCode(null);
                setRuntimeErrors([]);
              }}
              className="text-xs text-gray-400 hover:text-gray-200 px-2 py-1 rounded hover:bg-gray-700 transition-colors"
            >
              クリア
            </button>
          )}

          <button
            type="button"
            onClick={runCode}
            disabled={loading}
            title="実行 (Ctrl+Enter / Cmd+Enter)"
            className={`flex items-center gap-1.5 ${accentButtonClass} disabled:cursor-not-allowed text-white text-sm font-medium px-3 py-1.5 rounded transition-colors`}
          >
            {loading ? (
              <>
                <svg
                  className="w-4 h-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                {runningLabel}
              </>
            ) : (
              <>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <polygon
                    points="5,3 19,12 5,21"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                実行
              </>
            )}
          </button>
        </div>
      </div>

      {/* Reference / Hint collapsible panel */}
      {showReference && (
        <div className="border-b border-gray-700 bg-gray-950/80 px-4 py-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-amber-300">
              💡 お手本コード（見比べながら入力できます）
            </span>
            <button
              type="button"
              onClick={() => setShowReference(false)}
              className="text-xs text-gray-500 hover:text-gray-300"
            >
              閉じる
            </button>
          </div>
          <pre className="text-xs font-mono text-gray-300 max-h-48 overflow-auto whitespace-pre-wrap leading-relaxed">
            {defaultCode}
          </pre>
        </div>
      )}

      {/* Symbol quick-insert bar */}
      {showSymbols && (
        <div className="flex flex-wrap items-center gap-1 px-3 py-1.5 bg-gray-850 bg-gray-900 border-b border-gray-700">
          <span className="text-[11px] text-gray-500 mr-1">記号入力:</span>
          {symbolSnippets.map((sym) => (
            <button
              key={sym}
              type="button"
              onClick={() => handleInsertSymbol(sym)}
              className="font-mono text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 px-2 py-0.5 rounded transition-colors"
            >
              {sym}
            </button>
          ))}
        </div>
      )}

      {/* CodeMirror Editor */}
      <CodeMirror
        ref={cmRef}
        value={code}
        height={height}
        minHeight={minHeight}
        extensions={extensions}
        theme={oneDark}
        basicSetup={{
          lineNumbers: true,
          foldGutter: false,
          autocompletion: true,
          bracketMatching: true,
          closeBrackets: true,
          highlightActiveLine: true,
          indentOnInput: true,
        }}
        onChange={(val) => {
          setCode(val);
          if (undoSnapshot !== null && val.length > 0) {
            setUndoSnapshot(null);
          }
        }}
      />

      {/* Optional stdin panel */}
      {enableStdin && showStdin && (
        <div className="border-t border-gray-700 bg-gray-900/90 px-4 py-2">
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium text-gray-400">
              標準入力（stdin）
            </label>
            {stdin && (
              <button
                type="button"
                onClick={() => setStdin("")}
                className="text-[11px] text-gray-500 hover:text-gray-300"
              >
                入力をクリア
              </button>
            )}
          </div>
          <textarea
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            rows={2}
            placeholder="プログラムが受け取る入力値をここに書きます（複数行可）"
            className="w-full rounded bg-gray-950 border border-gray-700 px-2.5 py-1.5 font-mono text-xs text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-gray-500"
          />
        </div>
      )}

      {/* Problems & Beginner Error Hints */}
      <ProblemsPanel
        problems={problems}
        runtimeErrors={runtimeErrors}
        language={language}
        onSelectLocation={handleJumpToLocation}
      />

      {/* Output */}
      {(output || loading) && (
        <div className="border-t border-gray-700">
          <div className="flex items-center justify-between gap-2 px-4 py-1.5 bg-gray-800/50 border-b border-gray-700">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-400">出力</span>
              {matchResult && (
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    matchResult.passed
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-amber-500/20 text-amber-300"
                  }`}
                >
                  {matchResult.passed
                    ? "✅ 期待通りの出力です！"
                    : "惜しい！期待される出力と異なります"}
                </span>
              )}
            </div>
            <span className="text-[11px] text-gray-500">
              Ctrl+Enter / Cmd+Enter で実行
            </span>
          </div>
          <pre className="px-4 py-3 text-sm font-mono text-gray-200 bg-gray-950 min-h-[60px] max-h-64 overflow-auto whitespace-pre-wrap">
            {loading && !output ? (
              <span className="text-gray-500">{runningLabel}</span>
            ) : (
              output
            )}
          </pre>
          {matchResult && !matchResult.passed && (
            <div className="border-t border-gray-800 bg-gray-900/60 px-4 py-2">
              <span className="text-[11px] font-medium text-gray-400">
                期待される出力:
              </span>
              <pre className="mt-1 text-xs font-mono text-emerald-300/90 whitespace-pre-wrap">
                {matchResult.expected}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
