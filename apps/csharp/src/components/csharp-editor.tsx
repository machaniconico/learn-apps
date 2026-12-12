"use client";

import { useMemo } from "react";
import { StreamLanguage } from "@codemirror/language";
import { clike } from "@codemirror/legacy-modes/mode/clike";
import { CodeEditor, type CodeEditorProps } from "@learn-apps/shared";
import { lintCsharp } from "../lib/linter";

type CSharpEditorProps = Omit<CodeEditorProps, "language" | "languageLabel" | "languageExtensions" | "defaultCode"> & {
  defaultCode?: string;
};

const csharpLanguage = StreamLanguage.define(clike({
  name: "csharp",
  keywords: new Set([
    "abstract", "as", "base", "bool", "break", "byte", "case", "catch",
    "char", "checked", "class", "const", "continue", "decimal", "default",
    "delegate", "do", "double", "else", "enum", "event", "explicit",
    "extern", "false", "finally", "fixed", "float", "for", "foreach",
    "goto", "if", "implicit", "in", "int", "interface", "internal",
    "is", "lock", "long", "namespace", "new", "null", "object",
    "operator", "out", "override", "params", "private", "protected",
    "public", "readonly", "ref", "return", "sbyte", "sealed", "short",
    "sizeof", "stackalloc", "static", "string", "struct", "switch",
    "this", "throw", "true", "try", "typeof", "uint", "ulong",
    "unchecked", "unsafe", "ushort", "using", "var", "virtual", "void",
    "volatile", "while", "async", "await", "yield", "get", "set",
    "add", "remove", "value", "partial", "where", "record", "init",
    "required", "global", "with", "when", "and", "or", "not",
  ]),
  types: new Set([
    "Boolean", "Byte", "Char", "DateTime", "DateTimeOffset", "Decimal",
    "Double", "Guid", "Int16", "Int32", "Int64", "Object", "SByte",
    "Single", "String", "TimeSpan", "UInt16", "UInt32", "UInt64",
    "List", "Dictionary", "HashSet", "Queue", "Stack", "Task",
    "Action", "Func", "IEnumerable", "IList", "IDictionary",
    "Console", "Math", "Convert", "Array", "Enumerable",
  ]),
  blockKeywords: new Set(["catch", "class", "do", "else", "finally", "for", "foreach", "if", "struct", "switch", "try", "while", "namespace", "interface", "enum", "record"]),
  atoms: new Set(["true", "false", "null"]),
  number: /^(?:0x[\da-f]+|0b[01]+|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(u|ll?|l|f|m)?/i,
  hooks: {
    "@": (stream: { eatWhile: (re: RegExp) => void }) => {
      stream.eatWhile(/[\w$]/);
      return "meta";
    },
  },
}));

const COMMENT_OPTIONS = { lineCommentPrefixes: ["//"] };
const SYMBOL_SNIPPETS = ["{}", "()", "[]", ";", "=>", "$\"\"", "??", "==", "!=", "&&", "||"];

const DEFAULT_CODE = `// C#コードを確認してみましょう！
using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, C#!");

        // 変数の宣言
        string name = "World";
        int number = 42;

        Console.WriteLine($"Hello, {name}!");
        Console.WriteLine($"The answer is {number}");
    }
}
`;

export function CSharpEditor({
  defaultCode = DEFAULT_CODE,
  height = "300px",
  freespacePath = "/freespace",
  ...props
}: CSharpEditorProps) {
  const languageExtensions = useMemo(() => [csharpLanguage], []);

  return (
    <CodeEditor
      language="csharp"
      languageLabel="C#"
      accentTextClass="text-purple-400"
      accentButtonClass="bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800"
      defaultCode={defaultCode}
      height={height}
      freespacePath={freespacePath}
      languageExtensions={languageExtensions}
      linter={lintCsharp}
      commentOptions={COMMENT_OPTIONS}
      symbolSnippets={SYMBOL_SNIPPETS}
      {...props}
    />
  );
}
