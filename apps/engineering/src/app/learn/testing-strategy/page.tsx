import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function TestingStrategyLearnPage() {
  const lessons = getAllLessons("testing-strategy");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-pink-400 mb-2">テスト戦略</h1>
        <DifficultyBadge difficulty="intermediate" />
        <p className="text-gray-400 mt-2">
          テストピラミッド・TDD・テストダブル・カバレッジなど、
          自信を持ってリリースし続けるためのテスト戦略の考え方を身につけよう
        </p>
      </div>

      <ProgressBar categoryId="testing-strategy" totalLessons={lessons.length} color="pink" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全{lessons.length}レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/testing-strategy" color="pink" />
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜテスト戦略が必要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「テストを書く」だけでは不十分です。どの種類のテストを、どの粒度で、
          どれくらいの量書くかという<strong className="text-pink-400">戦略</strong>がなければ、
          テストは書くほど遅くなる割に安心感が得られない状態に陥ります。
          正しい戦略は、変更に対する自信を保ちながら開発速度を落とさないことを両立させます。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9989;</div>
            <h3 className="font-semibold text-white mb-1">安心して変更できる</h3>
            <p className="text-sm text-gray-400">既存の振る舞いを壊していないか、テストが即座に教えてくれる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9889;</div>
            <h3 className="font-semibold text-white mb-1">速いフィードバック</h3>
            <p className="text-sm text-gray-400">バグを本番ではなく、コードを書いた直後に発見できる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128221;</div>
            <h3 className="font-semibold text-white mb-1">仕様の記録になる</h3>
            <p className="text-sm text-gray-400">テストコードは「このコードは何をすべきか」の生きたドキュメントになる</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このコースの学習の流れ</h2>
        <div className="space-y-3 text-sm">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="flex gap-3 items-start">
              <span className="w-8 h-8 rounded-lg bg-pink-500/20 text-pink-400 flex items-center justify-center text-sm font-bold shrink-0">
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
          color="pink"
          questions={[
            {
              question: "テストピラミッドが示す望ましいバランスとして適切なものはどれか？",
              options: [
                "E2Eテストを最も多く書き、単体テストは最小限にする",
                "単体テストを土台として最も多く書き、結合テスト・E2Eテストは徐々に数を減らす",
                "結合テストだけを大量に書けば他のテストは不要",
                "すべてのテストを同じ数だけ書く",
              ],
              answer: 1,
              explanation: "テストピラミッドは、実行が速く安定した単体テストを土台に多く配置し、E2Eテストのような重いテストは絞り込むという考え方です。",
            },
            {
              question: "単体テストが検証すべき対象として適切なものはどれか？",
              options: [
                "1つの機能・関数が独立して正しく振る舞うこと",
                "本番のデータベースとの接続が正しく行われること",
                "ブラウザ上でのユーザー操作全体の流れ",
                "サーバーのインフラ構成",
              ],
              answer: 0,
              explanation: "単体テストは他の依存を排除し、1つの機能を独立して検証することが目的です。",
            },
            {
              question: "E2Eテストの主な目的として適切なものはどれか？",
              options: [
                "内部関数の1行1行を検証すること",
                "ユーザー視点でシステム全体が一気通貫で正しく動作することを確認すること",
                "コードのスタイルを統一すること",
                "コンパイル時の型エラーを検出すること",
              ],
              answer: 1,
              explanation: "E2Eテストは実際のユーザー操作をシミュレートし、システム全体が正しく連携して動くかを確認します。",
            },
            {
              question: "TDDのRed-Green-Refactorサイクルの正しい順序はどれか？",
              options: [
                "実装を書く → テストを書く → リファクタリングする",
                "失敗するテストを書く → テストを通す最小限の実装をする → リファクタリングする",
                "リファクタリングする → テストを書く → 実装する",
                "全テストを先に書き切ってから実装をまとめて行う",
              ],
              answer: 1,
              explanation: "TDDはRed(失敗するテスト)→Green(通す実装)→Refactor(整理)の縦スライスを繰り返します。",
            },
            {
              question: "モックとスタブなどのテストダブルを使う主な目的はどれか？",
              options: [
                "本番のデータベースを常に使ってテストの信頼性を上げるため",
                "外部APIやデータベースなどの依存を置き換え、対象コードを独立してテストできるようにするため",
                "テストの実行速度を意図的に遅くするため",
                "テストコードの行数を増やすため",
              ],
              answer: 1,
              explanation: "テストダブルは依存を置き換えることで、対象コードを高速かつ決定的にテストできるようにします。",
            },
            {
              question: "「カバレッジ100%を目指すこと」についての適切な理解はどれか？",
              options: [
                "カバレッジ100%であればバグが存在しないことが保証される",
                "カバレッジは実行された行の割合を示すだけで、アサーションの質までは保証しない",
                "カバレッジは常に最優先で追い求めるべき絶対的な指標である",
                "カバレッジが低いコードは必ず削除すべきである",
              ],
              answer: 1,
              explanation: "カバレッジは「実行されたか」を示すだけで、「正しく検証されたか」は別問題です。数値だけを目的化するのは危険です。",
            },
            {
              question: "テストが実装の詳細ではなく振る舞いを検証すべき理由として適切なものはどれか？",
              options: [
                "実装詳細に依存したテストはリファクタリングのたびに壊れ、変更の妨げになるから",
                "振る舞いを検証すると実行速度が必ず遅くなるから",
                "実装詳細を検証する方がテストの記述が簡単だから",
                "振る舞いのテストはカバレッジに反映されないから",
              ],
              answer: 0,
              explanation: "実装の詳細に依存したテストは、内部構造を変えるだけで壊れてしまい、リファクタリングの妨げになります。公開インターフェース経由で振る舞いを検証することが望ましいです。",
            },
            {
              question: "結合テストが検証する対象として適切なものはどれか？",
              options: [
                "1つの純粋関数の戻り値のみ",
                "複数のモジュール・コンポーネントを組み合わせたときの連携が正しく動作すること",
                "デザインカンプの見た目の一致度",
                "コードのコメント量",
              ],
              answer: 1,
              explanation: "結合テストは、単体では正しくても組み合わせたときに問題が起きないかを確認するためのテストです。",
            },
          ]}
        />
      </section>
    </div>
  );
}
