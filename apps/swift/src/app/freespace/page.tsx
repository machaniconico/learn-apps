import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { SwiftEditor } from "@/components/swift-editor";

const DEFAULT_CODE = `// Swift FizzBuzz & コレクション操作
// FizzBuzz
print("=== FizzBuzz (1-20) ===")
for i in 1...20 {
    if i % 15 == 0 {
        print("FizzBuzz", terminator: " ")
    } else if i % 3 == 0 {
        print("Fizz", terminator: " ")
    } else if i % 5 == 0 {
        print("Buzz", terminator: " ")
    } else {
        print(i, terminator: " ")
    }
}
print()

// 配列操作
print("\\n=== 配列操作 ===")
let numbers = Array(1...10)
let evens = numbers.filter { $0 % 2 == 0 }
print("偶数とその二乗:")
evens.forEach { print("  \\($0) -> \\($0 * $0)") }

// 辞書操作
print("\\n=== 辞書操作 ===")
let scores = ["太郎": 85, "花子": 92, "次郎": 78]
if let top = scores.max(by: { $0.value < $1.value }) {
    print("最高得点: \\(top.key) (\\(top.value)点)")
}
let avg = Double(scores.values.reduce(0, +)) / Double(scores.count)
print("平均点: \\(String(format: "%.1f", avg))")
`;

const EXAMPLE = `let scores = [8, 3, 5]
let doubled = scores.map { $0 * 2 }
print(doubled.map { String($0) }.joined(separator: ", "))
`;

const COLLECTION = `struct Product {
    let name: String
    let count: Int
}

let stock = [Product(name: "tea", count: 3), Product(name: "cake", count: 1)]
for item in stock {
    print("\\(item.name): \\(item.count)")
}
`;

const INPUT = `if let line = readLine(), let n = Int(line) {
    print(n * 2)
}
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "配列の変換", code: EXAMPLE },
  { title: "構造体で在庫を管理", code: COLLECTION },
  { title: "readLine で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "点数の二乗", description: "各点数を 2 倍する処理を、二乗する処理に変更してください。", code: EXAMPLE, expectedOutput: "64, 9, 25" },
  { title: "在庫を絞り込む", description: "在庫が 2 個以上ある商品だけを表示してください。", code: COLLECTION, expectedOutput: "tea: 3" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="swift" title="Swift フリースペース"
      description="配列・構造体・Optional を使った入力処理を試せます。" editor={SwiftEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
