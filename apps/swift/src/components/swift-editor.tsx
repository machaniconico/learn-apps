"use client";
import { CodeEditor, executeCode, getLegacyLang, storageKeyFor } from "@learn-apps/shared";
import { lintSwift } from "../lib/linter";
interface SwiftEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

const LANG_EXTENSION = getLegacyLang("swift");
const runCode = (code: string) => executeCode("swift", code);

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
      storageKey={storageKeyFor("swift-editor-", defaultCode)}
      label="Swift"
      accent="orange"
      langExtension={LANG_EXTENSION}
      runner={runCode}
      lintFn={lintSwift}
    />
  );
}
