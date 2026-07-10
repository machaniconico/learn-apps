"use client";
import { php } from "@codemirror/lang-php";
import { CodeEditor, executeCode, storageKeyFor } from "@learn-apps/shared";
import { lintPhp } from "../lib/linter";

interface PhpEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

const LANG_EXTENSION = php();
const runCode = (code: string) => executeCode("php", code);

const DEFAULT_CODE = `<?php
// PHPコードを確認してみましょう！
$name = "PHP";
echo "Hello, $name!\\n";

$numbers = [1, 2, 3, 4, 5];
$squares = array_map(fn($n) => $n * $n, $numbers);
print_r($squares);
`;

export function PhpEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  expectedOutput,
}: PhpEditorProps) {
  return (
    <CodeEditor
      defaultCode={defaultCode}
      height={height}
      expectedOutput={expectedOutput}
      storageKey={storageKeyFor("php-editor-", defaultCode)}
      label="PHP"
      accent="indigo"
      langExtension={LANG_EXTENSION}
      runner={runCode}
      lintFn={lintPhp}
    />
  );
}
