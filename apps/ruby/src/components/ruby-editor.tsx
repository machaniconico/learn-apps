"use client";
import { CodeEditor, executeCode, getLegacyLang, storageKeyFor } from "@learn-apps/shared";
import { lintRuby } from "../lib/linter";
interface RubyEditorProps {
  defaultCode?: string;
  height?: string;
  expectedOutput?: string;
}

const LANG_EXTENSION = getLegacyLang("ruby");
const runCode = (code: string) => executeCode("ruby", code);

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
  return (
    <CodeEditor
      defaultCode={defaultCode}
      height={height}
      expectedOutput={expectedOutput}
      storageKey={storageKeyFor("ruby-editor-", defaultCode)}
      label="Ruby"
      accent="red"
      langExtension={LANG_EXTENSION}
      runner={runCode}
      lintFn={lintRuby}
    />
  );
}
