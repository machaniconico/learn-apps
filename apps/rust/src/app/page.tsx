import Link from "next/link";
import { CATEGORIES } from "@/lib/lessons-data";

const totalLessons = CATEGORIES.reduce((sum, cat) => sum + cat.lessons.length, 0);

const learningPaths = [
  {
    id: "basics",
    name: "Rust基礎・所有権",
    tagline: "メモリ安全なシステム言語の土台を掴む",
    description:
      "変数・不変性・制御構文から、Rust最大の武器である所有権・借用・構造体・enum・Resultによるエラー処理まで段階的に習得します。",
    icon: "🦀",
    gradient: "from-orange-500 to-amber-500",
    borderColor: "border-orange-500/30",
    bgGradient: "from-orange-500/10 to-transparent",
    href: "/learn/basics",
    topics: [
      "変数・不変性・シャドーイング",
      "所有権の3ルールと借用・スライス",
      "構造体・enum・Option / Result",
      "コレクションとイテレータ基礎",
    ],
    code: `fn greet(name: &str) -> String {
    format!("Hello, {}!", name)
}

fn main() {
    let user = String::from("Rustacean");
    println!("{}", greet(&user));
}`,
  },
  {
    id: "advanced",
    name: "トレイト・並行・非同期",
    tagline: "ゼロコスト抽象化と安全な並行処理",
    description:
      "ジェネリクス・トレイト・ライフタイムで堅牢な抽象化を設計し、スマートポインタ・スレッド・async/awaitまで実践的に学びます。",
    icon: "⚡",
    gradient: "from-red-500 to-pink-500",
    borderColor: "border-red-500/30",
    bgGradient: "from-red-500/10 to-transparent",
    href: "/learn/generics-traits",
    topics: [
      "ジェネリクス・トレイト境界・ライフタイム",
      "Iteratorチェーンとゼロコスト抽象化",
      "Box / Rc / Arc / RefCell",
      "スレッド・mpscチャネル・async/await",
    ],
    code: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let count = Arc::new(Mutex::new(0));
    let c = Arc::clone(&count);
    thread::spawn(move || *c.lock().unwrap() += 1)
        .join().unwrap();
    println!("count = {}", *count.lock().unwrap());
}`,
  },
  {
    id: "tauri",
    name: "Tauri v2 フレームワーク",
    tagline: "Web UI × Rustで軽量クロスプラットフォームアプリ",
    description:
      "OS標準WebViewとRustバックエンドを組み合わせるTauri v2のアーキテクチャ、コマンドIPC、状態管理、Capabilities、プラグイン・配布まで体系的に習得します。",
    icon: "🪟",
    gradient: "from-yellow-500 to-orange-500",
    borderColor: "border-yellow-500/30",
    bgGradient: "from-yellow-500/10 to-transparent",
    href: "/learn/tauri",
    topics: [
      "Tauri v2アーキテクチャとプロジェクト構成",
      "#[tauri::command]とフロントエンドinvoke",
      "tauri::State・イベント・Channel通信",
      "Capabilitiesセキュリティとマルチプラットフォーム配布",
    ],
    code: `#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! From Rust.", name)
}

// tauri::Builder::default()
//   .invoke_handler(tauri::generate_handler![greet])`,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8 border-b border-gray-800/60">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm font-semibold mb-6">
            <span>🦀</span>
            <span>Rust &amp; Tauri v2 インタラクティブ学習</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-100 tracking-tight mb-6">
            メモリ安全な
            <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              Rust
            </span>
            と
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Tauri
            </span>
            をマスターしよう
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            所有権・借用・ライフタイムから並行処理、そしてWeb UI×Rustで動作するデスクトップ／モバイルフレームワーク
            <strong className="text-gray-200">Tauri v2</strong>まで、ブラウザ上でRustコードを実行しながら実践的に学べます。
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-10">
            <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-orange-400">{CATEGORIES.length}</div>
              <div className="text-xs text-gray-400 mt-1">カテゴリ</div>
            </div>
            <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">{totalLessons}</div>
              <div className="text-xs text-gray-400 mt-1">レッスン</div>
            </div>
            <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-yellow-400">Tauri v2</div>
              <div className="text-xs text-gray-400 mt-1">フレームワーク対応</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/learn/basics"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 text-gray-950 font-bold px-8 py-3 rounded-lg transition-colors"
            >
              Rust基礎から始める
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/learn/tauri"
              className="inline-flex items-center justify-center gap-2 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 font-semibold px-8 py-3 rounded-lg transition-colors border border-yellow-500/40"
            >
              Tauriフレームワークを学ぶ
            </Link>
            <Link
              href="/freespace"
              className="inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors border border-gray-700"
            >
              フリースペースを試す
            </Link>
          </div>
        </div>
      </section>

      {/* Learning Roadmap */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-100 mb-3">学習ロードマップ</h2>
            <p className="text-gray-400">あなたの目標に合わせて学習パスを選ぼう</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {learningPaths.map((path) => (
              <div
                key={path.id}
                className={`relative flex flex-col rounded-2xl border ${path.borderColor} bg-gradient-to-b ${path.bgGradient} overflow-hidden`}
              >
                <div className="p-6 pb-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{path.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold text-gray-100">{path.name}</h3>
                      <p className={`text-sm bg-gradient-to-r ${path.gradient} bg-clip-text text-transparent font-medium`}>
                        {path.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{path.description}</p>
                </div>

                <div className="px-6 pb-4">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    学べること
                  </h4>
                  <ul className="space-y-1.5">
                    {path.topics.map((topic) => (
                      <li key={topic} className="flex items-center gap-2 text-sm text-gray-300">
                        <svg
                          className="w-3.5 h-3.5 text-orange-500 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-6 pb-4 flex-1">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    コード例
                  </h4>
                  <pre className="bg-gray-950 rounded-lg p-4 text-xs text-gray-300 overflow-x-auto border border-gray-800 font-mono leading-relaxed">
                    <code>{path.code}</code>
                  </pre>
                </div>

                <div className="p-6 pt-2">
                  <Link
                    href={path.href}
                    className={`flex items-center justify-center gap-2 w-full bg-gradient-to-r ${path.gradient} text-white font-semibold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity`}
                  >
                    学習を始める
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Categories Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800/60">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-100 mb-2">全{CATEGORIES.length}カテゴリ一覧</h2>
            <p className="text-gray-400 text-sm">興味のあるトピックから直接学ぶこともできます</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={cat.path}
                className="group bg-gray-900 border border-gray-800 hover:border-orange-500/40 rounded-xl p-5 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-100 group-hover:text-orange-400 transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-xs text-gray-500">{cat.lessons.length}レッスン</span>
                </div>
                <p className="text-xs text-gray-400 line-clamp-2">
                  {cat.lessons.map((l) => l.title).slice(0, 3).join("・")} など
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-br from-orange-500/10 to-amber-600/10 border border-orange-500/20 rounded-2xl p-10">
            <h2 className="text-3xl font-bold text-gray-100 mb-4">準備はできた？</h2>
            <p className="text-gray-400 mb-8">
              まずはRust基礎から始めて、所有権とTauriアプリ開発まで着実にスキルを積み上げましょう。
            </p>
            <Link
              href="/learn/basics"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-gray-950 font-bold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              Rust基礎から始める
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 他のアプリでも学ぼう */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-100 mb-2">他のアプリでも学ぼう</h2>
            <p className="text-gray-400">同じシリーズの学習アプリで他の分野もマスターしよう</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            <a href="https://code-study-7bg.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🌐</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-indigo-400 transition-colors">JS / TS</span>
            </a>
            <a href="https://python-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-green-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🐍</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-green-400 transition-colors">Python</span>
            </a>
            <a href="https://csharp-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-purple-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🔷</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-purple-400 transition-colors">C#</span>
            </a>
            <a href="https://cpp-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-blue-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">⚡</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-blue-400 transition-colors">C++</span>
            </a>
            <a href="https://java-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-orange-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">☕</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-orange-400 transition-colors">Java</span>
            </a>
            <a href="https://go-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-cyan-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🐹</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-cyan-400 transition-colors">Go</span>
            </a>
            <a href="https://ruby-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-red-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">💎</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-red-400 transition-colors">Ruby</span>
            </a>
            <a href="https://c-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-slate-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🔧</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-slate-400 transition-colors">C</span>
            </a>
            <a href="https://swift-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-amber-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🐦</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-amber-400 transition-colors">Swift</span>
            </a>
            <a href="https://kotlin-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-violet-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🟣</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-violet-400 transition-colors">Kotlin</span>
            </a>
            <a href="https://php-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🐘</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-indigo-400 transition-colors">PHP</span>
            </a>
            <a href="https://dart-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-teal-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🎯</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-teal-400 transition-colors">Dart</span>
            </a>
            <a href="https://sql-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-sky-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🗄️</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-sky-400 transition-colors">SQL</span>
            </a>
            <a href="https://engineering-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-emerald-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🛠️</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-emerald-400 transition-colors">エンジニアリング</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
