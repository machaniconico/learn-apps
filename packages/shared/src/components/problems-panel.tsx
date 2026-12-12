"use client";

import { extractErrorLocation } from "../lib/error-location";
import { editorColors } from "../lib/editor-theme";
import { useDocumentTheme } from "../lib/use-document-theme";
import { explainError } from "../lib/error-helper";

interface LintMessage {
  line: number;
  col: number;
  message: string;
  type: "error" | "warning";
}

interface ProblemsPanelProps {
  problems: LintMessage[];
  runtimeErrors?: string[];
  language?: string;
  onSelectLocation?: (line: number, col: number) => void;
}

export function ProblemsPanel({
  problems,
  runtimeErrors = [],
  language,
  onSelectLocation,
}: ProblemsPanelProps) {
  const isLight = useDocumentTheme() === "light";
  const total = problems.length + runtimeErrors.length;
  if (total === 0) return null;

  const hints = Array.from(
    new Set(runtimeErrors.flatMap((err) => explainError(err, language))),
  ).slice(0, 2);

  const runtime = runtimeErrors.map((text) => ({ text, location: extractErrorLocation(text, language) }));
  const row = "flex w-full items-start gap-2 rounded px-2 py-1 text-left";
  const clickableRow = `${row} min-h-11 cursor-pointer hover:bg-[var(--editor-hover)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--editor-focus)]`;

  return (
    <div style={editorColors(isLight)} className="border-t border-[color:var(--editor-border)] bg-[var(--editor-surface)]">
      <div className="flex items-center justify-between gap-2 border-b border-[color:var(--editor-border)] px-4 py-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[color:var(--editor-muted)]">
            Problems
          </span>
          <span className="text-[11px] rounded-full bg-[var(--editor-removed)] text-[color:var(--editor-error)] px-1.5 py-0.5 font-mono">
            {total}
          </span>
        </div>
        {onSelectLocation && (problems.length > 0 || runtime.some(({ location }) => location)) && (
          <span className="text-[11px] text-[color:var(--editor-muted)]">
            クリックで該当行へ移動
          </span>
        )}
      </div>
      <div className="max-h-[180px] overflow-auto px-2 py-1.5 font-mono text-xs">
        {problems.map((p, i) => {
          const clickable = Boolean(onSelectLocation);
          return (
            <button
              key={`lint-${i}`}
              type="button"
              disabled={!clickable}
              onClick={() => onSelectLocation?.(p.line, p.col)}
              className={clickable ? clickableRow : row}
            >
              <span
                className={`shrink-0 mt-0.5 ${p.type === "error" ? "text-[color:var(--editor-error)]" : "text-[color:var(--editor-warning)]"}`}
              >
                {p.type === "error" ? "\u25cf" : "\u25b2"}
              </span>
              <span className="text-[color:var(--editor-text)] flex-1">{p.message}</span>
              <span className="text-[color:var(--editor-muted)] shrink-0">
                [Ln {p.line}, Col {p.col}]
              </span>
            </button>
          );
        })}
        {runtime.map(({ text, location }, index) => {
          const content = (
            <>
              <span aria-hidden="true" className="mt-0.5 shrink-0 text-[color:var(--editor-error)]">●</span>
              <span className="min-w-0 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere] text-[color:var(--editor-text)]">{text}</span>
              <span className="shrink-0 text-[color:var(--editor-muted)]">{location ? `[Ln ${location.line}]` : "[Runtime]"}</span>
            </>
          );
          return location && onSelectLocation ? (
            <button key={index} type="button" className={clickableRow}
              onClick={() => onSelectLocation(location.line, location.col)}>
              {content}
            </button>
          ) : <div key={index} className={row}>{content}</div>;
        })}
      </div>
      {hints.length > 0 && (
        <div className="border-t border-[color:var(--editor-border)] bg-[var(--editor-bar)] px-4 py-2 space-y-1">
          {hints.map((hint, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 text-xs text-[color:var(--editor-warning)] leading-relaxed"
            >
              <span className="shrink-0">💡</span>
              <span>{hint}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
