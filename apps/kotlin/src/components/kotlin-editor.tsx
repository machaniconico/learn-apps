"use client";

import { useMemo } from "react";
import { java } from "@codemirror/lang-java";
import { CodeEditor, type CodeEditorProps } from "@learn-apps/shared";
import { lintKotlin } from "../lib/linter";

type KotlinEditorProps = Omit<CodeEditorProps, "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const COMMENT_OPTIONS = { lineCommentPrefixes: ["//"] };
const SYMBOL_SNIPPETS = ["{}", "()", "[]", "->", "?:", "?.", "${}", ":", "==", "!=", "&&", "||"];

const DEFAULT_CODE = `// Kotlinコードを確認してみましょう！
fun main() {
    val name = "Kotlin"
    println("Hello, $name!")

    val numbers = listOf(1, 2, 3, 4, 5)
    val squares = numbers.map { it * it }
    println(squares)
}
`;

export function KotlinEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  freespacePath = "/freespace",
  ...props
}: KotlinEditorProps) {
  const languageExtensions = useMemo(() => [java()], []);

  return (
    <CodeEditor
      language="kotlin"
      languageLabel="Kotlin"
      accentTextClass="text-violet-400"
      accentButtonClass="bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800"
      defaultCode={defaultCode}
      height={height}
      freespacePath={freespacePath}
      languageExtensions={languageExtensions}
      linter={lintKotlin}
      commentOptions={COMMENT_OPTIONS}
      symbolSnippets={SYMBOL_SNIPPETS}
      {...props}
    />
  );
}
