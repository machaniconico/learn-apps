import { useEffect, useId, useRef, useState } from "react";

const buttonBase = "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md px-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--editor-focus,#67e8f9)] disabled:cursor-default disabled:opacity-50";
export const editorButton = `${buttonBase} text-[color:var(--editor-text,#e5e7eb)] hover:bg-[var(--editor-hover,#374151)]`;
const selectedButton = "aria-pressed:bg-[var(--editor-hover)] aria-pressed:text-[color:var(--editor-text)]";

export interface EditorAction {
  label: string;
  run: () => void;
  pressed?: boolean;
  disabled?: boolean;
  keepOpen?: boolean;
}

interface EditorToolbarProps {
  languageLabel: string;
  subtitle: string;
  accentTextClass: string;
  accentButtonClass: string;
  reference?: EditorAction;
  actions: EditorAction[];
  running: boolean;
  runDisabled?: boolean;
  runningLabel: string;
  onRun: () => void;
  onStop: () => void;
}

export function EditorToolbar({
  languageLabel, subtitle, accentTextClass, accentButtonClass,
  reference, actions, running, runDisabled, runningLabel, onRun, onStop,
}: EditorToolbarProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }
    window.addEventListener("pointerdown", closeOutside);
    return () => window.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <div className="relative flex min-w-0 items-center gap-1 border-b border-[color:var(--editor-border)] bg-[var(--editor-bar)] px-2 py-1 sm:gap-2 sm:px-3">
      <span className={`mr-auto min-w-0 truncate font-mono text-sm font-semibold ${accentTextClass}`} title={`${languageLabel} ${subtitle}`}>
        {languageLabel}
        {subtitle && <span className="ml-2 hidden font-sans text-xs font-normal text-[color:var(--editor-muted)] sm:inline">{subtitle}</span>}
      </span>
      {reference && (
        <button type="button" aria-pressed={reference.pressed} className={`${editorButton} ${selectedButton} shrink-0`} onClick={reference.run}>
          {reference.label}
        </button>
      )}
      <div
        className="shrink-0"
        ref={root}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.preventDefault();
            setOpen(false);
            trigger.current?.focus();
          }
          if (!open || !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
          const buttons = Array.from(panel.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? []);
          if (!buttons.length) return;
          event.preventDefault();
          const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
          const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1
            : event.key === "ArrowDown" ? (current + 1) % buttons.length
            : current <= 0 ? buttons.length - 1 : current - 1;
          buttons[next].focus();
        }}
      >
        <button
          type="button"
          ref={trigger}
          className={`${editorButton} min-w-11 text-lg`}
          aria-label="その他の操作"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          onClick={() => setOpen(!open)}
        >
          ⋯
        </button>
        {open && (
          <div ref={panel} id={menuId} role="group" aria-label="その他の操作"
            className="absolute right-2 top-full z-20 grid max-h-[min(65vh,28rem)] w-52 overflow-auto rounded-md border border-[color:var(--editor-border)] bg-[var(--editor-bar)] p-1 shadow-lg sm:right-3">
            {actions.map((action) => (
              <button type="button" key={action.label} disabled={action.disabled} aria-pressed={action.pressed}
                className={`${editorButton} ${selectedButton} justify-start text-left`}
                onClick={() => {
                  if (!action.keepOpen) {
                    setOpen(false);
                    trigger.current?.focus();
                  }
                  action.run();
                }}>
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={running ? onStop : onRun}
        disabled={!running && runDisabled}
        aria-label={running ? "停止（待機中断）" : "実行"}
        title={running ? runningLabel : "Ctrl+Enter / Cmd+Enter"}
        className={`${buttonBase} ${running ? "bg-slate-700 hover:bg-slate-600" : accentButtonClass} shrink-0 gap-1 whitespace-nowrap px-3 text-[#fff]`}
      >
        {running ? "停止" : "実行"}
      </button>
    </div>
  );
}
