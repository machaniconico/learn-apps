"use client";

import { useMemo } from "react";
import { javascript } from "@codemirror/lang-javascript";
import { CodeEditor } from "@learn-apps/shared";
import { lintDart } from "../lib/linter";

interface DartEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

const DEFAULT_CODE = `// Dartコードを確認してみましょう！
void main() {
  var name = 'Dart';
  print('Hello, \$name!');

  var numbers = [1, 2, 3, 4, 5];
  var squares = numbers.map((n) => n * n).toList();
  print(squares);
}
`;

export function DartEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  expectedOutput,
}: DartEditorProps) {
  const languageExtensions = useMemo(() => [javascript()], []);

  return (
    <CodeEditor
      language="dart"
      languageLabel="Dart"
      accentTextClass="text-teal-400"
      accentButtonClass="bg-teal-600 hover:bg-teal-500 disabled:bg-teal-800"
      defaultCode={defaultCode}
      height={height}
      expectedOutput={expectedOutput}
      languageExtensions={languageExtensions}
      linter={lintDart}
      commentOptions={{ lineCommentPrefixes: ["//"] }}
      symbolSnippets={["{}", "()", "[]", ";", "=>", "?", "??", "${}", "==", "!=", "&&", "||"]}
    />
  );
}
