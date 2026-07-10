"use client";
import { CodeEditor, executeCode, getLegacyLang } from "@learn-apps/shared";
import { lintDart } from "../lib/linter";

interface DartEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

const LANG_EXTENSION = getLegacyLang("dart");
const runCode = (code: string) => executeCode("dart", code);

function hash(value: string) {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1)
    result = Math.imul(result ^ value.charCodeAt(index), 16777619);
  return (result >>> 0).toString(36);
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
  return (
    <CodeEditor
      defaultCode={defaultCode}
      height={height}
      expectedOutput={expectedOutput}
      storageKey={`dart-editor-${hash(defaultCode)}`}
      label="Dart"
      accent="teal"
      langExtension={LANG_EXTENSION}
      runner={runCode}
      lintFn={lintDart}
    />
  );
}
