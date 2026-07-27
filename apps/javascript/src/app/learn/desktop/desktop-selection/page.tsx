import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { DESKTOP_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "Tauriのセキュリティモデルの特徴として正しいものはどれ？",
    options: [
      "コマンドごとに許可（Allowlist/Capabilities）を明示的に設定する必要がある",
      "全てのRust関数がデフォルトで無制限に公開される",
      "セキュリティ機能は一切提供されない",
      "フロントエンドから任意のシステムコールが常に可能",
    ],
    answer: 0,
    explanation: "Tauriは「Capabilities」という仕組みで、どのウィンドウ・どのコマンドに何の権限を許可するかを設定ファイルで明示する必要があり、最小権限の原則に沿った設計になっています。",
  },
  {
    question: "Electronの豊富な実績・エコシステムが有利に働く場面として適切なものはどれ？",
    options: [
      "枯れた大規模コミュニティのnpmパッケージや事例を多く参照したい場合",
      "アプリのファイルサイズを最小化したい場合のみ",
      "Rustの型安全性を最優先したい場合",
      "モバイル版を主軸に開発したい場合",
    ],
    answer: 0,
    explanation: "Electronは長年の実績があり、大規模なnpmエコシステムや先行事例が豊富です。バンドルサイズより開発速度・情報量を優先する場合に有利です。",
  },
  {
    question: "新規のデスクトップアプリで、配布サイズとメモリ効率を最優先しつつRustの学習コストを許容できるチームに向いている選択はどれ？",
    options: ["Electron", "Tauri", "どちらでも変わらない", "どちらも不適切"],
    answer: 1,
    explanation: "Tauriは軽量バイナリ・低メモリ使用量が強みですが、バックエンドをRustで書く必要があるため、Rustの学習コストを許容できるチームに向いています。",
  },
];

export default function DesktopSelectionLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400 mb-4">デスクトップ レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">フレームワークの選定基準</h1>
        <p className="text-gray-400">バンドルサイズ・セキュリティ・エコシステムの観点からElectronとTauriを選び分けよう</p>
      </div>

      {/* バンドルサイズとメモリ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">バンドルサイズとメモリ使用量</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          最も分かりやすい違いは配布サイズです。ElectronはChromiumを同梱するため数十MB〜100MB超になりがちですが、
          TauriはOS標準WebViewを利用するため一般的に数MB〜十数MB程度に収まります。
          メモリ使用量も同様の傾向があり、同時に多くのウィンドウ・タブを開くようなアプリではこの差が体感しやすくなります。
        </p>
      </section>

      {/* セキュリティモデル */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">セキュリティモデルの違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Tauriは設計思想として<strong className="text-indigo-400">最小権限の原則</strong>を重視しており、
          Capabilities（能力）という仕組みで「どのウィンドウが、どのコマンドを、どの範囲で呼べるか」を設定ファイルで明示します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// Tauri v2: src-tauri/capabilities/default.json（抜粋）
{
  "identifier": "default",
  "windows": ["main"],
  "permissions": [
    "core:default",
    "fs:allow-read-text-file",   // ファイル読み込みだけを個別に許可
    "dialog:allow-open"
  ]
}

// 明示的に許可していないAPIは呼び出せない（デフォルト拒否）`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mb-4 mt-4">
          Electronも<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">contextIsolation</code>や
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">sandbox</code>などのセキュリティ機能を提供していますが、
          rendererに公開するAPIの範囲は開発者がpreloadスクリプトで自主的に絞り込む設計です。
        </p>
      </section>

      {/* エコシステムと実績 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">エコシステムと実績</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Electronは2013年から続く実績があり、Visual Studio Code・Slack・Discordなど大規模プロダクションでの採用事例が豊富です。
          Tauriは比較的新しいプロジェクトですが、Rustエコシステムの成熟とともに急速に採用が広がっています。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ========== 選定の目安 ==========
//
// 項目             | Electron                  | Tauri
// ----------------|----------------------------|---------------------------
// 配布サイズ         | 大きい                     | 小さい
// メモリ使用量        | 多い                       | 少ない
// セキュリティ設計     | 開発者が自主的に絞り込む       | Capabilitiesで明示的に制限
// 学習コスト          | JS/TSのみで完結しやすい        | Rustの習得が必要
// 実績・情報量        | 非常に豊富                  | 発展途上だが急速に成長中
// エコシステムの厚み    | npmの巨大な資産がそのまま使える | フロントはnpm、バックはcrates.io
//
// Electronを選ぶ場面：
// - チームがRustを書けない/学習コストを避けたい
// - 実績・情報量の多さを優先し、リスクを抑えたい
// - 既存のElectron資産・ノウハウがある
//
// Tauriを選ぶ場面：
// - 配布サイズ・メモリ効率を重視する
// - Rustを書ける、または学習コストを許容できる
// - セキュリティ設計を仕組みで担保したい`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          「Web技術でデスクトップアプリを作れる」という共通点を活かしつつ、
          プロジェクトの制約（チームのスキル、配布サイズ要件、セキュリティ要件）に応じて選定するのが実務的なアプローチです。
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
          <li>バンドルサイズ・メモリ効率はTauriが優位、実績・情報量はElectronが優位になりやすい</li>
          <li>Tauriは Capabilities で明示的な最小権限のセキュリティモデルを提供する</li>
          <li>Tauriを選ぶにはRustの学習コストを許容できるかが判断ポイントになる</li>
          <li>技術選定はチームのスキルセット・配布要件・セキュリティ要件を総合して判断する</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="desktop" lessonId="desktop-selection" color="indigo" />
      <LessonNav lessons={DESKTOP_LESSONS} currentId="desktop-selection" basePath="/learn/desktop" color="indigo" />
    </div>
  );
}
