"use client";

import { StreamLanguage } from "@codemirror/language";
import { clike } from "@codemirror/legacy-modes/mode/clike";
import { CodeEditor, executeCode } from "@learn-apps/shared";
import { lintC } from "../lib/linter";

interface CEditorProps { defaultCode?: string; height?: string; expectedOutput?: string }

const cLanguage = StreamLanguage.define(clike({
  name: "c",
  keywords: new Set(["auto", "break", "case", "char", "const", "continue", "default", "do", "double", "else", "enum", "extern", "float", "for", "goto", "if", "inline", "int", "long", "register", "restrict", "return", "short", "signed", "sizeof", "static", "struct", "switch", "typedef", "union", "unsigned", "void", "volatile", "while", "_Bool", "_Complex", "_Imaginary", "_Alignas", "_Alignof", "_Atomic", "_Generic", "_Noreturn", "_Static_assert", "_Thread_local"]),
  types: new Set(["FILE", "size_t", "ptrdiff_t", "int8_t", "int16_t", "int32_t", "int64_t", "uint8_t", "uint16_t", "uint32_t", "uint64_t", "printf", "scanf", "fprintf", "fscanf", "sprintf", "sscanf", "malloc", "calloc", "realloc", "free", "NULL", "stdin", "stdout", "stderr", "EOF"]),
  blockKeywords: new Set(["do", "else", "for", "if", "struct", "switch", "while", "enum"]),
  atoms: new Set(["true", "false", "NULL"]),
  number: /^(?:0x[\da-f]+|0b[01]+|0[0-7]*|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(u|ll?|l|f)?/i,
  hooks: { "#": (stream: { skipToEnd: () => void }) => { stream.skipToEnd(); return "meta"; } },
}));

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

const runC = (code: string) => executeCode("c", code);
function hash(value: string) {
  let result = 2166136261;
  for (let i = 0; i < value.length; i++) result = Math.imul(result ^ value.charCodeAt(i), 16777619);
  return (result >>> 0).toString(36);
}

export function CEditor({ defaultCode = DEFAULT_CODE, height = "300px", expectedOutput }: CEditorProps) {
  return <CodeEditor defaultCode={defaultCode} height={height} expectedOutput={expectedOutput}
    storageKey={`c-editor-${hash(defaultCode)}`} label="C" accent="teal"
    langExtension={cLanguage} runner={runC} lintFn={lintC} />;
}
