import { useId, useMemo, useState, type KeyboardEvent, type ReactNode } from "react";
import { ProblemsPanel } from "../problems-panel";
import type { ExecutionResult, ExecutionStatus } from "../../lib/code-runner";
import type { EditorContent } from "../../lib/editor-storage";
import type { LintMessage } from "../../lib/lint";
import { diffOutput, matchesExpectedOutput, type OutputDiffRow } from "../../lib/output-diff";
import { formatRunDuration } from "./editor-status-bar";
import { editorButton } from "./editor-toolbar";

export type EditorTab = "output" | "problems" | "stdin";

export interface EditorRun extends EditorContent {
  id: number;
  timestamp: number;
  version?: number;
  result: ExecutionResult & { status: ExecutionStatus; durationMs: number };
}

const RUN_TIME = new Intl.DateTimeFormat("ja-JP", { timeStyle: "medium" });

const STATUS_LABELS: Record<ExecutionStatus, string> = {
  success: "正常終了",
  compile_error: "コンパイルエラー",
  runtime_error: "実行時エラー",
  timeout: "タイムアウト",
  infrastructure_error: "実行サービスのエラー",
  cancelled: "待機を中断しました",
};

interface EditorOutputProps {
  tab: EditorTab;
  onTab: (tab: EditorTab) => void;
  stdin: string;
  onStdin: (value: string) => void;
  onComposition: (composing: boolean) => void;
  enableStdin: boolean;
  needsInput: boolean;
  run?: EditorRun;
  history: readonly EditorRun[];
  onSelectRun: (id: number) => void;
  stale: boolean;
  running: boolean;
  runningLabel: string;
  expectedOutput?: string;
  problems: LintMessage[];
  language: string;
  onSelectLocation: (line: number, col: number) => void;
  onClearOutput: () => void;
  renderOutput?: (result: ExecutionResult) => ReactNode;
}

export function EditorOutputPanel({
  tab, onTab, stdin, onStdin, onComposition, enableStdin, needsInput, run, stale, running,
  runningLabel, expectedOutput, problems, language, onSelectLocation, onClearOutput, renderOutput,
  history, onSelectRun,
}: EditorOutputProps) {
  const id = useId();
  const result = run?.result;
  const status = result?.status;
  const [compareRuns, setCompareRuns] = useState(false);
  const previousRun = run ? history[history.indexOf(run) + 1] : undefined;
  const runtimeErrors = !running && !stale && result && status !== "cancelled"
    ? [result.compilationError, result.stderr].filter((message): message is string => Boolean(message))
    : [];
  const canCompare = result && !running && !stale &&
    (status === "success" || status === "runtime_error") && expectedOutput !== undefined;
  const passed = canCompare && status === "success" && result.exitCode === 0 &&
    matchesExpectedOutput(expectedOutput, result.stdout);
  const stdout = result?.stdout;
  const diff = useMemo(
    () => canCompare && !passed ? diffOutput(expectedOutput, stdout ?? "") : [],
    [canCompare, expectedOutput, passed, stdout],
  );
  const customOutput = result && !running ? renderOutput?.(result) : undefined;
  const problemCount = problems.length + runtimeErrors.length;
  const tabs: { key: EditorTab; label: string }[] = [
    { key: "output", label: "出力" },
    { key: "problems", label: `問題${problemCount ? ` ${problemCount}` : ""}` },
  ];
  if (enableStdin) {
    tabs.push({
      key: "stdin",
      label: needsInput ? "標準入力（要入力）" : stdin ? "標準入力（入力済み）" : "標準入力",
    });
  }
  const selected = tabs.some(({ key }) => key === tab) ? tab : "output";

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowRight" ? (index + 1) % tabs.length
      : event.key === "ArrowLeft" ? (index + tabs.length - 1) % tabs.length
      : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : undefined;
    if (next === undefined) return;
    event.preventDefault();
    const key = tabs[next].key;
    onTab(key);
    document.getElementById(`${id}-tab-${key}`)?.focus();
  }

  return (
    <div className="min-w-0 border-t border-[color:var(--editor-border)] bg-[var(--editor-panel)] lg:border-l">
      <div role="tablist" aria-label="エディタの下部パネル" className="flex flex-wrap gap-x-1 border-b border-[color:var(--editor-border)] px-2">
        {tabs.map(({ key, label }, index) => (
          <button type="button" role="tab" key={key} id={`${id}-tab-${key}`}
            aria-selected={selected === key} aria-controls={`${id}-panel-${key}`}
            tabIndex={selected === key ? 0 : -1}
            className={`${editorButton} rounded-none border-b-2 ${selected === key ? "border-[color:var(--editor-focus)] font-semibold" : "border-transparent"} ${key === "stdin" && needsInput ? "text-[color:var(--editor-warning)]" : ""}`}
            onClick={() => onTab(key)} onKeyDown={(event) => moveTab(event, index)}>
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel-output`} aria-labelledby={`${id}-tab-output`}
        tabIndex={selected === "output" ? 0 : -1} hidden={selected !== "output"}>
        {history.length >= 2 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[color:var(--editor-border)] px-3 py-1 text-sm text-[color:var(--editor-text)]">
            <label className="inline-flex min-h-11 min-w-0 items-center gap-2">
              実行履歴
              <select value={run?.id ?? ""} disabled={running}
                className="min-h-11 min-w-0 max-w-full rounded-md border border-[color:var(--editor-border)] bg-[var(--editor-surface)] px-2 text-xs"
                onChange={(event) => onSelectRun(Number(event.target.value))}>
                {!run && <option value="" disabled>選択してください</option>}
                {history.map((entry, index) => (
                  <option key={entry.id} value={entry.id}>
                    {index === 0 ? "最新" : `${index} 回前`} · {RUN_TIME.format(entry.timestamp)}
                  </option>
                ))}
              </select>
            </label>
            <label className="inline-flex min-h-11 items-center gap-2">
              <input type="checkbox" checked={compareRuns && Boolean(previousRun)} disabled={!previousRun || running}
                onChange={(event) => setCompareRuns(event.target.checked)} />
              前回と比較
            </label>
          </div>
        )}
        <div aria-live="polite" aria-busy={running} className="min-h-16 bg-[var(--editor-surface)]">
          {running ? <p role="status" className="px-3 py-3 text-sm text-[color:var(--editor-muted)]">{runningLabel}</p>
            : result ? (
              <>
                <div className="flex flex-wrap items-center gap-x-3 border-b border-[color:var(--editor-border)] px-3 py-1 text-xs text-[color:var(--editor-muted)]">
                  <span className={status === "success" ? "text-[color:var(--editor-success)]" : status === "cancelled" ? "text-[color:var(--editor-muted)]" : "text-[color:var(--editor-error)]"}>
                    {STATUS_LABELS[result.status]}
                  </span>
                  {status !== "cancelled" && <span>終了コード {result.exitCode}</span>}
                  {result.durationMs !== undefined && <span>{formatRunDuration(result.durationMs)}</span>}
                  <button type="button" className={`${editorButton} ml-auto text-xs`} onClick={onClearOutput}>出力をクリア</button>
                </div>
                {stale && <p className="px-3 py-2 text-sm text-[color:var(--editor-warning)]">前回の実行結果（コードまたは標準入力が変更されました。再実行を推奨します）</p>}
                {compareRuns && previousRun ? <RunComparison before={previousRun.result} after={result} /> : (
                  <>
                    {customOutput ?? (result.stdout && <OutputStream label="標準出力（stdout）" text={result.stdout} color="text-[color:var(--editor-text)]" />)}
                    {result.stderr && <OutputStream label="標準エラー（stderr）" text={result.stderr} color="text-[color:var(--editor-error)]" />}
                    {result.compilationError && <OutputStream label="コンパイルエラー" text={result.compilationError} color="text-[color:var(--editor-error)]" />}
                    {!customOutput && !result.stdout && !result.stderr && !result.compilationError && status !== "cancelled" &&
                      <p className="px-3 py-3 text-sm text-[color:var(--editor-muted)]">出力なし</p>}
                  </>
                )}
                {canCompare && (
                  <div className="border-t border-[color:var(--editor-border)] px-3 py-2">
                    <p className={`text-sm ${passed ? "text-[color:var(--editor-success)]" : "text-[color:var(--editor-warning)]"}`}>
                      {passed ? "期待通りの出力です" : diff.length ? "期待される出力と異なります" : "出力は一致していますが、実行は失敗しました"}
                    </p>
                    {diff.length > 0 && (
                      <>
                        <p className="mt-1 text-xs text-[color:var(--editor-muted)]">− 期待 / ＋ 実際。↵ 改行、· 末尾空白、□ 全角空白、⇥ タブ</p>
                        <DiffRows rows={diff} label="期待される出力との差分" beforeLabel="期待" afterLabel="実際" />
                      </>
                    )}
                  </div>
                )}
              </>
            ) : <p className="px-3 py-3 text-sm text-[color:var(--editor-muted)]">コードを実行すると結果が表示されます。</p>}
        </div>
      </div>
      <div role="tabpanel" id={`${id}-panel-problems`} aria-labelledby={`${id}-tab-problems`}
        tabIndex={selected === "problems" ? 0 : -1} hidden={selected !== "problems"}>
        {problemCount > 0
          ? <ProblemsPanel problems={problems} runtimeErrors={runtimeErrors} language={language} onSelectLocation={onSelectLocation} />
          : <p className="px-3 py-3 text-sm text-[color:var(--editor-muted)]">問題は見つかりませんでした。</p>}
      </div>
      {enableStdin && (
        <div role="tabpanel" id={`${id}-panel-stdin`} aria-labelledby={`${id}-tab-stdin`}
          hidden={selected !== "stdin"} className="p-3">
          <div className="flex flex-wrap items-center justify-between">
            <label htmlFor={`${id}-stdin`} className="text-sm text-[color:var(--editor-text)]">標準入力（stdin）</label>
            {stdin && <button type="button" className={editorButton} onClick={() => onStdin("")}>入力をクリア</button>}
          </div>
          {needsInput && <p id={`${id}-stdin-hint`} className="mt-1 text-sm text-[color:var(--editor-warning)]">実行前にここへ入力値を書いてください。</p>}
          <textarea id={`${id}-stdin`} value={stdin} onChange={(event) => onStdin(event.target.value)} rows={3}
            onCompositionStart={() => onComposition(true)} onCompositionEnd={() => onComposition(false)}
            aria-describedby={needsInput ? `${id}-stdin-hint` : undefined}
            className="mt-2 w-full rounded-md border border-[color:var(--editor-border)] bg-[var(--editor-surface)] px-2.5 py-2 font-mono text-sm text-[color:var(--editor-text)] focus-visible:outline-2 focus-visible:outline-[color:var(--editor-focus)]" />
        </div>
      )}
    </div>
  );
}

function OutputStream({ label, text, color }: { label: string; text: string; color: string }) {
  return (
    <div className="px-3 py-2">
      <p className={`mb-1 text-xs font-medium ${color}`}>{label}</p>
      <pre tabIndex={0} aria-label={label} className={`max-h-64 overflow-auto whitespace-pre-wrap break-words font-mono text-sm ${color}`}>{text}</pre>
    </div>
  );
}

function RunComparison({ before, after }: { before: ExecutionResult; after: ExecutionResult }) {
  const streams = useMemo(() => [
    { label: "標準出力", rows: diffOutput(before.stdout, after.stdout) },
    { label: "標準エラー", rows: diffOutput(before.stderr, after.stderr) },
    { label: "コンパイルエラー", rows: diffOutput(before.compilationError ?? "", after.compilationError ?? "") },
  ].filter(({ rows }) => rows.length > 0), [before, after]);

  return (
    <div className="space-y-2 px-3 py-2 text-sm text-[color:var(--editor-text)]">
      {streams.length > 0 ? (
        <>
          <p className="text-xs text-[color:var(--editor-muted)]">− 前回 / ＋ 選択した実行。↵ 改行、· 末尾空白、□ 全角空白、⇥ タブ</p>
          {streams.map(({ label, rows }) => (
            <div key={label}>
              <p className="font-medium">{label}{rows.every(({ kind }) => kind === "same") ? "（変更なし）" : ""}</p>
              <DiffRows rows={rows} label={`${label}の差分`} beforeLabel="前回" afterLabel="選択した実行" />
            </div>
          ))}
        </>
      ) : <p>どちらの実行にも出力がありません。</p>}
    </div>
  );
}

function DiffRows({ rows, label, beforeLabel, afterLabel }: {
  rows: OutputDiffRow[];
  label: string;
  beforeLabel: string;
  afterLabel: string;
}) {
  return (
    <div role="region" aria-label={label} tabIndex={0}
      className="mt-2 max-h-64 overflow-auto rounded-md border border-[color:var(--editor-border)] font-mono text-xs">
      {rows.map((row, index) => (
        <div key={index} className={`flex min-w-max whitespace-pre px-2 py-0.5 ${row.kind === "expected" ? "bg-[var(--editor-removed)] text-[color:var(--editor-error)]"
          : row.kind === "actual" ? "bg-[var(--editor-added)] text-[color:var(--editor-success)]" : "text-[color:var(--editor-muted)]"}`}>
          <span className="mr-2 inline-block w-3 select-none" aria-label={row.kind === "expected" ? beforeLabel : row.kind === "actual" ? afterLabel : "一致"}>
            {row.kind === "expected" ? "−" : row.kind === "actual" ? "+" : " "}
          </span>
          <span>{row.visible}</span>
        </div>
      ))}
    </div>
  );
}
