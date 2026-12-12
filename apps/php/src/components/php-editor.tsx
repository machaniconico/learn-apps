"use client";

import { useMemo } from "react";
import { php } from "@codemirror/lang-php";
import { CodeEditor } from "@learn-apps/shared";
import { lintPhp } from "../lib/linter";

interface PhpEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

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
  const languageExtensions = useMemo(() => [php()], []);

  return (
    <CodeEditor
      language="php"
      languageLabel="PHP"
      accentTextClass="text-indigo-400"
      accentButtonClass="bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800"
      defaultCode={defaultCode}
      height={height}
      expectedOutput={expectedOutput}
      languageExtensions={languageExtensions}
      linter={lintPhp}
      commentOptions={{ lineCommentPrefixes: ["//", "#"] }}
      symbolSnippets={["<?php", "$", "->", "=>", "{}", "()", "[]", ";", "===", "!==", "\\n"]}
    />
  );
}
