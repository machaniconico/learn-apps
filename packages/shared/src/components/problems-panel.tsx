"use client";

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
  const total = problems.length + runtimeErrors.length;
  if (total === 0) return null;

  const hints = Array.from(
    new Set(runtimeErrors.flatMap((err) => explainError(err, language))),
  ).slice(0, 2);

  return (
    <div className="border-t border-gray-700 bg-[#0d1117]">
      <div className="flex items-center justify-between gap-2 border-b border-gray-800 px-4 py-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Problems
          </span>
          <span className="text-[11px] rounded-full bg-red-500/20 text-red-400 px-1.5 py-0.5 font-mono">
            {total}
          </span>
        </div>
        {onSelectLocation && problems.length > 0 && (
          <span className="text-[11px] text-slate-500">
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
              className={`w-full text-left flex items-start gap-2 py-1 px-2 rounded ${
                clickable
                  ? "hover:bg-slate-800/80 cursor-pointer"
                  : "cursor-default"
              }`}
            >
              <span
                className={`shrink-0 mt-0.5 ${p.type === "error" ? "text-red-400" : "text-amber-400"}`}
              >
                {p.type === "error" ? "\u25cf" : "\u25b2"}
              </span>
              <span className="text-slate-300 flex-1">{p.message}</span>
              <span className="text-slate-500 shrink-0">
                [Ln {p.line}, Col {p.col}]
              </span>
            </button>
          );
        })}
        {runtimeErrors.map((err, i) => (
          <div
            key={`rt-${i}`}
            className="flex items-start gap-2 py-1 px-2 rounded hover:bg-slate-800/50"
          >
            <span className="shrink-0 mt-0.5 text-red-400">{"\u25cf"}</span>
            <span className="text-slate-300 flex-1 whitespace-pre-wrap break-words">
              {err}
            </span>
            <span className="text-slate-500 shrink-0">[Runtime]</span>
          </div>
        ))}
      </div>
      {hints.length > 0 && (
        <div className="border-t border-amber-500/20 bg-amber-500/10 px-4 py-2 space-y-1">
          {hints.map((hint, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 text-xs text-amber-200 leading-relaxed"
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
