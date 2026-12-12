"use client";

import { useMemo } from "react";
import { rust } from "@codemirror/lang-rust";
import { CodeEditor, type CodeEditorProps } from "@learn-apps/shared";
import { lintRust } from "../lib/linter";

type RustEditorProps = Omit<CodeEditorProps, "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const DEFAULT_CODE = `// Rustコードを実行してみましょう！
fn main() {
    println!("Hello, Rust!");

    let name = "World";
    let answer = 42;

    println!("Hello, {}!", name);
    println!("The answer is {}", answer);
}
`;

const COMMENT_OPTIONS = { lineCommentPrefixes: ["//"] };
const SYMBOL_SNIPPETS = ["->", "=>", "::", "&mut ", "{}", "()", "[]", '"', "==", "!=", "&&", "||", "?"];

export function RustEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  freespacePath = "/freespace",
  ...props
}: RustEditorProps) {
  const languageExtensions = useMemo(() => [rust()], []);

  return (
    <CodeEditor
      language="rust"
      languageLabel="Rust"
      accentTextClass="text-orange-400"
      accentButtonClass="bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800"
      defaultCode={defaultCode}
      height={height}
      freespacePath={freespacePath}
      languageExtensions={languageExtensions}
      linter={lintRust}
      commentOptions={COMMENT_OPTIONS}
      symbolSnippets={SYMBOL_SNIPPETS}
      {...props}
    />
  );
}
