"use client";

import { useState } from "react";
import Link from "next/link";
import { saveFinalExamScore } from "@/lib/progress";

interface ExamQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    question: "Rustで変数を変更可能（mutable）にするキーワードはどれ？",
    options: ["var", "mut", "let mutable", "ref"],
    answer: 1,
    explanation: "Rustの変数はデフォルトで不変です。`let mut x = 1;` のように `mut` を付けると変更可能になります。",
  },
  {
    question: "所有権のルールとして正しいものはどれ？",
    options: [
      "1つの値に対して複数の所有者が同時に存在できる",
      "所有者がスコープを抜けてもGCが動くまで解放されない",
      "各値には唯一の所有者が存在し、スコープを抜けるとDropされる",
      "ヒープ上の値は常に自動コピーされる",
    ],
    answer: 2,
    explanation: "Rustでは各値に唯一の所有者が存在し、所有者がスコープを抜けると自動的にメモリが解放されます。",
  },
  {
    question: "借用ルールとして正しいものはどれ？",
    options: [
      "可変参照(&mut T)と不変参照(&T)は同時にいくつでも持てる",
      "同じスコープ内で、複数の不変参照または1つの可変参照のどちらかを持てる",
      "不変参照は同時に1つしか作れない",
      "借用すると所有権が移動する",
    ],
    answer: 1,
    explanation: "「複数の不変参照(&T)」または「唯一の可変参照(&mut T)」のどちらか一方のみが許されることで、データ競合をコンパイル時に防ぎます。",
  },
  {
    question: "Rustで値の有無を安全に表現する標準enumは？",
    options: ["Nullable<T>", "Maybe<T>", "Option<T>", "Optional<T>"],
    answer: 2,
    explanation: "`Option<T>` は `Some(T)` と `None` の2つのバリアントを持ち、null参照バグを防ぎます。",
  },
  {
    question: "`Result<T, E>` を返す関数内で `?` 演算子を使ったときの動作は？",
    options: [
      "Errのときにpanic!する",
      "Okなら中身を取り出し、Errなら即座に呼び出し元へErrを返す",
      "Errを無視してデフォルト値を返す",
      "コンパイル時にエラーを消去する",
    ],
    answer: 1,
    explanation: "`?` 演算子は `Ok(v)` なら `v` に評価され、`Err(e)` なら必要に応じて `From` で型変換した上で早期リターンします。",
  },
  {
    question: "複数スレッド間で可変データを安全に共有するRustの定番の組み合わせは？",
    options: ["Rc<RefCell<T>>", "Box<T>", "Arc<Mutex<T>>", "Weak<T>"],
    answer: 2,
    explanation: "`Arc` はスレッド安全な参照カウント、`Mutex` は排他ロックを提供するため、マルチスレッド共有状態には `Arc<Mutex<T>>` を使います。",
  },
  {
    question: "Tauri v2のアーキテクチャの特徴として正しいものは？",
    options: [
      "アプリごとにChromiumバイナリを同梱する",
      "OS標準のWebViewをフロントエンドに使い、RustバックエンドとIPC通信する",
      "フロントエンドも必ずRustのみで書く必要がある",
      "Windows専用フレームワークである",
    ],
    answer: 1,
    explanation: "TauriはOS標準のWebViewを利用するためバイナリサイズとメモリ消費が小さく、フロントエンドはReact/Vue/Svelte等のWeb技術、バックエンドはRustで開発できます。",
  },
  {
    question: "TauriでRust関数をフロントエンドから `invoke()` で呼び出せるようにする属性マクロは？",
    options: ["#[tauri::export]", "#[tauri::command]", "#[tauri::ipc]", "#[tauri::handler]"],
    answer: 1,
    explanation: "`#[tauri::command]` を付けた関数を `tauri::generate_handler![...]` に登録することで、フロントエンドから `invoke()` で呼び出せます。",
  },
  {
    question: "Tauri v2でウィンドウごとに許可するコマンドやプラグイン権限を定義する仕組みは？",
    options: ["Capabilities（capabilities/*.json）", "CORSヘッダのみ", "Cargo.lock", ".envファイル"],
    answer: 0,
    explanation: "Tauri v2では `src-tauri/capabilities/` にJSONファイルで権限（Permissions）を宣言し、最小権限の原則でセキュリティを確保します。",
  },
  {
    question: "Tauri v2のバックエンドで全コマンドから共有する状態を注入するための型は？",
    options: ["tauri::Global<T>", "tauri::State<'_, T>", "tauri::Context<T>", "tauri::Store<T>"],
    answer: 1,
    explanation: "`.manage(...)` で登録した状態は、コマンド関数の引数に `state: tauri::State<'_, T>` を書くことで自動的に注入されます。",
  },
];

export default function FinalExamPage() {
  const [selected, setSelected] = useState<(number | null)[]>(
    Array(EXAM_QUESTIONS.length).fill(null)
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qIdx: number, optIdx: number) => {
    if (submitted) return;
    setSelected((prev) => {
      const next = [...prev];
      next[qIdx] = optIdx;
      return next;
    });
  };

  const handleSubmit = () => {
    if (selected.some((s) => s === null)) return;
    const correct = selected.filter((s, i) => s === EXAM_QUESTIONS[i].answer).length;
    const score = Math.round((correct / EXAM_QUESTIONS.length) * 100);
    saveFinalExamScore(score);
    setSubmitted(true);
  };

  const correctCount = submitted
    ? selected.filter((s, i) => s === EXAM_QUESTIONS[i].answer).length
    : 0;
  const scorePercent = Math.round((correctCount / EXAM_QUESTIONS.length) * 100);

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-100 mb-2">Rust &amp; Tauri 最終試験</h1>
          <p className="text-gray-400">
            全{EXAM_QUESTIONS.length}問。80点以上で修了証明書が発行されます。
          </p>
        </div>

        <div className="space-y-6 mb-8">
          {EXAM_QUESTIONS.map((q, qIdx) => (
            <div key={qIdx} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <p className="font-medium text-gray-100 mb-4">
                <span className="text-orange-400 mr-2">Q{qIdx + 1}.</span>
                {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  let cls = "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700";
                  if (submitted) {
                    if (optIdx === q.answer) {
                      cls = "bg-green-500/20 border-green-500 text-green-300";
                    } else if (selected[qIdx] === optIdx) {
                      cls = "bg-red-500/20 border-red-500 text-red-300";
                    } else {
                      cls = "bg-gray-800/50 border-gray-800 text-gray-500";
                    }
                  } else if (selected[qIdx] === optIdx) {
                    cls = "bg-orange-500/20 border-orange-500 text-orange-300";
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelect(qIdx, optIdx)}
                      disabled={submitted}
                      className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="mt-3 text-xs text-gray-400 bg-gray-950 p-3 rounded-lg border border-gray-800">
                  解説: {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected.some((s) => s === null)}
            className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:bg-gray-800 disabled:text-gray-500 text-white font-bold transition-colors"
          >
            {selected.some((s) => s === null)
              ? `あと${selected.filter((s) => s === null).length}問回答してください`
              : "採点する"}
          </button>
        ) : (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center space-y-4">
            <p className="text-4xl font-extrabold text-orange-400">{scorePercent}点</p>
            <p className="text-gray-300">
              {EXAM_QUESTIONS.length}問中 {correctCount}問正解
              {scorePercent >= 80 ? " — 合格おめでとうございます！" : " — 80点以上で合格です。"}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {scorePercent >= 80 && (
                <Link
                  href="/certificate"
                  className="px-6 py-2.5 bg-orange-500 hover:bg-orange-400 text-gray-950 font-bold rounded-lg"
                >
                  修了証明書を見る
                </Link>
              )}
              <button
                onClick={() => {
                  setSelected(Array(EXAM_QUESTIONS.length).fill(null));
                  setSubmitted(false);
                }}
                className="px-6 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold rounded-lg"
              >
                もう一度受験する
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
