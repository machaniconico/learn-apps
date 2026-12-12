import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { CSharpEditor } from "@/components/csharp-editor";

const DEFAULT_CODE = `// C# FizzBuzz & コレクション操作
using System;
using System.Collections.Generic;
using System.Linq;

// FizzBuzz
Console.WriteLine("=== FizzBuzz (1-20) ===");
for (int i = 1; i <= 20; i++)
{
    string result = (i % 3, i % 5) switch
    {
        (0, 0) => "FizzBuzz",
        (0, _) => "Fizz",
        (_, 0) => "Buzz",
        _ => i.ToString()
    };
    Console.Write($"{result} ");
}
Console.WriteLine();

// LINQ
Console.WriteLine("\\n=== LINQ操作 ===");
var numbers = Enumerable.Range(1, 10).ToList();
var evenSquares = numbers
    .Where(n => n % 2 == 0)
    .Select(n => new { Value = n, Square = n * n });

Console.WriteLine("偶数とその二乗:");
foreach (var item in evenSquares)
{
    Console.WriteLine($"  {item.Value} -> {item.Square}");
}

// Dictionary
Console.WriteLine("\\n=== Dictionary ===");
var scores = new Dictionary<string, int>
{
    ["太郎"] = 85,
    ["花子"] = 92,
    ["次郎"] = 78
};

var topStudent = scores.MaxBy(x => x.Value);
Console.WriteLine($"最高得点: {topStudent.Key} ({topStudent.Value}点)");
Console.WriteLine($"平均点: {scores.Values.Average():F1}");
`;

const EXAMPLE = `using System;
using System.Linq;

class Program {
    static void Main() {
        int[] scores = { 80, 45, 90, 60 };
        var passed = scores.Where(score => score >= 60);
        Console.WriteLine(passed.Sum());
    }
}
`;

const COLLECTION = `using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        var stock = new Dictionary<string, int> { ["tea"] = 3, ["cake"] = 1 };
        foreach (var item in stock) {
            Console.WriteLine($"{item.Key}: {item.Value}");
        }
    }
}
`;

const INPUT = `using System;

class Program {
    static void Main() {
        if (int.TryParse(Console.ReadLine(), out int n)) {
            Console.WriteLine(n * 2);
        }
    }
}
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "LINQ で集計する", code: EXAMPLE },
  { title: "Dictionary で在庫を管理", code: COLLECTION },
  { title: "Console.ReadLine で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "条件に合う件数", description: "60 点以上の合計点を、該当する人数の表示に変えてください。", code: EXAMPLE, expectedOutput: "3" },
  { title: "在庫のある商品", description: "在庫が 2 個以上ある商品だけを表示してください。", code: COLLECTION, expectedOutput: "tea: 3" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="csharp" title="C# フリースペース"
      description="LINQ・コレクション・コンソール入力を試せます。" editor={CSharpEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
