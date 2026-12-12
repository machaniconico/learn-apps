"use client";

import { useMemo } from "react";
import { go } from "@codemirror/lang-go";
import { CodeEditor, type CodeEditorProps } from "@learn-apps/shared";
import { lintGo } from "../lib/linter";

type GoEditorProps = Omit<CodeEditorProps, "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const COMMENT_OPTIONS = { lineCommentPrefixes: ["//"] };
const SYMBOL_SNIPPETS = [":=", "{}", "()", "[]", '"', "==", "!=", "<-", "&&", "||", "\\n"];

const DEFAULT_CODE = `// Goコードを確認してみましょう！
package main

import "fmt"

func main() {
    fmt.Println("Hello, Go!")

    name := "World"
    number := 42

    fmt.Printf("Hello, %s!\\n", name)
    fmt.Printf("The answer is %d\\n", number)
}
`;

export function GoEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  freespacePath = "/freespace",
  ...props
}: GoEditorProps) {
  const languageExtensions = useMemo(() => [go()], []);

  return (
    <CodeEditor
      language="go"
      languageLabel="Go"
      accentTextClass="text-cyan-400"
      accentButtonClass="bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-800"
      defaultCode={defaultCode}
      height={height}
      freespacePath={freespacePath}
      languageExtensions={languageExtensions}
      linter={lintGo}
      commentOptions={COMMENT_OPTIONS}
      symbolSnippets={SYMBOL_SNIPPETS}
      {...props}
    />
  );
}
