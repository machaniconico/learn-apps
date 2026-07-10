"use client";

import { java } from "@codemirror/lang-java";
import { CodeEditor, executeCode } from "@learn-apps/shared";
import { lintJava } from "../lib/linter";

interface JavaEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

const DEFAULT_CODE = `// Javaコードを確認してみましょう！
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");

        String name = "World";
        int number = 42;

        System.out.println("Hello, " + name + "!");
        System.out.println("The answer is " + number);
    }
}
`;

const javaLanguage = java();
const runJava = (code: string) => executeCode("java", code);
function hash(value: string) {
  let result = 2166136261;
  for (let i = 0; i < value.length; i++) result = Math.imul(result ^ value.charCodeAt(i), 16777619);
  return (result >>> 0).toString(36);
}

export function JavaEditor({ defaultCode = DEFAULT_CODE, height = "300px", expectedOutput }: JavaEditorProps) {
  return (
    <CodeEditor
      defaultCode={defaultCode} height={height} expectedOutput={expectedOutput}
      storageKey={`java-editor-${hash(defaultCode)}`} label="Java" accent="orange"
      langExtension={javaLanguage} runner={runJava} lintFn={lintJava}
    />
  );
}
