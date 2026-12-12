"use client";

import { useMemo } from "react";
import { javascript } from "@codemirror/lang-javascript";
import { CodeEditor, type CodeEditorProps } from "@learn-apps/shared";
import { lintSwift } from "../lib/linter";

type SwiftEditorProps = Omit<CodeEditorProps, "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const COMMENT_OPTIONS = { lineCommentPrefixes: ["//"] };
const SYMBOL_SNIPPETS = ["{}", "()", "[]", "->", "\\()", "?", "??", ":", "==", "!=", "&&", "||"];

const DEFAULT_CODE = `// Swiftコードを確認してみましょう！

func greet(name: String) {
    print("Hello, \\(name)!")
}

greet(name: "Swift")

let numbers = [1, 2, 3, 4, 5]
let squares = numbers.map { $0 * $0 }
print(squares)
`;

export function SwiftEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  freespacePath = "/freespace",
  ...props
}: SwiftEditorProps) {
  const languageExtensions = useMemo(() => [javascript()], []);

  return (
    <CodeEditor
      language="swift"
      languageLabel="Swift"
      accentTextClass="text-orange-400"
      accentButtonClass="bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800"
      defaultCode={defaultCode}
      height={height}
      freespacePath={freespacePath}
      languageExtensions={languageExtensions}
      linter={lintSwift}
      commentOptions={COMMENT_OPTIONS}
      symbolSnippets={SYMBOL_SNIPPETS}
      {...props}
    />
  );
}
