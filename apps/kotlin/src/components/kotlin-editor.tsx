"use client";

import { java } from "@codemirror/lang-java";
import { CodeEditor, executeCode, storageKeyFor } from "@learn-apps/shared";
import { lintKotlin } from "../lib/linter";

interface KotlinEditorProps { defaultCode?: string; height?: string; expectedOutput?: string }

const kotlinLanguage = java();
const runKotlin = (code: string) => executeCode("kotlin", code);

const DEFAULT_CODE = `// Kotlinコードを確認してみましょう！
fun main() {
    val name = "Kotlin"
    println("Hello, $name!")

    val numbers = listOf(1, 2, 3, 4, 5)
    val squares = numbers.map { it * it }
    println(squares)
}
`;

export function KotlinEditor({ defaultCode = DEFAULT_CODE, height = "300px", expectedOutput }: KotlinEditorProps) {
  return (
    <CodeEditor defaultCode={defaultCode} height={height} expectedOutput={expectedOutput} storageKey={storageKeyFor("kotlin-editor-", defaultCode)} label="Kotlin" accent="violet" langExtension={kotlinLanguage} runner={runKotlin} lintFn={lintKotlin} />
  );
}
