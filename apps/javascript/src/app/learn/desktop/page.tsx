import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { DESKTOP_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "ElectronとTauriに共通する基本構造はどれ？",
    options: [
      "WebView（またはChromium）でフロントエンドを表示し、ネイティブ層とやり取りする構造",
      "どちらもDartでUIを描画する",
      "どちらもブラウザ上でしか動作しない",
      "どちらもネイティブUIコンポーネントを直接使う（Web技術は使わない）",
    ],
    answer: 0,
    explanation: "ElectronもTauriも「Web技術（HTML/CSS/JS）でUIを作り、ネイティブ層とブリッジ経由でやり取りする」という基本構造は共通しています。ネイティブ層の実装（Chromium同梱 vs OS標準WebView + Rust）が大きく異なります。",
  },
  {
    question: "ElectronがアプリごとにChromiumをバンドルする結果として生じる特徴はどれ？",
    options: [
      "アプリのサイズが大きくなりやすい（数十〜100MB超）",
      "アプリのサイズが必ず数KBになる",
      "OSのWebViewバージョンに依存して表示が変わる",
      "Rustのコンパイルが必須になる",
    ],
    answer: 0,
    explanation: "ElectronはアプリごとにChromium＋Node.jsをバンドルするため配布サイズが大きくなりがちです。一方でどの環境でも同じレンダリングエンジンで動くという利点もあります。",
  },
  {
    question: "TauriがElectronと比べて軽量になりやすい主な理由はどれ？",
    options: [
      "Chromiumを同梱せず、OS標準のWebViewを利用し、バックエンドをRustで実装するため",
      "TauriはUIを描画しないから",
      "TauriはJavaScriptを使用しないから",
      "TauriはHTMLをサポートしていないから",
    ],
    answer: 0,
    explanation: "TauriはOS標準のWebView（WebView2、WebKitなど）を利用するためChromiumの同梱が不要で、バックエンドがRustのためバイナリも比較的軽量になります。",
  },
  {
    question: "Tauriのフロントエンド開発で使用する主な言語はどれ？",
    options: ["Rustのみ", "HTML/CSS/JavaScript（またはTypeScript）", "Dartのみ", "Swiftのみ"],
    answer: 1,
    explanation: "Tauriのフロントエンドは通常のWeb技術（React、Vue、Svelte等を含むHTML/CSS/JS）で書きます。Rustはバックエンド（コマンド・システムアクセス）を担当します。",
  },
  {
    question: "Electronのmainプロセスとrendererプロセスの役割の違いとして正しいものはどれ？",
    options: [
      "mainはNode.js APIとOS機能へのフルアクセスを持ち、rendererはUIを描画するがOSアクセスは制限される",
      "mainはUIのみ、rendererはOSアクセスのみを担当する",
      "mainとrendererは全く同じ権限を持つ",
      "rendererプロセスは常に1つのアプリに1つしか存在できない",
    ],
    answer: 0,
    explanation: "Electronのmainプロセスはアプリのライフサイクル管理とNode.js/OS機能へのフルアクセスを持ち、rendererプロセス（各ウィンドウ）はUI描画を担当し、セキュリティ上OS機能への直接アクセスは制限されます。",
  },
  {
    question: "デスクトップアプリの配布において「コード署名」が必要とされる主な理由はどれ？",
    options: [
      "OSやセキュリティソフトに「改ざんされていない・発行元が確認できる」ことを証明するため",
      "アプリのファイルサイズを圧縮するため",
      "多言語対応を自動化するため",
      "アプリの起動速度を上げるため",
    ],
    answer: 0,
    explanation: "コード署名は、配布されるバイナリが改ざんされておらず正当な発行元由来であることを証明する仕組みです。署名がないとOSが警告を出したり実行をブロックしたりします。",
  },
  {
    question: "デスクトップアプリの「自動更新」の仕組みとして一般的なものはどれ？",
    options: [
      "アプリが起動時などに更新サーバーへ問い合わせ、新バージョンがあれば差分やパッケージをダウンロードして適用する",
      "OSが自動的にすべてのアプリを更新してくれる",
      "自動更新は技術的に不可能である",
      "ユーザーが毎回手動でソースコードをコンパイルする",
    ],
    answer: 0,
    explanation: "自動更新は、アプリが定期的または起動時に更新サーバーに問い合わせ、新しいバージョンがあればダウンロード・適用する仕組みです（TauriのUpdater、Electronのelectron-updater等）。",
  },
  {
    question: "新規プロジェクトでElectronとTauriのどちらを選ぶか判断する際の材料として適切なものはどれ？",
    options: [
      "バンドルサイズ・メモリ使用量・Rustの学習コスト・エコシステムの成熟度を総合的に検討する",
      "常にTauriを選ぶべきで例外はない",
      "常にElectronを選ぶべきで例外はない",
      "技術選定に判断基準は不要である",
    ],
    answer: 0,
    explanation: "Tauriは軽量・省メモリだがRustの知識やエコシステムの成熟度で劣る場面もあり、Electronは実績豊富だが配布サイズが大きくなりがちです。プロジェクトの要件に応じた総合判断が必要です。",
  },
];

export default function DesktopLearnPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-indigo-400 mb-2">デスクトップアプリ開発</h1>
        <DifficultyBadge difficulty="intermediate" />
        <p className="text-gray-400">Web技術でWindows・macOS・Linux向けのデスクトップアプリを作ろう</p>
      </div>

      <ProgressBar categoryId="desktop" totalLessons={6} color="indigo" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={DESKTOP_LESSONS} basePath="/learn/desktop" color="indigo" />
      </section>

      {/* デスクトップアプリ開発とは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Web技術によるデスクトップアプリ開発とは？</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          HTML/CSS/JavaScriptの知識があれば、<strong className="text-indigo-400">Electron</strong>や
          <strong className="text-indigo-400">Tauri</strong>を使ってWindows・macOS・Linux向けのネイティブデスクトップアプリを作れます。
          Slack、Visual Studio Code、Discordなど、私たちが日常的に使うアプリの多くがこの方式で作られています。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          このコースでは、実績豊富な<strong className="text-indigo-400">Electron</strong>と、軽量・高速な次世代の選択肢である
          <strong className="text-indigo-400">Tauri v2</strong>の両方を比較しながら学びます。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128187;</div>
            <h3 className="font-semibold text-white mb-1">Web技術の再利用</h3>
            <p className="text-sm text-gray-400">React・Vue・素のJSなど、慣れたUI開発手法をそのまま活かせる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9881;</div>
            <h3 className="font-semibold text-white mb-1">OSネイティブ機能へのアクセス</h3>
            <p className="text-sm text-gray-400">ファイルシステム、通知、システムトレイなどOS固有の機能を利用できる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128230;</div>
            <h3 className="font-semibold text-white mb-1">クロスプラットフォーム配布</h3>
            <p className="text-sm text-gray-400">1つのコードベースで複数OS向けのインストーラーを生成できる</p>
          </div>
        </div>
      </section>

      {/* 基本概念 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">デスクトップアプリ開発の基本概念</h2>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li><code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">WebView</code> — OSが提供するブラウザエンジンでUIを表示する仕組み</li>
          <li><code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">main / renderer</code> — Electronにおけるバックエンド／UIプロセスの分離</li>
          <li><code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">IPC</code> — プロセス間通信。フロントとバックエンドのメッセージのやり取り</li>
          <li><code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">コマンド（Tauri）</code> — フロントエンドからRust関数を呼び出す仕組み</li>
          <li><code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">コード署名・自動更新</code> — 安全な配布と継続的なアップデートの仕組み</li>
        </ul>
      </section>

      {/* 最初のシンプルなデスクトップアプリ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">最もシンプルなデスクトップアプリの構成</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ElectronもTauriも、見た目はいつも通りのHTML/CSS/JSで作ります。以下はどちらのフレームワークにも共通するフロントエンドの例です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<!-- index.html: ElectronでもTauriでも同じように書ける -->
<!DOCTYPE html>
<html lang="ja">
<body>
  <h1>こんにちは、デスクトップアプリ！</h1>
  <button id="greet">挨拶する</button>

  <script>
    document.getElementById("greet").addEventListener("click", () => {
      alert("Web技術でデスクトップアプリが作れます！");
    });
  </script>
</body>
</html>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          各レッスンで、このシンプルな土台の上にネイティブ機能へのアクセス・配布・選定基準を積み上げていきます。
        </p>
      </section>

      {/* クイズ */}
      <section className="mb-10">
        <Quiz questions={quizQuestions} color="indigo" />
      </section>
    </div>
  );
}
