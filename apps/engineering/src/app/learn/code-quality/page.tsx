import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function CodeQualityLearnPage() {
  const lessons = getAllLessons("code-quality");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-blue-400 mb-2">コード品質</h1>
        <DifficultyBadge difficulty="intermediate" />
        <p className="text-gray-400 mt-2">
          レビュー・命名・リファクタリング・静的解析・ドキュメンテーションなど、
          コードの読みやすさと保守性を高める実践的な技術を身につけよう
        </p>
      </div>

      <ProgressBar categoryId="code-quality" totalLessons={lessons.length} color="blue" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全{lessons.length}レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/code-quality" color="blue" />
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜコード品質が重要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コードは書く時間よりも<strong className="text-blue-400">読まれる時間の方が圧倒的に長い</strong>と言われます。
          今日の自分が書いたコードは、半年後の自分や他のメンバーが読んで理解し、変更を加えることになります。
          コード品質への投資は、将来の変更コストを下げるための最も費用対効果の高い活動の1つです。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128065;</div>
            <h3 className="font-semibold text-white mb-1">可読性</h3>
            <p className="text-sm text-gray-400">読み手が意図を素早く理解できるコードは、レビューもデバッグも速くなる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128295;</div>
            <h3 className="font-semibold text-white mb-1">保守性</h3>
            <p className="text-sm text-gray-400">変更に強い構造は、機能追加やバグ修正のたびの恐怖心を減らす</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#129504;</div>
            <h3 className="font-semibold text-white mb-1">チームの資産</h3>
            <p className="text-sm text-gray-400">個人の感覚ではなく、チーム共通の基準としてコード品質を扱う</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このコースの学習の流れ</h2>
        <div className="space-y-3 text-sm">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="flex gap-3 items-start">
              <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">
                {lesson.order}
              </span>
              <div>
                <p className="text-white font-semibold">{lesson.title}</p>
                <p className="text-gray-400">{lesson.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4">総合確認クイズ</h2>
        <Quiz
          color="blue"
          questions={[
            {
              question: "コードレビューの本質的な目的として最も適切なものはどれか？",
              options: [
                "コミット数を増やすこと",
                "バグの早期発見と知識共有を通じてチーム全体のコード品質を高めること",
                "書いた人の能力を採点すること",
                "レビュアーの好みにコードを合わせさせること",
              ],
              answer: 1,
              explanation: "コードレビューは個人の採点ではなく、品質向上と知識共有をチームで実現するためのプロセスです。",
            },
            {
              question: "良い変数名・関数名が満たすべき条件として適切なものはどれか？",
              options: [
                "できるだけ短く、意味が推測できなくてもよい",
                "略語を多用してタイプ数を減らすこと",
                "何をするか・何を表すかが名前から読み取れること",
                "汎用的な名前(data, tmp, obj)を優先すること",
              ],
              answer: 2,
              explanation: "名前は「見ただけで意図が分かる」ことが最優先です。短さよりも明確さを優先します。",
            },
            {
              question: "リファクタリングの定義として正しいものはどれか？",
              options: [
                "テストを削除して実装をシンプルにすること",
                "新機能を追加しながらコードを整理すること",
                "バグを修正しながらコードを書き直すこと",
                "外部から見た振る舞いを変えずに内部構造を改善すること",
              ],
              answer: 3,
              explanation: "リファクタリングは振る舞いを変えないことが前提です。振る舞いが変わる場合はそれは機能変更であり別の作業です。",
            },
            {
              question: "「長いメソッド」「重複コード」「巨大なクラス」などを指す言葉はどれか？",
              options: ["デザインパターン", "テクニカルライティング", "コードスメル", "カバレッジ"],
              answer: 2,
              explanation: "コードスメルは、バグではないものの設計上の問題を示唆する兆候のことです。",
            },
            {
              question: "静的解析ツール(リンター)の役割として最も適切なものはどれか？",
              options: [
                "コードを実行せずに構文・スタイル・潜在的なバグパターンを検出する",
                "テストカバレッジを100%に自動で引き上げる",
                "コードを実行してパフォーマンスを測定する",
                "本番環境へのデプロイを自動化する",
              ],
              answer: 0,
              explanation: "静的解析はコードを実行せずにソースコードそのものを解析し、問題を早期に検出します。",
            },
            {
              question: "READMEに書くべき内容として最も適切なものはどれか？",
              options: [
                "開発者個人の日記",
                "すべての関数の実装詳細を1行ずつ解説する",
                "過去のバグ修正履歴をすべて列挙する",
                "プロジェクトの概要・セットアップ手順・使い方など、初めて触る人が必要とする情報",
              ],
              answer: 3,
              explanation: "READMEは「初めてこのプロジェクトに触れる人」が迷わず始められるための入り口となる情報を書きます。",
            },
            {
              question: "コードレビューでApprove(承認)を出す際の考え方として適切なものはどれか？",
              options: [
                "「十分に良い」状態であれば、軽微な改善提案はコメントに留めて承認する",
                "完璧でなければ絶対に承認しない",
                "承認は形式的なものなのでコードを読まずに行う",
                "レビュアーの好みに完全に一致するまで却下し続ける",
              ],
              answer: 0,
              explanation: "完璧主義でレビューを止め続けるとチームの生産性が落ちます。致命的な問題がなければ「十分に良い」で承認するのが実務的です。",
            },
            {
              question: "DRY原則(Don't Repeat Yourself)が推奨することはどれか？",
              options: [
                "同じ知識・ロジックをシステム内で重複させず、一箇所にまとめること",
                "コメントを一切書かないこと",
                "すべての関数を1つのファイルにまとめること",
                "同じロジックをコピー&ペーストして手早く実装すること",
              ],
              answer: 0,
              explanation: "DRYは「同じ知識を複数箇所に重複させない」という原則で、変更時の修正漏れを防ぎます。",
            },
          ]}
        />
      </section>
    </div>
  );
}
