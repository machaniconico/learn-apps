import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function UnitTestingLesson() {
  const lessons = getAllLessons("testing-strategy");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-pink-500/20 text-pink-400 text-xs font-semibold px-2 py-1 rounded">テスト戦略 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">単体テストの設計</h1>
        <p className="text-gray-400">1つの機能を独立して検証する単体テストの書き方と、テストしやすいコードを設計するコツを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">良い単体テストの構造: Arrange-Act-Assert</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          単体テストは<strong className="text-pink-400">準備(Arrange)・実行(Act)・検証(Assert)</strong>の
          3ステップで構成すると読みやすくなります。1つのテストで1つの振る舞いだけを検証することも重要です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`import { describe, it, expect } from "vitest";
import { calculateShippingFee } from "./shipping";

describe("calculateShippingFee", () => {
  it("合計金額が5000円以上なら送料は0円になる", () => {
    // Arrange: 準備
    const orderTotal = 5000;

    // Act: 実行
    const fee = calculateShippingFee(orderTotal);

    // Assert: 検証
    expect(fee).toBe(0);
  });

  it("合計金額が5000円未満なら送料は500円になる", () => {
    const orderTotal = 4999;
    const fee = calculateShippingFee(orderTotal);
    expect(fee).toBe(500);
  });
});`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">テストしやすいコードの条件</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          テストが書きにくい場合、多くはテスト対象のコード自体に問題があります。
          「テストしやすさ」は良い設計のバロメーターでもあります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// before: 現在時刻・グローバル状態に依存していてテストしづらい
function isDiscountActive() {
  const now = new Date(); // テストのたびに結果が変わる
  return now.getHours() >= 20;
}

// after: 依存を引数として渡せるようにする(依存性の注入)
function isDiscountActive(currentDate: Date): boolean {
  return currentDate.getHours() >= 20;
}

// テストコード: 好きな時刻を注入できるので決定的にテストできる
it("20時以降は割引が有効になる", () => {
  const eveningDate = new Date("2026-01-01T20:00:00");
  expect(isDiscountActive(eveningDate)).toBe(true);
});`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          現在時刻・乱数・グローバル変数のような「隠れた入力」を関数の引数として明示することで、
          テストコードから自由にコントロールできるようになります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">境界値・異常系を意識する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          正常系のハッピーパスだけでなく、境界値やエラーケースをテストすることで、
          本番で起きがちな「想定外」を事前に潰せます。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">境界値の例</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; 空配列・空文字列</li>
              <li>&#8226; 0、負の数、最大値</li>
              <li>&#8226; ちょうど閾値と等しい値</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">異常系の例</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; null・undefinedが渡された場合</li>
              <li>&#8226; 想定外の型が渡された場合</li>
              <li>&#8226; 外部APIがエラーを返した場合</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-pink-500/10 border border-pink-500/30">
        <h2 className="text-lg font-bold text-pink-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; Arrange-Act-Assertの構造でテストを読みやすくする</li>
          <li>&#8226; 1つのテストで1つの振る舞いだけを検証する</li>
          <li>&#8226; 現在時刻・乱数などの隠れた入力は引数として明示する（依存性の注入）</li>
          <li>&#8226; 正常系だけでなく境界値・異常系もテストする</li>
        </ul>
      </section>

      <Quiz
        color="pink"
        questions={[
          {
            question: "単体テストの構造として推奨される「Arrange-Act-Assert」の意味として正しいものはどれか？",
            options: [
              "認証・認可・監査の3ステップ",
              "準備・実行・検証の3ステップでテストを構成すること",
              "非同期処理を扱うための3つの関数",
              "リファクタリングの3段階",
            ],
            answer: 1,
            explanation: "Arrange(準備)・Act(実行)・Assert(検証)の順に構成することで、テストの意図が読みやすくなります。",
          },
          {
            question: "現在時刻に依存する関数をテストしやすくする方法として適切なものはどれか？",
            options: [
              "関数内部で `new Date()` を呼び続け、テストのたびに実行時刻を待つ",
              "現在時刻を引数として渡せるようにし、テストから任意の日時を注入できるようにする",
              "テストを諦めて手動確認のみにする",
              "現在時刻に依存する処理は常にモックせず放置する",
            ],
            answer: 1,
            explanation: "現在時刻のような隠れた入力を引数にすることで、テストから決定的な値を注入でき、再現性のあるテストになります。",
          },
          {
            question: "境界値テストの例として適切なものはどれか？",
            options: [
              "常に平均的な値だけを使ってテストする",
              "空配列や0、閾値ちょうどの値など、境界となる値を使ってテストする",
              "テストデータをランダムに毎回変える",
              "境界値のテストは工数がかかるため省略する",
            ],
            answer: 1,
            explanation: "境界値（空・0・閾値ちょうど等）は不具合が起きやすい箇所であり、意図的にテストする価値があります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="testing-strategy" lessonId="unit-testing" color="pink" />
      <LessonNav lessons={lessons} currentId="unit-testing" basePath="/learn/testing-strategy" color="pink" />
    </div>
  );
}
