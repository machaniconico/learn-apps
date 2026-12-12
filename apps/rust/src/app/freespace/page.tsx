import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { RustEditor } from "@/components/rust-editor";

const DEFAULT_CODE = `// Rust フリースペース：FizzBuzz・イテレータ・HashMap
use std::collections::HashMap;

fn main() {
    // FizzBuzz
    println!("=== FizzBuzz (1-20) ===");
    for i in 1..=20 {
        match (i % 3, i % 5) {
            (0, 0) => print!("FizzBuzz "),
            (0, _) => print!("Fizz "),
            (_, 0) => print!("Buzz "),
            _ => print!("{} ", i),
        }
    }
    println!();

    // イテレータチェーン
    println!("\\n=== 偶数の二乗 ===");
    let squares: Vec<i32> = (1..=10)
        .filter(|n| n % 2 == 0)
        .map(|n| n * n)
        .collect();
    println!("{:?}", squares);

    // HashMapによる集計
    println!("\\n=== スコア集計 ===");
    let mut scores = HashMap::new();
    scores.insert("太郎", 85);
    scores.insert("花子", 94);
    scores.insert("次郎", 78);

    if let Some((top_name, top_score)) = scores.iter().max_by_key(|&(_, s)| s) {
        println!("最高得点: {} ({}点)", top_name, top_score);
    }
    let avg = scores.values().sum::<i32>() as f64 / scores.len() as f64;
    println!("平均点: {:.1}", avg);
}
`;

const EXAMPLE = `fn main() {
    let scores = [80, 45, 90, 60];
    let total: i32 = scores.iter().copied().filter(|&score| score >= 60).sum();
    println!("{}", total);
}
`;

const COLLECTION = `use std::collections::BTreeMap;

fn main() {
    let mut counts = BTreeMap::new();
    for item in ["tea", "cake", "tea"] {
        *counts.entry(item).or_insert(0) += 1;
    }
    for (item, count) in counts {
        println!("{}: {}", item, count);
    }
}
`;

const INPUT = `use std::io;

fn main() {
    let mut line = String::new();
    if io::stdin().read_line(&mut line).is_ok() {
        if let Ok(n) = line.trim().parse::<i32>() {
            println!("{}", n * 2);
        }
    }
}
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "イテレータで集計する", code: EXAMPLE },
  { title: "BTreeMap で出現回数を数える", code: COLLECTION },
  { title: "read_line で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "条件に合う件数", description: "60 点以上の合計点を、該当する人数の表示に変えてください。", code: EXAMPLE, expectedOutput: "3" },
  { title: "2 回以上現れる商品", description: "2 回以上現れる商品だけを表示してください。", code: COLLECTION, expectedOutput: "tea: 2" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="rust" title="Rust フリースペース"
      description="イテレータ・所有権・標準入力を使ったコードを試せます。" editor={RustEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
