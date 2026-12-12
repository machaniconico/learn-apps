"use client";

import { useMemo } from "react";
import { php } from "@codemirror/lang-php";
import { CodeEditor, type CodeEditorProps } from "@learn-apps/shared";
import { lintPhp } from "../lib/linter";

type PhpEditorProps = Omit<CodeEditorProps, "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const COMMENT_OPTIONS = { lineCommentPrefixes: ["//", "#"] };
const SYMBOL_SNIPPETS = ["<?php", "$", "->", "=>", "{}", "()", "[]", ";", "===", "!==", "\\n"];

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
  freespacePath = "/freespace",
  ...props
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
      freespacePath={freespacePath}
      languageExtensions={languageExtensions}
      linter={lintPhp}
      commentOptions={COMMENT_OPTIONS}
      symbolSnippets={SYMBOL_SNIPPETS}
      {...props}
    />
  );
}
