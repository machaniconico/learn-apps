import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function CoverageQualityLesson() {
  const lessons = getAllLessons("testing-strategy");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-pink-500/20 text-pink-400 text-xs font-semibold px-2 py-1 rounded">テスト戦略 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">カバレッジの正しい使い方</h1>
        <p className="text-gray-400">カバレッジ率が示すものと示さないものを理解し、数値に振り回されないテスト品質の考え方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">カバレッジが示すもの・示さないもの</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-pink-400">カバレッジ(coverage)</strong>とは、
          テスト実行時にソースコードのどれだけの行・分岐が実際に実行されたかを示す指標です。
          ただし「実行された」ことと「正しく検証された」ことは全くの別物です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`function divide(a: number, b: number): number {
  return a / b;
}

// このテストはカバレッジ上は divide() の行を100%通過するが、
// 戻り値を全く検証していないため、バグを何も検出できない
it("divide を呼び出す", () => {
  divide(10, 2); // 実行はされるが結果を確認していない
});`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          このテストは「カバレッジ100%」に貢献しますが、
          <code className="text-pink-400">divide(10, 0)</code>でエラーになるかもしれない不具合も、
          単純な計算間違いも一切検出できません。カバレッジは<strong className="text-pink-400">通過した行の割合</strong>であって、
          <strong className="text-pink-400">アサーション(検証)の質</strong>までは測っていません。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">「カバレッジ100%が目的化する」罠</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          カバレッジ率を評価指標として厳格に運用すると、数値を上げること自体が目的化してしまい、
          本来の目的である「バグを防ぐ」ことから外れてしまうことがあります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">起きがちな問題</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; アサーションのない「実行するだけ」のテストが量産される</li>
              <li>&#8226; カバレッジが低い箇所を無理に削って数値を上げる</li>
              <li>&#8226; 本当にリスクの高いロジックより、簡単にカバーできる行を優先してしまう</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">健全な使い方</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; カバレッジは「テストされていない箇所を見つける」ための地図として使う</li>
              <li>&#8226; ビジネス上重要なロジックを優先してテストする</li>
              <li>&#8226; 数値目標より「変更に自信を持てるか」を判断基準にする</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">実装詳細ではなく振る舞いをテストする</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          カバレッジ稼ぎのために内部のプライベート関数を無理やり公開してテストすると、
          リファクタリングのたびにテストが壊れます。公開インターフェース（外から呼べる関数）を通じて
          振る舞いを検証することで、内部構造を変えてもテストは壊れにくくなります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 悪い例: 内部実装の詳細（プライベートなヘルパー関数）に依存したテスト
import { _internalRoundToTwoDecimals } from "./pricing"; // 本来非公開の関数

it("内部の丸め関数が正しく動く", () => {
  expect(_internalRoundToTwoDecimals(1.005)).toBe(1.01);
});

// 良い例: 公開されたインターフェース経由で振る舞いを検証する
import { calculateFinalPrice } from "./pricing";

it("税込み価格が正しく丸められて返る", () => {
  expect(calculateFinalPrice(1000, 0.1)).toBe(1100);
});`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          後者であれば<code className="text-pink-400">_internalRoundToTwoDecimals</code>の実装方法を変えても、
          外部から見た振る舞いさえ変わらなければテストは壊れません。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-pink-500/10 border border-pink-500/30">
        <h2 className="text-lg font-bold text-pink-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; カバレッジは「実行された割合」であり「正しく検証された」ことは保証しない</li>
          <li>&#8226; カバレッジ100%を目的化すると、意味のないテストが量産される罠がある</li>
          <li>&#8226; カバレッジは「テストの抜け漏れを探す地図」として活用する</li>
          <li>&#8226; 実装詳細ではなく公開インターフェース経由で振る舞いを検証する</li>
        </ul>
      </section>

      <Quiz
        color="pink"
        questions={[
          {
            question: "テストカバレッジが示すものとして正しい理解はどれか？",
            options: [
              "カバレッジが100%であればバグが存在しないことが保証される",
              "カバレッジはテストの実行速度を示す指標である",
              "カバレッジは本番環境での障害発生率と完全に一致する",
              "テスト実行時にコードのどれだけの行・分岐が実行されたかを示すだけで、検証の質までは保証しない",
            ],
            answer: 3,
            explanation: "カバレッジは実行された割合を示すだけで、アサーションの有無や質までは測っていません。",
          },
          {
            question: "「カバレッジ100%が目的化する」ことで起きがちな問題はどれか？",
            options: [
              "アサーションのない、実行するだけの意味の薄いテストが量産される",
              "リファクタリングが不要になる",
              "本番環境のバグが自動的に修正される",
              "テストの実行速度が劇的に向上する",
            ],
            answer: 0,
            explanation: "数値を上げること自体が目的化すると、検証を伴わない形だけのテストが増えてしまうことがあります。",
          },
          {
            question: "テストが「実装詳細」ではなく「振る舞い」を検証すべき理由として適切なものはどれか？",
            options: [
              "振る舞いを検証するテストの方が必ず実行が速いから",
              "公開インターフェース経由で検証すれば、内部構造をリファクタリングしてもテストが壊れにくいから",
              "実装詳細を検証する方がカバレッジ率が上がりやすいから",
              "振る舞いのテストは書く手間がかからないから",
            ],
            answer: 1,
            explanation: "公開インターフェース経由のテストは内部構造の変更に強く、リファクタリングの妨げになりにくいという利点があります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="testing-strategy" lessonId="coverage-quality" color="pink" />
      <LessonNav lessons={lessons} currentId="coverage-quality" basePath="/learn/testing-strategy" color="pink" />
    </div>
  );
}
