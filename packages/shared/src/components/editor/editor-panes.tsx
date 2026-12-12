import { useEffect, useState, useId, useRef, type CSSProperties, type ReactNode } from "react";

const MIN = 25;
const MAX = 75;
const HANDLE_WIDTH = 12;
const clamp = (value: number) => Math.max(MIN, Math.min(MAX, Math.round(value)));

export function EditorPanes({ horizontal, storageKey, editor, output }: {
  horizontal: boolean;
  storageKey?: string;
  editor: ReactNode;
  output: ReactNode;
}) {
  const [ratio, setRatio] = useState(60);
  const dragOffset = useRef(0);
  const grid = useRef<HTMLDivElement>(null);
  const editorId = useId();
  const resizable = horizontal && Boolean(storageKey);

  useEffect(() => {
    if (!storageKey) return;
    try {
      const saved = Number(window.localStorage.getItem(storageKey) ?? 60);
      if (Number.isFinite(saved)) setRatio(clamp(saved));
    } catch {
      // Resizing still works if local storage is unavailable.
    }
  }, [storageKey]);

  function save(value: number) {
    if (!storageKey) return;
    try {
      window.localStorage.setItem(storageKey, String(value));
    } catch {
      // Keep the current layout for the rest of the session.
    }
  }

  return (
    <div ref={grid}
      style={resizable ? { "--editor-share": `${ratio}fr`, "--output-share": `${100 - ratio}fr` } as CSSProperties : undefined}
      className={resizable
        ? "grid min-w-0 lg:grid-cols-[minmax(0,var(--editor-share))_12px_minmax(0,var(--output-share))]"
        : horizontal ? "grid min-w-0 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : "grid min-w-0"}>
      <div id={editorId} className="min-w-0">{editor}</div>
      <div hidden={!resizable} tabIndex={resizable ? 0 : -1} role="separator"
        aria-label="エディタの幅" aria-orientation="vertical" aria-controls={editorId}
        aria-valuemin={MIN} aria-valuemax={MAX} aria-valuenow={ratio} aria-valuetext={`${ratio}%`}
        className={resizable ? "group hidden touch-none select-none justify-center border-x border-[color:var(--editor-border)] bg-[var(--editor-panel)] hover:bg-[var(--editor-bar)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--editor-focus)] lg:flex lg:cursor-col-resize" : "hidden"}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          const box = event.currentTarget.getBoundingClientRect();
          dragOffset.current = event.clientX - box.left;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          const box = grid.current?.getBoundingClientRect();
          if (box && box.width > HANDLE_WIDTH) {
            setRatio(clamp((event.clientX - box.left - dragOffset.current) / (box.width - HANDLE_WIDTH) * 100));
          }
        }}
        onLostPointerCapture={() => save(ratio)}
        onKeyDown={(event) => {
          const next = event.key === "ArrowLeft" ? ratio - 2
            : event.key === "ArrowRight" ? ratio + 2
            : event.key === "Home" ? MIN : event.key === "End" ? MAX : undefined;
          if (next === undefined) return;
          event.preventDefault();
          setRatio(clamp(next));
          save(clamp(next));
        }}>
        <span className="my-auto h-8 w-0.5 rounded bg-gray-500 group-hover:bg-gray-300" aria-hidden="true" />
      </div>
      {output}
    </div>
  );
}
