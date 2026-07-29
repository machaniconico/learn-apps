import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function TddBasicsLesson() {
  const lessons = getAllLessons("testing-strategy");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-pink-500/20 text-pink-400 text-xs font-semibold px-2 py-1 rounded">テスト戦略 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">テスト駆動開発(TDD)</h1>
        <p className="text-gray-400">Red・Green・Refactorのサイクルでテストを先に書きながら実装を進めるTDDの基本を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Red-Green-Refactorサイクル</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          TDDは、実装よりも先にテストを書き、以下の3ステップを短いサイクルで繰り返す開発手法です。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-1">1. Red</h3>
            <p className="text-sm text-gray-300">まだ実装していない振る舞いに対して、失敗するテストを書く</p>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-1">2. Green</h3>
            <p className="text-sm text-gray-300">そのテストを通すための最小限の実装を書く（きれいさは後回し）</p>
          </div>
          <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <h3 className="font-semibold text-blue-400 mb-1">3. Refactor</h3>
            <p className="text-sm text-gray-300">テストが通っている状態を保ちながら、コードをきれいに整理する</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">サイクルを実際に回してみる</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「割引後の価格を計算する関数」を例に、1テストずつ縦にスライスして進めます。
          <strong className="text-pink-400">すべてのテストを先に書き切ってから実装する「横スライス」は避け</strong>、
          1つのテスト→1つの実装→リファクタリングを繰り返す「縦スライス」で進めます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// ステップ1 (Red): 最初のテストを書く。実装はまだ無いので失敗する
it("割引がない場合は元の価格をそのまま返す", () => {
  expect(applyDiscount(1000, 0)).toBe(1000);
});

// ステップ1 (Green): テストを通す最小限の実装
function applyDiscount(price, discountRate) {
  return price;
}

// ステップ2 (Red): 次の振る舞いのテストを追加。これは失敗する
it("10%割引の場合は価格の90%を返す", () => {
  expect(applyDiscount(1000, 0.1)).toBe(900);
});

// ステップ2 (Green): 両方のテストを通すために実装を更新
function applyDiscount(price, discountRate) {
  return price * (1 - discountRate);
}

// ステップ3 (Refactor): 通っている状態を保ちながら、
// 例えば負の割引率をガードするなど整理していく`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">TDDの効果と注意点</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-pink-400 mb-2">得られる効果</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; 実装前に「何をもって完了とするか」が明確になる</li>
              <li>&#8226; テストしやすい設計に自然と誘導される</li>
              <li>&#8226; 常にテストが通る状態を保ちながら進められる安心感</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-pink-400 mb-2">注意点</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; Red中はテストを通すこと以外のリファクタリングをしない</li>
              <li>&#8226; まだ実装していない将来の機能のテストを先取りして書かない</li>
              <li>&#8226; すべての開発にTDDが必須というわけではなく、探索的な設計段階では不向きなこともある</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-yellow-500/10 border border-yellow-500/30">
        <p className="text-sm text-yellow-400 font-semibold mb-1">よくある誤解</p>
        <p className="text-sm text-gray-300">
          TDDは「テストを先に全部書いてから実装をまとめて行う」ことではありません。
          横スライスで進めると、実装の都合に合わせたテストになりがちで、
          振る舞いを検証する本来の目的からズレてしまいます。縦スライスで小さく回すのが基本です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-pink-500/10 border border-pink-500/30">
        <h2 className="text-lg font-bold text-pink-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; TDDはRed(失敗)→Green(最小実装)→Refactor(整理)を繰り返す手法</li>
          <li>&#8226; 1テスト→1実装の縦スライスで進め、横スライスは避ける</li>
          <li>&#8226; Red中はリファクタリングせず、まずテストを通すことに集中する</li>
          <li>&#8226; 将来のテストを先取りせず、今必要な振る舞いだけをテストする</li>
        </ul>
      </section>

      <Quiz
        color="pink"
        questions={[
          {
            question: "TDDのRed-Green-Refactorサイクルの正しい順序はどれか？",
            options: [
              "実装を書く → リファクタリングする → テストを書く",
              "コードを整理する → テストを書く → 実装する",
              "失敗するテストを書く → テストを通す最小限の実装をする → コードを整理する",
              "テストとリファクタリングを同時に行い、実装は最後にまとめて書く",
            ],
            answer: 2,
            explanation: "Red(失敗するテスト)→Green(最小実装)→Refactor(整理)の順で短いサイクルを繰り返します。",
          },
          {
            question: "TDDにおいて推奨される進め方はどれか？",
            options: [
              "すべてのテストを先に書き切ってから、まとめて実装する横スライス",
              "1つのテストを書き、それを通す実装をし、整理してから次のテストに進む縦スライス",
              "テストは実装が完成した後にまとめて書く",
              "テストはリリース直前に一括で追加する",
            ],
            answer: 1,
            explanation: "横スライスは実装の形に張り付いたテストになりやすいため、1テスト→1実装を繰り返す縦スライスが推奨されます。",
          },
          {
            question: "Redの状態（テストが失敗している間）に行うべきこととして適切なものはどれか？",
            options: [
              "そのテストを通すことだけに集中し、リファクタリングは後回しにする",
              "コードの大規模なリファクタリングを行う",
              "将来必要になりそうな別の機能のテストを追加で書く",
              "テストを削除して実装を単純化する",
            ],
            answer: 0,
            explanation: "Red中にリファクタリングを混ぜると、何が原因でテストが通らないのか分かりにくくなります。まずGreenにすることに集中します。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="testing-strategy" lessonId="tdd-basics" color="pink" />
      <LessonNav lessons={lessons} currentId="tdd-basics" basePath="/learn/testing-strategy" color="pink" />
    </div>
  );
}
