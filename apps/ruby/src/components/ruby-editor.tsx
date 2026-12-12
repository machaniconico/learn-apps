"use client";

import { useMemo } from "react";
import { javascript } from "@codemirror/lang-javascript";
import { CodeEditor } from "@learn-apps/shared";
import { lintRuby } from "../lib/linter";

interface RubyEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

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
  expectedOutput,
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
      expectedOutput={expectedOutput}
      languageExtensions={languageExtensions}
      linter={lintRuby}
      commentOptions={{ lineCommentPrefixes: ["#"], blockCommentPairs: [] }}
      symbolSnippets={["{}", "()", "[]", "|n|", "#{ }", ":", "=>", "==", "!=", "&&", "||"]}
    />
  );
}
