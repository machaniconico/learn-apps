import { isolateHistory } from "@codemirror/commands";
import { indentRange } from "@codemirror/language";
import { ChangeSet, type ChangeSpec, type EditorState } from "@codemirror/state";
import type { EditorView } from "@codemirror/view";

export const FORMAT_LABEL = "インデント整形 (Shift+Alt+F)";

export function formatIndentation(state: EditorState, language?: string): ChangeSet {
  // A selection ending at column 1 does not include that last line.
  const selected = state.selection.ranges.filter((range) => !range.empty);
  const lines = selected.length ? selected.map(({ from, to }) => ({
    from: state.doc.lineAt(from).from,
    to: state.doc.lineAt(to - 1).to,
  })) : [{ from: 0, to: state.doc.length }];
  const ranges: typeof lines = [];
  for (const range of lines) {
    const last = ranges.at(-1);
    if (last && range.from <= last.to + 1) last.to = Math.max(last.to, range.to);
    else ranges.push(range);
  }

  const python = /^(python|py)$/i.test(language ?? "");
  const preserveIndent = python || /^(yaml|yml|makefile)$/i.test(language ?? "");
  const cleanup: ChangeSpec[] = [];
  const indentChanges: ChangeSpec[] = [];
  for (const { from, to } of ranges) {
    if (!preserveIndent) {
      indentRange(state, from, to).iterChanges((start, end, _from, _to, insert) => {
        indentChanges.push({ from: start, to: end, insert });
      });
    }
    for (let pos = from; pos <= to;) {
      const line = state.doc.lineAt(pos);
      const trailing = /[ \t]*$/.exec(line.text)![0].length;
      if (python && trailing !== line.length) {
        const leading = /^[ \t]*/.exec(line.text)![0];
        if (leading.includes("\t")) {
          cleanup.push({ from: line.from, to: line.from + leading.length, insert: leading.replaceAll("\t", "    ") });
        }
      }
      if (trailing) cleanup.push({ from: line.to - trailing, to: line.to });
      pos = line.to + 1;
    }
  }

  const trim = state.changes(cleanup);
  const indent = state.changes(indentChanges);
  // The two operations may overlap on whitespace-only lines.
  return indent.compose(trim.map(indent));
}

export function formatEditor(view: EditorView, language?: string): boolean {
  if (view.compositionStarted || view.state.readOnly) return false;
  const changes = formatIndentation(view.state, language);
  if (!changes.empty) {
    view.dispatch({ changes, annotations: isolateHistory.of("full"), userEvent: "input.format" });
  }
  return true;
}
