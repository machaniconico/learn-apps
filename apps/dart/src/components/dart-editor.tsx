"use client";
import { CodeEditor, executeCode, getLegacyLang, storageKeyFor } from "@learn-apps/shared";
import { lintDart } from "../lib/linter";

interface DartEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

const LANG_EXTENSION = getLegacyLang("dart");
const runCode = (code: string) => executeCode("dart", code);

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
  return (
    <CodeEditor
      defaultCode={defaultCode}
      height={height}
      expectedOutput={expectedOutput}
      storageKey={storageKeyFor("dart-editor-", defaultCode)}
      label="Dart"
      accent="teal"
      langExtension={LANG_EXTENSION}
      runner={runCode}
      lintFn={lintDart}
    />
  );
}
