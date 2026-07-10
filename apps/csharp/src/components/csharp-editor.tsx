"use client";

import { CodeEditor, executeCode } from "@learn-apps/shared";
import { StreamLanguage } from "@codemirror/language";
import { clike } from "@codemirror/legacy-modes/mode/clike";
import { lintCsharp } from "../lib/linter";

interface CSharpEditorProps { defaultCode?: string; height?: string; expectedOutput?: string }

const csharpLanguage = StreamLanguage.define(clike({
  name: "csharp",
  keywords: new Set("abstract as base bool break byte case catch char checked class const continue decimal default delegate do double else enum event explicit extern false finally fixed float for foreach goto if implicit in int interface internal is lock long namespace new null object operator out override params private protected public readonly ref return sbyte sealed short sizeof stackalloc static string struct switch this throw true try typeof uint ulong unchecked unsafe ushort using var virtual void volatile while async await yield get set add remove value partial where record init required global with when and or not".split(" ")),
  types: new Set("Boolean Byte Char DateTime DateTimeOffset Decimal Double Guid Int16 Int32 Int64 Object SByte Single String TimeSpan UInt16 UInt32 UInt64 List Dictionary HashSet Queue Stack Task Action Func IEnumerable IList IDictionary Console Math Convert Array Enumerable".split(" ")),
  blockKeywords: new Set(["catch", "class", "do", "else", "finally", "for", "foreach", "if", "struct", "switch", "try", "while", "namespace", "interface", "enum", "record"]),
  atoms: new Set(["true", "false", "null"]),
  number: /^(?:0x[\da-f]+|0b[01]+|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(u|ll?|l|f|m)?/i,
  hooks: { "@": (stream: { eatWhile: (re: RegExp) => void }) => { stream.eatWhile(/[\w$]/); return "meta"; } },
}));

function hash(value: string): string {
  let result = 2166136261;
  for (let i = 0; i < value.length; i += 1) result = Math.imul(result ^ value.charCodeAt(i), 16777619);
  return (result >>> 0).toString(36);
}
const runCsharp = (code: string) => executeCode("csharp", code);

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

export function CSharpEditor({ defaultCode = DEFAULT_CODE, height = "300px", expectedOutput }: CSharpEditorProps) {
  return (
    <CodeEditor defaultCode={defaultCode} height={height} expectedOutput={expectedOutput} storageKey={`csharp-editor-${hash(defaultCode)}`} label="C#" accent="purple" langExtension={csharpLanguage} runner={runCsharp} lintFn={lintCsharp} />
  );
}
