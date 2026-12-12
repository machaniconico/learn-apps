"use client";

import { useMemo } from "react";
import { java } from "@codemirror/lang-java";
import { CodeEditor, type CodeEditorProps } from "@learn-apps/shared";
import { lintJava } from "../lib/linter";

type JavaEditorProps = Omit<CodeEditorProps, "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const COMMENT_OPTIONS = { lineCommentPrefixes: ["//"] };
const SYMBOL_SNIPPETS = ["{}", "()", "[]", ";", "->", '""', "==", "!=", "&&", "||", "\\n"];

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
  freespacePath = "/freespace",
  ...props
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
      freespacePath={freespacePath}
      languageExtensions={languageExtensions}
      linter={lintJava}
      commentOptions={COMMENT_OPTIONS}
      symbolSnippets={SYMBOL_SNIPPETS}
      {...props}
    />
  );
}
