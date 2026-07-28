import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { DESKTOP_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "Tauri v2のプロジェクト構成として正しいものはどれ？",
    options: [
      "src/ にWebフロントエンド、src-tauri/ にRustバックエンドを配置する",
      "全てのコードをRustで書く必要がある",
      "全てのコードをJavaScriptで書く必要があり、Rustは使わない",
      "フロントエンドはDartで書く必要がある",
    ],
    answer: 0,
    explanation: "Tauriプロジェクトは通常、Webフロントエンド（src/。React/Vue/Svelte等の任意のフレームワークが使える）とRustバックエンド（src-tauri/）に分かれています。",
  },
  {
    question: "Tauri v2で追加された大きな特徴はどれ？",
    options: [
      "モバイル（iOS/Android）向けのビルドサポート",
      "JavaScriptのサポート廃止",
      "Windows専用化",
      "Rustの廃止",
    ],
    answer: 0,
    explanation: "Tauri v2では、従来のデスクトップ（Windows/macOS/Linux）に加えてiOS/Androidへのビルドもサポートされるようになりました。",
  },
  {
    question: "Tauriアプリのウィンドウ内で表示されるHTML/CSS/JSは、技術的にどう動作している？",
    options: [
      "OSが提供するWebViewコンポーネント上で通常のWebページと同様に動作する",
      "Rustにコンパイルされて実行される",
      "サーバー上でレンダリングされてイメージとして送られる",
      "動作しておらず、静的な画像として表示される",
    ],
    answer: 0,
    explanation: "TauriのウィンドウはOS標準のWebViewをホストしており、その中でHTML/CSS/JSは通常のWebページと同じように動作します（ブラウザの開発者ツールでデバッグも可能です）。",
  },
];

export default function TauriIntroLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400 mb-4">デスクトップ レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Tauri入門</h1>
        <p className="text-gray-400">Tauri v2のアーキテクチャ：WebViewフロントエンド + Rustバックエンド</p>
      </div>

      {/* Tauriとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Tauriとは？</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-indigo-400">Tauri</strong>は、Web技術でフロントエンドを、Rustでバックエンドを書く
          デスクトップ（＋Tauri v2からはモバイルも）アプリフレームワークです。
          OS標準のWebViewを使うため、Electronと比べて<strong className="text-indigo-400">バイナリサイズが小さく、メモリ使用量も少ない</strong>のが特徴です。
        </p>
      </section>

      {/* プロジェクト構成 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">プロジェクト構成</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Tauriプロジェクトは、通常のWebフロントエンドとRustバックエンドの2つのパートに分かれます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`my-tauri-app/
├── src/                    # フロントエンド（React/Vue/Svelte等、自由に選べる）
│   ├── App.tsx
│   └── main.tsx
├── src-tauri/              # Rustバックエンド
│   ├── src/
│   │   └── main.rs
│   ├── capabilities/
│   │   └── default.json   # 権限（Capabilities）の設定
│   ├── Cargo.toml          # Rustの依存関係
│   └── tauri.conf.json     # アプリ設定（ウィンドウサイズなど）
├── package.json            # フロントエンドの依存関係（npm/pnpm）
└── vite.config.ts`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">src/</code>は普段のWeb開発とまったく同じです。
          Reactでも、Vueでも、ビルドツールがHTML/CSS/JSを出力できるものであれば何でも使えます。
        </p>
      </section>

      {/* 基本的なsrc-tauri */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">最小のTauriバックエンド</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Rustのコードを一切書かなくても、フロントエンドをウィンドウに表示するだけなら次の設定で動きます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// src-tauri/src/main.rs
fn main() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("Tauriアプリの起動に失敗しました");
}`}</code>
        </pre>
        <p className="text-gray-500 text-xs font-mono mb-2">src-tauri/tauri.conf.json（抜粋）</p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`{
  "productName": "my-tauri-app",
  "app": {
    "windows": [
      { "title": "My Tauri App", "width": 800, "height": 600 }
    ]
  },
  "build": {
    "frontendDist": "../dist",
    "devUrl": "http://localhost:5173"
  }
}`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          この時点でRustのコードは1行しか書いていませんが、フロントエンド（Vite等でビルドしたSPA）を表示するデスクトップアプリが完成します。
          ネイティブ機能を使いたくなったときに、次のレッスンで学ぶ<strong className="text-indigo-400">コマンド</strong>を追加していきます。
        </p>
      </section>

      {/* クイズ */}
      <section className="mb-10">
        <Quiz questions={quizQuestions} color="indigo" />
      </section>

      {/* まとめ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">まとめ</h2>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li>Tauriは <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">src/</code>（フロントエンド）と<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">src-tauri/</code>（Rustバックエンド）で構成される</li>
          <li>フロントエンドはReact/Vue/Svelteなど任意のWebフレームワークを使える</li>
          <li>OS標準WebViewを利用するため、バイナリサイズとメモリ使用量が抑えられる</li>
          <li>Tauri v2からはデスクトップに加えてiOS/Androidビルドもサポートされている</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="desktop" lessonId="tauri-intro" color="indigo" />
      <LessonNav lessons={DESKTOP_LESSONS} currentId="tauri-intro" basePath="/learn/desktop" color="indigo" />
    </div>
  );
}
