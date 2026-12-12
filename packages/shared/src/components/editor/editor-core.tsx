import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { basicSetup } from "@uiw/react-codemirror";
import { indentWithTab, isolateHistory } from "@codemirror/commands";
import { Annotation, Compartment, EditorState, Prec, Transaction, type Extension } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { formatEditor } from "../../lib/editor-format";
import { editorThemeExtension } from "../../lib/editor-theme";
import { JAPANESE_PHRASES } from "../../lib/editor-phrases";

const BASIC_SETUP = basicSetup({ foldGutter: false });
const fromReact = Annotation.define<boolean>();
const fontTheme = (fontSize: number) => EditorView.theme({ "&": { fontSize: `${fontSize}px` } });
const wrapping = (wrap: boolean) => wrap ? EditorView.lineWrapping : [];

export function replaceEditorCode(view: EditorView, code: string): boolean {
  const insert = view.state.toText(code);
  if (view.state.doc.eq(insert)) return false;
  view.dispatch({
    changes: { from: 0, to: view.state.doc.length, insert },
    annotations: isolateHistory.of("full"),
  });
  return true;
}

interface EditorCoreProps {
  viewRef: RefObject<EditorView | null>;
  code: string;
  height: string;
  minHeight?: string;
  label: string;
  language: string;
  isLight: boolean;
  extensions: Extension[];
  fontSize: number;
  wrap: boolean;
  onChange: (code: string) => void;
  onPosition: (line: number, col: number) => void;
  composing: boolean;
  onComposition: (composing: boolean) => void;
  onRun: () => void;
}

export function EditorCore(props: EditorCoreProps) {
  const { viewRef, code, height, minHeight, label, extensions, fontSize, wrap, isLight } = props;
  const host = useRef<HTMLDivElement>(null);
  const latest = useRef(props);
  const [compartments] = useState(() => ({
    font: new Compartment(), wrap: new Compartment(), extensions: new Compartment(), theme: new Compartment(),
  }));

  useLayoutEffect(() => {
    latest.current = props;
  });

  useLayoutEffect(() => {
    if (!host.current) return;
    const initial = latest.current;
    let compositionFrame = 0;
    const view = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: initial.code,
        extensions: [
          BASIC_SETUP,
          compartments.theme.of(editorThemeExtension(initial.isLight)),
          JAPANESE_PHRASES,
          EditorView.contentAttributes.of({ "aria-label": initial.label }),
          compartments.extensions.of(initial.extensions),
          compartments.font.of(fontTheme(initial.fontSize)),
          compartments.wrap.of(wrapping(initial.wrap)),
          EditorView.theme({
            "&": { height: "100%", minHeight: "inherit" },
            ".cm-scroller": { overflow: "auto" },
            ".cm-search button, .cm-search label, .cm-search input[type=text]": {
              minHeight: "2rem",
            },
            "@media (pointer: coarse)": {
              ".cm-search button, .cm-search label, .cm-search input[type=text]": {
                minHeight: "44px",
              },
            },
          }),
          Prec.highest(keymap.of([
            { key: "Mod-Enter", run: () => { latest.current.onRun(); return true; } },
            { key: "Shift-Alt-f", run: (view) => formatEditor(view, latest.current.language) },
            indentWithTab,
          ])),
          EditorView.domEventHandlers({
            compositionstart: () => {
              cancelAnimationFrame(compositionFrame);
              latest.current.onComposition(true);
            },
            compositionend: () => {
              // The final composition input can arrive after compositionend.
              compositionFrame = requestAnimationFrame(() => {
                latest.current.onComposition(false);
              });
            },
          }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged && update.transactions.some((tr) => !tr.annotation(fromReact))) {
              latest.current.onChange(update.state.sliceDoc());
            }
            if (update.docChanged || update.selectionSet) {
              const head = update.state.selection.main.head;
              const line = update.state.doc.lineAt(head);
              latest.current.onPosition(line.number, head - line.from + 1);
            }
          }),
        ],
      }),
    });
    viewRef.current = view;
    return () => {
      cancelAnimationFrame(compositionFrame);
      viewRef.current = null;
      view.destroy();
    };
  }, [compartments, viewRef]);

  useLayoutEffect(() => {
    const view = viewRef.current;
    if (!view || props.composing || view.compositionStarted) return;
    const insert = view.state.toText(code);
    if (view.state.doc.eq(insert)) return;
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert },
      annotations: [fromReact.of(true), Transaction.addToHistory.of(false)],
    });
  });

  useLayoutEffect(() => {
    viewRef.current?.dispatch({ effects: compartments.extensions.reconfigure(extensions) });
  }, [compartments, extensions, viewRef]);

  useLayoutEffect(() => {
    viewRef.current?.dispatch({ effects: compartments.font.reconfigure(fontTheme(fontSize)) });
  }, [compartments, fontSize, viewRef]);

  useLayoutEffect(() => {
    viewRef.current?.dispatch({ effects: compartments.wrap.reconfigure(wrapping(wrap)) });
  }, [compartments, wrap, viewRef]);

  useLayoutEffect(() => {
    viewRef.current?.dispatch({ effects: compartments.theme.reconfigure(editorThemeExtension(isLight)) });
  }, [compartments, isLight, viewRef]);

  return <div ref={host} style={{ height, minHeight }} className="min-w-0" />;
}
