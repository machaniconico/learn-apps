"use client";

import { java } from "@codemirror/lang-java";
import { CodeEditor, executeCode, storageKeyFor } from "@learn-apps/shared";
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

export function JavaEditor({ defaultCode = DEFAULT_CODE, height = "300px", expectedOutput }: JavaEditorProps) {
  return (
    <CodeEditor
      defaultCode={defaultCode} height={height} expectedOutput={expectedOutput}
      storageKey={storageKeyFor("java-editor-", defaultCode)} label="Java" accent="orange"
      langExtension={javaLanguage} runner={runJava} lintFn={lintJava}
    />
  );
}
