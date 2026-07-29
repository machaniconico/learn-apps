import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "モノリスの特徴として正しいものはどれか？",
    options: [
      "機能ごとに別々のプロセス・別々のデプロイ単位で構成される",
      "すべての機能が1つのコードベース・1つのデプロイ単位にまとまっている",
      "サービス間の通信は必ずネットワーク越しに行われる",
      "モノリスは常に保守性が低い構成である",
    ],
    answer: 1,
    explanation: "モノリスは複数の機能が1つのアプリケーション・1つのデプロイ単位としてまとまっている構成です。内部でモジュールを分けることは可能で、必ずしも保守性が低いわけではありません。",
  },
  {
    question: "マイクロサービス化によって新たに引き受けることになる代償として適切なものはどれか？",
    options: [
      "コードの行数が必ず減る",
      "サービス間通信の失敗やレイテンシ、分散トランザクション、運用対象の増加といった分散システム特有の複雑さ",
      "テストや監視がまったく不要になる",
      "デプロイの単位が1つだけになり管理が単純化される",
    ],
    answer: 1,
    explanation: "マイクロサービスは独立デプロイ・独立スケールという利点と引き換えに、ネットワーク越しの通信障害への対処、分散トレーシング、サービスごとの運用コストの増加という代償を伴います。",
  },
  {
    question: "運用体制がまだ小規模なチームが将来の分割に備える現実的な選択肢として適切なものはどれか？",
    options: [
      "運用体制に関わらず即座にすべての機能をマイクロサービス化する",
      "モノリス内部でモジュールの境界を明確にした「モジュラーモノリス」を維持し、必要になった機能から段階的に切り出す",
      "モジュールの境界を一切意識せず、すべてのコードを1つの巨大な関数にまとめる",
      "将来のことは考えず、常に現状維持のみを選択する",
    ],
    answer: 1,
    explanation: "運用ノウハウが十分でない段階では、モジュール境界を明確にしたモジュラーモノリスを維持し、必要性が高まった機能から段階的にサービスとして切り出すのが現実的なアプローチです。",
  },
];

export default function MonolithMicroservicesLesson() {
  const lessons = getAllLessons("architecture");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 mb-4">
          アーキテクチャ レッスン3
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">モノリスとマイクロサービス</h1>
        <p className="text-gray-400">
          単一デプロイ単位のモノリスと、サービス単位で分割するマイクロサービスそれぞれの利点とトレードオフを学ぶ
        </p>
      </div>

      {/* 構造比較 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">構造の違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          モノリスは1つのデプロイ単位にすべての機能を含み、マイクロサービスは機能ごとに独立したサービス・
          独立したデプロイ単位に分割します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`Monolith (単一デプロイ単位)
+---------------------------------------------+
|  Order Module | Payment Module | User Module |
|            (1つのプロセス / 1つのDB)          |
+---------------------------------------------+

Microservices (機能ごとに独立したサービス)
+----------------+   +----------------+   +----------------+
|  Order Service |   | Payment Service|   |  User Service  |
|  (own process) |   |  (own process) |   |  (own process) |
|    own DB      |   |     own DB     |   |     own DB     |
+----------------+   +----------------+   +----------------+
        |                     |                    |
        +---------- network calls (API/queue) -----+`}</code>
        </pre>
      </section>

      {/* モノリスの利点と課題 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">モノリスの利点と課題</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">利点</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 1つのコードベースで開発・デバッグ・デプロイが完結する</li>
              <li>&#8226; プロセス内の関数呼び出しなので通信の信頼性・レイテンシを気にしなくてよい</li>
              <li>&#8226; トランザクション管理がシンプル(単一DBで完結しやすい)</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-rose-400 mb-2">課題</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 規模が大きくなるとビルド・テスト・デプロイの時間が伸びる</li>
              <li>&#8226; 一部機能だけを独立してスケールさせることが難しい</li>
              <li>&#8226; モジュール境界が曖昧だと変更の影響範囲が読みにくくなる</li>
            </ul>
          </div>
        </div>
      </section>

      {/* マイクロサービスの利点と課題 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">マイクロサービスの利点と課題</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          マイクロサービスは「善」ではなく、独立性と引き換えに分散システムの複雑さを引き受けるという
          <strong className="text-purple-400">トレードオフ</strong>として理解する必要があります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">利点</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; サービスごとに独立してデプロイ・スケールできる</li>
              <li>&#8226; チームごとに担当サービスの技術選定や開発速度の裁量を持ちやすい</li>
              <li>&#8226; 障害の影響を一部のサービスに限定しやすい(適切に設計すれば)</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-rose-400 mb-2">課題(必ず伴う代償)</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; ネットワーク越しの通信は失敗しうる(タイムアウト・部分的な障害への対処が必須)</li>
              <li>&#8226; サービスをまたぐトランザクションの整合性を保つのが難しい</li>
              <li>&#8226; 監視・ログ・デプロイパイプラインなど運用対象が人数分以上に増える</li>
              <li>&#8226; どこで何が起きたか追うための分散トレーシングが必要になる</li>
            </ul>
          </div>
        </div>
      </section>

      {/* どちらを選ぶか */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">どちらを選ぶか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          判断基準は「流行しているかどうか」ではなく、チームの運用体制とサービス分割によって得られる利点が
          釣り合っているかどうかです。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-purple-400 font-bold shrink-0 w-40">小〜中規模チーム</span>
            <p className="text-gray-300 text-sm">モジュール境界を明確にした「モジュラーモノリス」から始め、運用ノウハウを蓄積する</p>
          </div>
          <div className="flex gap-3 items-start p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-purple-400 font-bold shrink-0 w-40">分割の判断基準</span>
            <p className="text-gray-300 text-sm">他機能との依存が少なく、独立したスケール・デプロイの必要性が高い機能から段階的に切り出す</p>
          </div>
          <div className="flex gap-3 items-start p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-purple-400 font-bold shrink-0 w-40">複数チーム・大規模組織</span>
            <p className="text-gray-300 text-sm">チームの自律性やデプロイ頻度の違いが大きい場合、分割の恩恵が代償を上回りやすい</p>
          </div>
        </div>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-purple-500/10 border border-purple-500/30">
        <h2 className="text-lg font-bold text-purple-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>モノリスは単一デプロイ単位でシンプルだが、規模が大きくなるとビルド・スケールの柔軟性に限界が出る</li>
          <li>マイクロサービスは独立性という利点と引き換えに、分散システムの複雑さ・運用コストという代償を伴う</li>
          <li>「分割可能なモノリス」を経由し、依存が少なくスケールの必要性が高い機能から段階的に切り出すのが現実的</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="purple" />
      </section>

      <LessonCompleteButton categoryId="architecture" lessonId="monolith-microservices" color="purple" />
      <LessonNav lessons={lessons} currentId="monolith-microservices" basePath="/learn/architecture" color="purple" />
    </div>
  );
}
