"use client";

import { useMemo } from "react";
import { javascript } from "@codemirror/lang-javascript";
import { CodeEditor } from "@learn-apps/shared";
import { lintSwift } from "../lib/linter";

interface SwiftEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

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
  expectedOutput,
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
      expectedOutput={expectedOutput}
      languageExtensions={languageExtensions}
      linter={lintSwift}
      commentOptions={{ lineCommentPrefixes: ["//"] }}
      symbolSnippets={["{}", "()", "[]", "->", "\\()", "?", "??", ":", "==", "!=", "&&", "||"]}
    />
  );
}
