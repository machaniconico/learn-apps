import { RustEditor } from "@/components/rust-editor";

const DEFAULT_CODE = `// Rust フリースペース — FizzBuzz・イテレータ・HashMap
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

export default function FreespacePage() {
  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🦀</span>
            <h1 className="text-3xl font-bold text-gray-100">Rustフリースペース</h1>
          </div>
          <p className="text-gray-400 text-lg">
            Rustコードを自由に書いてコンパイル・実行できるフリースペースです
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <span className="text-orange-400">✓</span> ブラウザ上で動作（インストール不要）
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <span className="text-orange-400">✓</span> Ctrl+Enter で実行
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <span className="text-orange-400">✓</span> 所有権・借用エラーの日本語ヒント対応
            </div>
          </div>
        </div>

        <RustEditor defaultCode={DEFAULT_CODE} height="480px" />
      </div>
    </div>
  );
}
