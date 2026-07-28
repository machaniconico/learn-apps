import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { DESKTOP_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "ElectronがUI描画に使うレンダリングエンジンはどれ？",
    options: ["OS標準のWebView", "アプリに同梱されたChromium", "独自の描画エンジン", "各OSのネイティブUIツールキット"],
    answer: 1,
    explanation: "ElectronはChromiumとNode.jsをアプリにバンドルします。そのためどの環境でも同じレンダリング結果になりますが、配布サイズが大きくなります。",
  },
  {
    question: "Tauriが軽量になる理由の説明として正しいものはどれ？",
    options: [
      "OS標準のWebView（WebView2、WebKit等）を利用し、Chromiumを同梱しないため",
      "TauriはUIを持たないため",
      "Tauriはネイティブアプリではないため",
      "Tauriはインターネット接続が不要だから",
    ],
    answer: 0,
    explanation: "TauriはOSが既に持っているWebViewを再利用するためChromiumの同梱が不要で、バックエンドもRustによる軽量なバイナリになります。",
  },
  {
    question: "「同じWeb技術のフロントエンド」という前提のもと、ElectronとTauriの最大の違いはどれ？",
    options: [
      "バックエンド（システムアクセスを担う層）の実装言語とレンダリングエンジンの調達方法",
      "HTMLが使えるかどうか",
      "CSSが使えるかどうか",
      "どちらもフロントエンドの実装言語が異なる（片方はDart）",
    ],
    answer: 0,
    explanation: "フロントエンドはどちらもWeb技術で書きますが、バックエンドの実装言語（ElectronはNode.js、TauriはRust）とレンダリングエンジンの調達方法（同梱 vs OS標準）が最大の違いです。",
  },
];

export default function DesktopOverviewLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400 mb-4">デスクトップ レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">デスクトップアプリ開発の全体像</h1>
        <p className="text-gray-400">Electron vs Tauriの構造を比較して、それぞれの特徴を理解しよう</p>
      </div>

      {/* 共通の発想 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">共通の発想：Web技術 + ネイティブ層</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ElectronもTauriも、基本的な発想は共通しています。<strong className="text-indigo-400">HTML/CSS/JSでUIを作り</strong>、
          <strong className="text-indigo-400">ファイルシステムやOS機能へのアクセスはネイティブ側の層が担当する</strong>という構造です。
          両者の違いは、この「ネイティブ層」と「UIの描画方法」の実現方式にあります。
        </p>
      </section>

      {/* Electronの構造 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Electronの構造</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-indigo-400">Electron</strong>は、Chromium（Google Chromeのレンダリングエンジン）と
          Node.jsをアプリにまるごと同梱します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// Electronアプリの構造（概念図）
//
// ┌─────────────────────────────────────┐
// │ Electronアプリ（配布物に全て同梱）       │
// │                                       │
// │  ┌───────────────┐  ┌──────────────┐ │
// │  │ Chromium       │  │ Node.js      │ │
// │  │（UIを描画）      │  │（OSアクセス） │ │
// │  └───────────────┘  └──────────────┘ │
// │        ↑ IPCで通信 ↓                  │
// └─────────────────────────────────────┘
//
// メリット: どの環境でも同じレンダリング結果、Node.jsのエコシステムがフルに使える
// デメリット: Chromiumの同梱により配布サイズが大きい（数十〜100MB超）`}</code>
        </pre>
      </section>

      {/* Tauriの構造 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Tauriの構造</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-indigo-400">Tauri</strong>は、Chromiumを同梱せず<strong className="text-indigo-400">OSが既に持っているWebView</strong>
          （WindowsのWebView2、macOSのWKWebView、LinuxのWebKitGTK）を再利用します。バックエンドは<strong className="text-indigo-400">Rust</strong>で実装します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// Tauriアプリの構造（概念図）
//
// ┌─────────────────────────────────────┐
// │ Tauriアプリ（バイナリは比較的小さい）    │
// │                                       │
// │  ┌───────────────┐  ┌──────────────┐ │
// │  │ OS標準WebView   │  │ Rustバイナリ  │ │
// │  │（UIを描画）      │  │（OSアクセス） │ │
// │  └───────────────┘  └──────────────┘ │
// │        ↑ invoke/eventで通信 ↓          │
// └─────────────────────────────────────┘
//
// メリット: バイナリが小さい、メモリ使用量が少ない、Rustによる高い安全性
// デメリット: WebViewの挙動がOSのバージョンに依存する、Rustの学習コスト`}</code>
        </pre>
      </section>

      {/* 比較表 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">構造の比較まとめ</h2>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ========== 比較表 ==========
//
// 項目              | Electron              | Tauri
// -----------------|------------------------|---------------------------
// レンダリング        | 同梱Chromium            | OS標準WebView
// バックエンド言語     | Node.js（JavaScript）    | Rust
// フロントエンド       | HTML/CSS/JS（自由）      | HTML/CSS/JS（自由）
// 典型的な配布サイズ    | 大きい（~50-150MB）      | 小さい（~3-10MB）
// メモリ使用量         | 多め                    | 少なめ
// 開発元              | GitHub発、現在OpenJS財団 | Tauri Foundation（The Commons Conservancy傘下）`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          フロントエンドの書き方はどちらもほぼ同じです。次のレッスンからそれぞれの具体的な使い方を見ていきます。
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
          <li>ElectronもTauriも「Web技術のUI + ネイティブ層」という共通の発想を持つ</li>
          <li>ElectronはChromium+Node.jsを同梱し、どの環境でも同じ挙動だが配布サイズが大きい</li>
          <li>TauriはOS標準WebView+Rustバックエンドで、軽量・省メモリ</li>
          <li>フロントエンドの書き方はどちらもほぼ共通しており、Web開発の知識がそのまま活きる</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="desktop" lessonId="desktop-overview" color="indigo" />
      <LessonNav lessons={DESKTOP_LESSONS} currentId="desktop-overview" basePath="/learn/desktop" color="indigo" />
    </div>
  );
}
