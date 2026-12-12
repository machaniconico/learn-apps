import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { GoEditor } from "@/components/go-editor";

const DEFAULT_CODE = `// Go FizzBuzz & データ構造操作
package main

import (
    "fmt"
    "sort"
    "strings"
)

func main() {
    // FizzBuzz
    fmt.Println("=== FizzBuzz (1-20) ===")
    for i := 1; i <= 20; i++ {
        switch {
        case i%15 == 0:
            fmt.Print("FizzBuzz ")
        case i%3 == 0:
            fmt.Print("Fizz ")
        case i%5 == 0:
            fmt.Print("Buzz ")
        default:
            fmt.Printf("%d ", i)
        }
    }
    fmt.Println()

    // スライス操作
    fmt.Println("\\n=== スライス操作 ===")
    numbers := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
    var evens []int
    for _, n := range numbers {
        if n%2 == 0 {
            evens = append(evens, n)
        }
    }
    fmt.Println("偶数とその二乗:")
    for _, n := range evens {
        fmt.Printf("  %d -> %d\\n", n, n*n)
    }

    // マップ
    fmt.Println("\\n=== マップ ===")
    scores := map[string]int{
        "太郎": 85,
        "花子": 92,
        "次郎": 78,
    }

    topName, topScore := "", 0
    for name, score := range scores {
        if score > topScore {
            topName, topScore = name, score
        }
    }
    fmt.Printf("最高得点: %s (%d点)\\n", topName, topScore)

    total := 0
    for _, s := range scores {
        total += s
    }
    fmt.Printf("平均点: %.1f\\n", float64(total)/float64(len(scores)))

    // 文字列操作
    fmt.Println("\\n=== 文字列操作 ===")
    words := []string{"Go", "is", "simple", "and", "powerful"}
    sort.Strings(words)
    fmt.Println(strings.Join(words, " "))
}
`;

const EXAMPLE = `package main

import (
    "fmt"
    "sort"
)

func main() {
    scores := []int{8, 3, 5}
    sort.Ints(scores)
    fmt.Println(scores)
}
`;

const COLLECTION = `package main

import "fmt"

type Product struct {
    Name string
    Count int
}

func main() {
    stock := []Product{{"tea", 3}, {"cake", 1}}
    for _, item := range stock {
        fmt.Printf("%s: %d\\n", item.Name, item.Count)
    }
}
`;

const INPUT = `package main

import "fmt"

func main() {
    var n int
    if _, err := fmt.Scan(&n); err == nil {
        fmt.Println(n * 2)
    }
}
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "スライスを並べ替える", code: EXAMPLE },
  { title: "構造体で在庫を管理", code: COLLECTION },
  { title: "fmt.Scan で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "スライスの降順", description: "点数を大きい順に並べ替えてください。", code: EXAMPLE, expectedOutput: "[8 5 3]" },
  { title: "在庫を絞り込む", description: "在庫が 2 個以上ある商品だけを表示してください。", code: COLLECTION, expectedOutput: "tea: 3" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="go" title="Go フリースペース"
      description="スライス・構造体・標準入力を使ったコードを試せます。" editor={GoEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
