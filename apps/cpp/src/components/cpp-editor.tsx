"use client";

import { useMemo } from "react";
import { StreamLanguage } from "@codemirror/language";
import { clike } from "@codemirror/legacy-modes/mode/clike";
import { CodeEditor, type CodeEditorProps } from "@learn-apps/shared";
import { lintCpp } from "../lib/linter";

type CppEditorProps = Omit<CodeEditorProps, "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const cppLanguage = StreamLanguage.define(clike({
  name: "cpp",
  keywords: new Set([
    "alignas", "alignof", "and", "and_eq", "asm", "auto", "bitand",
    "bitor", "bool", "break", "case", "catch", "char", "char8_t",
    "char16_t", "char32_t", "class", "compl", "concept", "const",
    "consteval", "constexpr", "constinit", "const_cast", "continue",
    "co_await", "co_return", "co_yield", "decltype", "default",
    "delete", "do", "double", "dynamic_cast", "else", "enum",
    "explicit", "export", "extern", "false", "float", "for",
    "friend", "goto", "if", "inline", "int", "long", "mutable",
    "namespace", "new", "noexcept", "not", "not_eq", "nullptr",
    "operator", "or", "or_eq", "private", "protected", "public",
    "register", "reinterpret_cast", "requires", "return", "short",
    "signed", "sizeof", "static", "static_assert", "static_cast",
    "struct", "switch", "template", "this", "thread_local", "throw",
    "true", "try", "typedef", "typeid", "typename", "union",
    "unsigned", "using", "virtual", "void", "volatile", "wchar_t",
    "while", "xor", "xor_eq", "override", "final",
  ]),
  types: new Set([
    "string", "vector", "map", "set", "unordered_map", "unordered_set",
    "array", "deque", "list", "queue", "stack", "priority_queue",
    "pair", "tuple", "optional", "variant", "any", "shared_ptr",
    "unique_ptr", "weak_ptr", "function", "thread", "mutex",
    "future", "promise", "atomic", "condition_variable",
    "iostream", "fstream", "sstream", "istream", "ostream",
    "size_t", "ptrdiff_t", "int8_t", "int16_t", "int32_t", "int64_t",
    "uint8_t", "uint16_t", "uint32_t", "uint64_t",
    "cin", "cout", "cerr", "endl", "std",
  ]),
  blockKeywords: new Set(["catch", "class", "do", "else", "finally", "for", "if", "struct", "switch", "try", "while", "namespace", "enum"]),
  atoms: new Set(["true", "false", "nullptr", "NULL"]),
  number: /^(?:0x[\da-f]+|0b[01]+|0[0-7]*|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(u|ll?|l|f)?/i,
  hooks: {
    "#": (stream: { skipToEnd: () => void }) => {
      stream.skipToEnd();
      return "meta";
    },
  },
}));

const COMMENT_OPTIONS = { lineCommentPrefixes: ["//"] };
const SYMBOL_SNIPPETS = ["{}", "()", "[]", ";", "::", "<<", ">>", "->", "*", "&", "==", "!="];

const DEFAULT_CODE = `// C++コードを確認してみましょう！
#include <iostream>
#include <string>

int main() {
    std::cout << "Hello, C++!" << std::endl;

    // 変数の宣言
    std::string name = "World";
    int number = 42;

    std::cout << "Hello, " << name << "!" << std::endl;
    std::cout << "The answer is " << number << std::endl;

    return 0;
}
`;

export function CppEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  freespacePath = "/freespace",
  ...props
}: CppEditorProps) {
  const languageExtensions = useMemo(() => [cppLanguage], []);

  return (
    <CodeEditor
      language="cpp"
      languageLabel="C++"
      accentTextClass="text-blue-400"
      accentButtonClass="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800"
      defaultCode={defaultCode}
      height={height}
      freespacePath={freespacePath}
      languageExtensions={languageExtensions}
      linter={lintCpp}
      commentOptions={COMMENT_OPTIONS}
      symbolSnippets={SYMBOL_SNIPPETS}
      {...props}
    />
  );
}
