"use client";

import { useMemo } from "react";
import { StreamLanguage } from "@codemirror/language";
import { clike } from "@codemirror/legacy-modes/mode/clike";
import { CodeEditor, type CodeEditorProps } from "@learn-apps/shared";
import { lintC } from "../lib/linter";

type CEditorProps = Omit<CodeEditorProps, "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const cLanguage = StreamLanguage.define(clike({
  name: "c",
  keywords: new Set([
    "auto", "break", "case", "char", "const", "continue", "default",
    "do", "double", "else", "enum", "extern", "float", "for", "goto",
    "if", "inline", "int", "long", "register", "restrict", "return",
    "short", "signed", "sizeof", "static", "struct", "switch", "typedef",
    "union", "unsigned", "void", "volatile", "while",
    "_Bool", "_Complex", "_Imaginary", "_Alignas", "_Alignof", "_Atomic",
    "_Generic", "_Noreturn", "_Static_assert", "_Thread_local",
  ]),
  types: new Set([
    "FILE", "size_t", "ptrdiff_t",
    "int8_t", "int16_t", "int32_t", "int64_t",
    "uint8_t", "uint16_t", "uint32_t", "uint64_t",
    "printf", "scanf", "fprintf", "fscanf", "sprintf", "sscanf",
    "malloc", "calloc", "realloc", "free",
    "NULL", "stdin", "stdout", "stderr", "EOF",
  ]),
  blockKeywords: new Set(["do", "else", "for", "if", "struct", "switch", "while", "enum"]),
  atoms: new Set(["true", "false", "NULL"]),
  number: /^(?:0x[\da-f]+|0b[01]+|0[0-7]*|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(u|ll?|l|f)?/i,
  hooks: {
    "#": (stream: { skipToEnd: () => void }) => {
      stream.skipToEnd();
      return "meta";
    },
  },
}));

const COMMENT_OPTIONS = { lineCommentPrefixes: ["//"] };
const SYMBOL_SNIPPETS = ["{}", "()", "[]", ";", "*", "&", "->", "%d", "%s", "\\n", "==", "!="];

const DEFAULT_CODE = `// Cコードを確認してみましょう！
#include <stdio.h>

int main() {
    printf("Hello, C!\\n");

    // 変数の宣言
    char name[] = "World";
    int number = 42;

    printf("Hello, %s!\\n", name);
    printf("The answer is %d\\n", number);

    return 0;
}
`;

export function CEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  freespacePath = "/freespace",
  ...props
}: CEditorProps) {
  const languageExtensions = useMemo(() => [cLanguage], []);

  return (
    <CodeEditor
      language="c"
      languageLabel="C"
      accentTextClass="text-teal-400"
      accentButtonClass="bg-teal-600 hover:bg-teal-500 disabled:bg-teal-800"
      defaultCode={defaultCode}
      height={height}
      freespacePath={freespacePath}
      languageExtensions={languageExtensions}
      linter={lintC}
      commentOptions={COMMENT_OPTIONS}
      symbolSnippets={SYMBOL_SNIPPETS}
      {...props}
    />
  );
}
