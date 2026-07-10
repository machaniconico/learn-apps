"use client";

import { go } from "@codemirror/lang-go";
import { CodeEditor, executeCode } from "@learn-apps/shared";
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

const goLanguage = go();
const runGo = (code: string) => executeCode("go", code);
function hash(value: string) {
  let result = 2166136261;
  for (let i = 0; i < value.length; i++) result = Math.imul(result ^ value.charCodeAt(i), 16777619);
  return (result >>> 0).toString(36);
}

export function GoEditor({ defaultCode = DEFAULT_CODE, height = "300px", expectedOutput }: GoEditorProps) {
  return (
    <CodeEditor
      defaultCode={defaultCode} height={height} expectedOutput={expectedOutput}
      storageKey={`go-editor-${hash(defaultCode)}`} label="Go" accent="cyan"
      langExtension={goLanguage} runner={runGo} lintFn={lintGo}
    />
  );
}
