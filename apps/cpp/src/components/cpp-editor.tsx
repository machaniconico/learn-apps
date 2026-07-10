"use client";

import { CodeEditor, executeCode } from "@learn-apps/shared";
import { StreamLanguage } from "@codemirror/language";
import { clike } from "@codemirror/legacy-modes/mode/clike";
import { lintCpp } from "../lib/linter";

interface CppEditorProps { defaultCode?: string; height?: string; expectedOutput?: string }

const cppLanguage = StreamLanguage.define(clike({
  name: "cpp",
  keywords: new Set("alignas alignof and and_eq asm auto bitand bitor bool break case catch char char8_t char16_t char32_t class compl concept const consteval constexpr constinit const_cast continue co_await co_return co_yield decltype default delete do double dynamic_cast else enum explicit export extern false float for friend goto if inline int long mutable namespace new noexcept not not_eq nullptr operator or or_eq private protected public register reinterpret_cast requires return short signed sizeof static static_assert static_cast struct switch template this thread_local throw true try typedef typeid typename union unsigned using virtual void volatile wchar_t while xor xor_eq override final".split(" ")),
  types: new Set("string vector map set unordered_map unordered_set array deque list queue stack priority_queue pair tuple optional variant any shared_ptr unique_ptr weak_ptr function thread mutex future promise atomic condition_variable iostream fstream sstream istream ostream size_t ptrdiff_t int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t cin cout cerr endl std".split(" ")),
  blockKeywords: new Set(["catch", "class", "do", "else", "finally", "for", "if", "struct", "switch", "try", "while", "namespace", "enum"]),
  atoms: new Set(["true", "false", "nullptr", "NULL"]),
  number: /^(?:0x[\da-f]+|0b[01]+|0[0-7]*|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(u|ll?|l|f)?/i,
  hooks: { "#": (stream: { skipToEnd: () => void }) => { stream.skipToEnd(); return "meta"; } },
}));

function hash(value: string): string {
  let result = 2166136261;
  for (let i = 0; i < value.length; i += 1) result = Math.imul(result ^ value.charCodeAt(i), 16777619);
  return (result >>> 0).toString(36);
}
const runCpp = (code: string) => executeCode("cpp", code);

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

export function CppEditor({ defaultCode = DEFAULT_CODE, height = "300px", expectedOutput }: CppEditorProps) {
  return (
    <CodeEditor defaultCode={defaultCode} height={height} expectedOutput={expectedOutput} storageKey={`cpp-editor-${hash(defaultCode)}`} label="C++" accent="blue" langExtension={cppLanguage} runner={runCpp} lintFn={lintCpp} />
  );
}
