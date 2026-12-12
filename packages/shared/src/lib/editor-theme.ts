import type { CSSProperties } from "react";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView } from "@codemirror/view";
import { tags } from "@lezer/highlight";

const lightTheme = EditorView.theme({
  "&": { color: "#172033", backgroundColor: "#ffffff" },
  ".cm-gutters": { color: "#475569", backgroundColor: "#f1f5f9", borderRight: "1px solid #cbd5e1" },
  ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "#eef3f8" },
  ".cm-cursor, .cm-dropCursor": { borderLeftColor: "#172033" },
  "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
    backgroundColor: "#dbeafe",
  },
  ".cm-selectionMatch": { backgroundColor: "#dbeafe" },
  ".cm-placeholder": { color: "#475569" },
  ".cm-panels, .cm-tooltip": { backgroundColor: "#f1f5f9", color: "#172033" },
});

const lightSyntax = HighlightStyle.define([
  { tag: [tags.keyword, tags.modifier, tags.operatorKeyword], color: "#62369e" },
  { tag: [tags.string, tags.special(tags.string), tags.regexp], color: "#16613b" },
  { tag: [tags.number, tags.bool, tags.null, tags.atom], color: "#85400e" },
  { tag: [tags.typeName, tags.className, tags.namespace], color: "#77510e" },
  { tag: [tags.function(tags.variableName), tags.propertyName, tags.attributeName], color: "#1e4e91" },
  { tag: [tags.tagName, tags.invalid], color: "#9f2743" },
  { tag: tags.comment, color: "#475569", fontStyle: "italic" },
]);

export const editorThemeExtension = (isLight: boolean) =>
  isLight ? [lightTheme, syntaxHighlighting(lightSyntax)] : oneDark;

const darkColors = {
  "--editor-panel": "#111827",
  "--editor-surface": "#030712",
  "--editor-bar": "#1f2937",
  "--editor-hover": "#374151",
  "--editor-border": "#475569",
  "--editor-text": "#f3f4f6",
  "--editor-muted": "#cbd5e1",
  "--editor-focus": "#67e8f9",
  "--editor-warning": "#fde68a",
  "--editor-error": "#fda4af",
  "--editor-success": "#6ee7b7",
  "--editor-removed": "#4c0519",
  "--editor-added": "#022c22",
};

const lightColors: typeof darkColors = {
  "--editor-panel": "#f8fafc",
  "--editor-surface": "#ffffff",
  "--editor-bar": "#f1f5f9",
  "--editor-hover": "#e2e8f0",
  "--editor-border": "#cbd5e1",
  "--editor-text": "#172033",
  "--editor-muted": "#475569",
  "--editor-focus": "#075985",
  "--editor-warning": "#85400e",
  "--editor-error": "#9f2743",
  "--editor-success": "#16613b",
  "--editor-removed": "#ffe4e6",
  "--editor-added": "#d1fae5",
};

export const editorColors = (isLight: boolean): CSSProperties =>
  (isLight ? lightColors : darkColors) as CSSProperties;
