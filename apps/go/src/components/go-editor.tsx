"use client";

import { useMemo } from "react";
import { go } from "@codemirror/lang-go";
import { CodeEditor } from "@learn-apps/shared";
import { lintGo } from "../lib/linter";

interface GoEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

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
  expectedOutput,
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
      expectedOutput={expectedOutput}
      languageExtensions={languageExtensions}
      linter={lintGo}
      commentOptions={{ lineCommentPrefixes: ["//"] }}
      symbolSnippets={[":=", "{}", "()", "[]", '"', "==", "!=", "<-", "&&", "||", "\\n"]}
    />
  );
}
