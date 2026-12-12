"use client";

import { useMemo } from "react";
import { javascript } from "@codemirror/lang-javascript";
import { CodeEditor, type CodeEditorProps } from "@learn-apps/shared";
import { lintRuby } from "../lib/linter";

type RubyEditorProps = Omit<CodeEditorProps, "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const COMMENT_OPTIONS = { lineCommentPrefixes: ["#"], blockCommentPairs: [] };
const SYMBOL_SNIPPETS = ["{}", "()", "[]", "|n|", "#{ }", ":", "=>", "==", "!=", "&&", "||"];

const DEFAULT_CODE = `# Rubyコードを確認してみましょう！

def greet(name)
  puts "Hello, #{name}!"
end

greet("Ruby")

numbers = [1, 2, 3, 4, 5]
squares = numbers.map { |n| n ** 2 }
puts squares.inspect
`;

export function RubyEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  freespacePath = "/freespace",
  ...props
}: RubyEditorProps) {
  const languageExtensions = useMemo(() => [javascript()], []);

  return (
    <CodeEditor
      language="ruby"
      languageLabel="Ruby"
      accentTextClass="text-red-400"
      accentButtonClass="bg-red-600 hover:bg-red-500 disabled:bg-red-800"
      defaultCode={defaultCode}
      height={height}
      freespacePath={freespacePath}
      languageExtensions={languageExtensions}
      linter={lintRuby}
      commentOptions={COMMENT_OPTIONS}
      symbolSnippets={SYMBOL_SNIPPETS}
      {...props}
    />
  );
}
