import { history, undo } from "@codemirror/commands";
import { javascript } from "@codemirror/lang-javascript";
import { EditorSelection, EditorState, type Transaction, type TransactionSpec } from "@codemirror/state";
import type { EditorView } from "@codemirror/view";
import { describe, expect, it } from "vitest";
import { formatEditor, formatIndentation } from "../editor-format";

function formatted(state: EditorState, language: string) {
  return formatIndentation(state, language).apply(state.doc).toString();
}

describe("editor indentation formatting", () => {
  it("keeps Python block levels and tabs inside expressions while trimming line ends", () => {
    const state = EditorState.create({ doc: 'if True: \t\n\tif True:  \n\t\tprint("a\tb")\t \n  \t\nprint(0)  ' });
    expect(formatted(state, "python")).toBe('if True:\n    if True:\n        print("a\tb")\n\nprint(0)');
  });

  it("uses parser indentation while removing spaces and tabs at line ends", () => {
    const state = EditorState.create({
      doc: "if (true) { \nconsole.log(1);\t \n  \t\n }  ",
      extensions: javascript(),
    });
    expect(formatted(state, "js")).toBe("if (true) {\n  console.log(1);\n\n}");
  });

  it("formats just the selected lines, excluding a line at the selection end", () => {
    const doc = "if (true) {  \nconsole.log(1);  \nconsole.log(2);  \n}";
    const state = EditorState.create({
      doc,
      extensions: javascript(),
      selection: { anchor: doc.indexOf("console.log(2)"), head: doc.indexOf("console.log(1)") + 3 },
    });
    expect(formatted(state, "js")).toBe("if (true) {  \n  console.log(1);\nconsole.log(2);  \n}");
  });

  it("formats multiple selections without touching the lines in between", () => {
    const state = EditorState.create({
      doc: "a  \nb  \nc  ",
      extensions: EditorState.allowMultipleSelections.of(true),
      selection: EditorSelection.create([EditorSelection.range(0, 1), EditorSelection.range(8, 9)]),
    });
    expect(formatted(state, "python")).toBe("a\nb  \nc");
  });

  it("undoes the entire format without undoing preceding input", () => {
    const original = "if (true) {\nconsole.log(1);  \n}";
    const view = {
      state: EditorState.create({ doc: original, extensions: [javascript(), history()] }),
      compositionStarted: false,
      dispatch(transaction: Transaction | TransactionSpec) {
        view.state = "state" in transaction ? transaction.state : view.state.update(transaction).state;
      },
    };
    view.dispatch(view.state.update({ changes: { from: original.length, insert: "  " }, userEvent: "input.type" }));
    formatEditor(view as unknown as EditorView, "js");
    expect(view.state.doc.toString()).toBe("if (true) {\n  console.log(1);\n}");
    expect(undo(view)).toBe(true);
    expect(view.state.doc.toString()).toBe(original + "  ");
  });
});
