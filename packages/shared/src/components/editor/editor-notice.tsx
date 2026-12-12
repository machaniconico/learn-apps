import { editorButton, type EditorAction } from "./editor-toolbar";

export interface EditorNoticeData {
  text: string;
  tone?: "warning" | "error";
  actions?: EditorAction[];
}

export function EditorNotice({ notice }: { notice?: EditorNoticeData }) {
  return (
    <div className={notice ? "flex flex-wrap items-center gap-x-3 border-b border-[color:var(--editor-border)] bg-[var(--editor-surface)] px-3 py-1" : undefined}>
      <p role="status" className={notice ? `py-1 text-sm ${notice.tone === "error" ? "text-[color:var(--editor-error)]" : notice.tone === "warning" ? "text-[color:var(--editor-warning)]" : "text-[color:var(--editor-text)]"}` : undefined}>
        {notice?.text}
      </p>
      {notice?.actions?.map(({ label, run }) => (
        <button key={label} type="button" className={`${editorButton} border border-[color:var(--editor-border)]`} onClick={run}>
          {label}
        </button>
      ))}
    </div>
  );
}
