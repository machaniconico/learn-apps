"use client";

import { useMemo } from "react";
import { java } from "@codemirror/lang-java";
import { CodeEditor } from "@learn-apps/shared";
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

export function JavaEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  expectedOutput,
}: JavaEditorProps) {
  const languageExtensions = useMemo(() => [java()], []);

  return (
    <CodeEditor
      language="java"
      languageLabel="Java"
      accentTextClass="text-orange-400"
      accentButtonClass="bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800"
      defaultCode={defaultCode}
      height={height}
      expectedOutput={expectedOutput}
      languageExtensions={languageExtensions}
      linter={lintJava}
      commentOptions={{ lineCommentPrefixes: ["//"] }}
      symbolSnippets={["{}", "()", "[]", ";", "->", '""', "==", "!=", "&&", "||", "\\n"]}
    />
  );
}
