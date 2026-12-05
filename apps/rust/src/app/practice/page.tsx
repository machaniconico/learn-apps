"use client";

import { useState } from "react";
import { RustEditor } from "@/components/rust-editor";

interface Exercise {
  id: string;
  title: string;
  difficulty: "初級" | "中級" | "上級";
  description: string;
  starterCode: string;
  expectedOutput: string;
  hint: string;
}

const EXERCISES: Exercise[] = [
  {
    id: "sum-evens",
    title: "1. 偶数の合計（イテレータ）",
    difficulty: "初級",
    description: "1から20までの整数のうち、偶数だけの合計を出力してください。",
    starterCode: `fn main() {
    let sum: i32 = (1..=20)
        // ここにフィルタを追加
        .sum();
    println!("偶数の合計: {}", sum);
}`,
    expectedOutput: "偶数の合計: 110",
    hint: ".filter(|n| n % 2 == 0) をチェーンすると簡潔に書けます。",
  },
  {
    id: "ownership-borrow",
    title: "2. 借用を使った文字列長カウント",
    difficulty: "初級",
    description: "文字列の所有権を奪わずに文字数を返す関数 `char_count(s: &str) -> usize` を実装してください。",
    starterCode: `fn char_count(s: &str) -> usize {
    // 実装してください
    0
}

fn main() {
    let text = String::from("Rustは安全");
    let len = char_count(&text);
    println!("{} -> {}文字", text, len);
}`,
    expectedOutput: "Rustは安全 -> 7文字",
    hint: "UTF-8の文字数は `s.chars().count()` で取得できます（`s.len()` はバイト数なので注意）。",
  },
  {
    id: "result-parse",
    title: "3. Resultと?演算子による安全な加算",
    difficulty: "中級",
    description: "2つの文字列をi32にパースして合計を返す関数 `add_strs(a: &str, b: &str) -> Result<i32, std::num::ParseIntError>` を完成させてください。",
    starterCode: `use std::num::ParseIntError;

fn add_strs(a: &str, b: &str) -> Result<i32, ParseIntError> {
    // ?演算子を使って実装
    Ok(0)
}

fn main() {
    println!("{:?}", add_strs("15", "27"));
    println!("{}", add_strs("10", "abc").is_err());
}`,
    expectedOutput: `Ok(42)
true`,
    hint: "`let x: i32 = a.parse()?; let y: i32 = b.parse()?; Ok(x + y)` と書きます。",
  },
  {
    id: "tauri-state-sim",
    title: "4. Tauriコマンド風のMutex状態管理",
    difficulty: "上級",
    description: "Tauriの `State<Mutex<AppState>>` と同じ仕組みで、カウンタをインクリメントして新しい値を返す `increment` 関数を完成させてください。",
    starterCode: `use std::sync::Mutex;

struct AppState {
    count: u32,
}

fn increment(state: &Mutex<AppState>) -> u32 {
    // ロックを取得して count を +1 し、新しい値を返す
    0
}

fn main() {
    let state = Mutex::new(AppState { count: 0 });
    println!("{}", increment(&state));
    println!("{}", increment(&state));
    println!("{}", increment(&state));
}`,
    expectedOutput: `1
2
3`,
    hint: "`let mut guard = state.lock().unwrap(); guard.count += 1; guard.count` で排他制御しながら更新できます。",
  },
];

export default function PracticePage() {
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🏋️</span>
            <h1 className="text-3xl font-bold text-gray-100">Rust &amp; Tauri 演習問題</h1>
          </div>
          <p className="text-gray-400">
            実際にコードを書いて実行し、期待する出力と一致するか確認しましょう。
          </p>
        </div>

        <div className="space-y-10">
          {EXERCISES.map((ex) => (
            <section
              key={ex.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="text-xl font-bold text-gray-100">{ex.title}</h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-500/20 text-orange-400 border border-orange-500/30">
                  {ex.difficulty}
                </span>
              </div>
              <p className="text-gray-300 text-sm mb-4">{ex.description}</p>
              <RustEditor
                defaultCode={ex.starterCode}
                expectedOutput={ex.expectedOutput}
                height="240px"
              />
              <div className="mt-4">
                <button
                  onClick={() =>
                    setOpenHints((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                  }
                  className="text-xs text-orange-400 hover:text-orange-300 font-medium"
                >
                  {openHints[ex.id] ? "ヒントを隠す" : "ヒントを見る"}
                </button>
                {openHints[ex.id] && (
                  <p className="mt-2 p-3 bg-gray-950 border border-gray-800 rounded-lg text-xs text-gray-400">
                    {ex.hint}
                  </p>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
