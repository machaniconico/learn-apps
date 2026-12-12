import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { PythonPlayground } from "@/components/python-playground";

const templates: [FreespaceTemplate, ...FreespaceTemplate[]] = [
  {
    title: "フィボナッチ数列",
    code: `def fibonacci(count):
    a, b = 0, 1
    for _ in range(count):
        yield a
        a, b = b, a + b

print(list(fibonacci(15)))
`,
  },
  {
    title: "標準入力から数値を読む",
    stdin: "3 5 8\n",
    code: `numbers = list(map(int, input().split()))
print(f"合計: {sum(numbers)}")
print(f"平均: {sum(numbers) / len(numbers):.1f}")
`,
  },
  {
    title: "辞書で売上を集計",
    code: `from collections import defaultdict

sales = [("りんご", 120), ("バナナ", 90), ("りんご", 240)]
totals = defaultdict(int)
for fruit, price in sales:
    totals[fruit] += price

for fruit, total in sorted(totals.items()):
    print(f"{fruit}: {total}円")
`,
  },
  {
    title: "リスト内包表記",
    code: `numbers = range(1, 11)
even_squares = [n ** 2 for n in numbers if n % 2 == 0]
print(even_squares)
`,
  },
  {
    title: "NumPyで測定値を分析",
    code: `import numpy as np

temperatures = np.array([18.2, 20.1, 19.5, 21.0, 19.2])
print(f"平均: {temperatures.mean():.1f} °C")
print(f"標準偏差: {temperatures.std():.2f} °C")
`,
  },
];

const challenges: FreespaceChallenge[] = [
  {
    title: "偶数の合計",
    description: "1 から 10 までの偶数を足し、合計を表示しましょう。",
    code: "# 1 から 10 までの偶数を足す\n",
    expectedOutput: "30",
  },
  {
    title: "単語を数える",
    description: "標準入力から1行を読み、apple が何回登場するか表示しましょう。",
    code: "words = input().split()\n# apple の出現回数を表示する\n",
    stdin: "apple orange apple banana apple\n",
    expectedOutput: "3",
  },
  {
    title: "買い物かごの合計",
    description: "辞書の各商品の金額を合計し、合計金額を数字だけで表示しましょう。",
    code: 'basket = {"パン": 180, "牛乳": 200, "卵": 320}\n# 金額を合計する\n',
    expectedOutput: "700",
  },
];

export default function PlaygroundPage() {
  return (
    <FreespaceShell
      language="python"
      title="Python フリースペース"
      description="ブラウザで Python を実行し、標準入力を使うプログラムやデータ処理を試せます。"
      templates={templates}
      challenges={challenges}
      editor={PythonPlayground}
    />
  );
}
