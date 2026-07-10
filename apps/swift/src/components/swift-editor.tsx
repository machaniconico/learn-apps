"use client";
import { CodeEditor, executeCode, getLegacyLang } from "@learn-apps/shared";
import { lintSwift } from "../lib/linter";
interface SwiftEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

const LANG_EXTENSION = getLegacyLang("swift");
const runCode = (code: string) => executeCode("swift", code);

function hash(value: string) {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1)
    result = Math.imul(result ^ value.charCodeAt(index), 16777619);
  return (result >>> 0).toString(36);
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
  return (
    <CodeEditor
      defaultCode={defaultCode}
      height={height}
      expectedOutput={expectedOutput}
      storageKey={`swift-editor-${hash(defaultCode)}`}
      label="Swift"
      accent="orange"
      langExtension={LANG_EXTENSION}
      runner={runCode}
      lintFn={lintSwift}
    />
  );
}
