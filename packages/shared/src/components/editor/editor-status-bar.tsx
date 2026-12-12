export function formatRunDuration(durationMs: number): string {
  return durationMs < 1000 ? `${Math.round(durationMs)} ms` : `${(durationMs / 1000).toFixed(2)} 秒`;
}

export function EditorStatusBar({
  line, col, saveStatus, durationMs, exitCode,
}: {
  line: number;
  col: number;
  saveStatus: string;
  durationMs?: number;
  exitCode?: number;
}) {
  return (
    <footer className="flex min-h-6 flex-wrap items-center gap-x-3 border-t border-[color:var(--editor-border)] bg-[var(--editor-bar)] px-2 py-1 text-xs text-[color:var(--editor-muted)]">
      <span className="font-mono tabular-nums">Ln {line}, Col {col}</span>
      <span>{saveStatus}</span>
      {durationMs !== undefined && <span>実行 {formatRunDuration(durationMs)}</span>}
      {exitCode !== undefined && <span>終了 {exitCode}</span>}
      <span className="ml-auto">Esc → Tab でフォーカス移動</span>
    </footer>
  );
}
