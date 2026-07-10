"use client";

import { java } from "@codemirror/lang-java";
import { CodeEditor, executeCode } from "@learn-apps/shared";
import { lintKotlin } from "../lib/linter";

interface KotlinEditorProps { defaultCode?: string; height?: string; expectedOutput?: string }

const kotlinLanguage = java();
const runKotlin = (code: string) => executeCode("kotlin", code);

function hash(value: string): string {
  let result = 2166136261;
  for (let i = 0; i < value.length; i += 1) result = Math.imul(result ^ value.charCodeAt(i), 16777619);
  return (result >>> 0).toString(36);
}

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
    <CodeEditor defaultCode={defaultCode} height={height} expectedOutput={expectedOutput} storageKey={`kotlin-editor-${hash(defaultCode)}`} label="Kotlin" accent="violet" langExtension={kotlinLanguage} runner={runKotlin} lintFn={lintKotlin} />
  );
}
