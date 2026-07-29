import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function LegacyCodeLesson() {
  const lessons = getAllLessons("maintenance");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-400 mb-4">保守 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">レガシーコード改善</h1>
        <p className="text-gray-400">
          仕様が失われたレガシーコードに安全にテストを追加し、少しずつ改善していくアプローチを学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">レガシーコードとは何か</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「レガシーコード」と聞くと単に古いコードを思い浮かべがちですが、ソフトウェア工学者の
          Michael Feathersは著書『Working Effectively with Legacy Code』の中で、
          <strong className="text-yellow-400">「レガシーコードとはテストのないコードである」</strong>
          と定義しました。書かれてから日が浅くても、テストがなく安全に変更できないコードはレガシーコードと言えます。
        </p>
        <p className="text-gray-300 leading-relaxed">
          テストがないコードの本質的な問題は、「このコードを変更しても既存の動作が壊れていないか」を
          機械的に確認する手段がないことです。そのため変更のたびに手動での動作確認に頼るしかなく、
          変更に対して臆病にならざるを得ません。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">安全網を作る: 特性テスト(Characterization Test)</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          仕様書が失われていたり、そもそも仕様通りに動いているか誰も断言できないコードに対しては、
          「正しい動作」を新たに定義するのではなく、
          <strong className="text-yellow-400">現在の実際の振る舞いをそのまま記録するテスト</strong>
          (特性テスト)を先に書きます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`// 特性テストの考え方
// 「この関数は正しいはず」ではなく「今こう動いている」を記録する

test("calculateDiscount: 現状の挙動を記録する", () => {
  // 既存コードに様々な入力を与え、現状の出力をそのままテストとして固定する
  expect(calculateDiscount({ amount: 10000, memberYears: 3 })).toBe(1000);
  expect(calculateDiscount({ amount: 10000, memberYears: 0 })).toBe(0);
  expect(calculateDiscount({ amount: -500, memberYears: 3 })).toBe(0); // 一見バグに見える挙動も一旦そのまま記録
});`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">一見おかしな挙動もまず記録する</p>
          <p className="text-sm text-gray-300">
            特性テストの段階では、「バグに見える挙動」も含めていったんそのまま固定します。
            それが意図した仕様なのかバグなのかの判断は、安全網ができてから関係者と確認し、
            必要であれば別途修正します。安全網がないまま「正しさ」を推測して書き換えるのは危険です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">少しずつ改善する: ボーイスカウトルールとストラングラーパターン</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          レガシーコード全体を一気に書き直そうとすると、期間もリスクも膨らみます。
          代わりに次の2つの考え方で、少しずつ改善を進めます。
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-yellow-400 mb-1">ボーイスカウトルール</h3>
            <p className="text-sm text-gray-400">
              「来た時よりも少しきれいにして帰る」という原則。ある機能を変更するついでに、
              その周辺のテストや可読性を少しずつ改善していく。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-yellow-400 mb-1">ストラングラーパターン</h3>
            <p className="text-sm text-gray-400">
              古いシステムを一度に置き換えるのではなく、新しい実装を古い実装の隣に少しずつ作り、
              機能単位で新実装へ切り替えていくことで、最終的に古い実装を安全に取り除く手法。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">安全なリファクタリングの規律</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          安全網ができた後の改善作業では、以下の規律を守ることでリスクを抑えられます。
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>一度に複数の変更を混ぜず、小さなステップに分けて進める</li>
          <li>各ステップの後にテストを実行し、振る舞いが変わっていないことを確認してからコミットする</li>
          <li>「振る舞いを変えないリファクタリング」と「振る舞いを変える機能追加・バグ修正」を同じコミットに混ぜない</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-yellow-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>レガシーコードとは「古いコード」ではなく「テストがなく安全に変更できないコード」</li>
          <li>手を入れる前に、現状の振る舞いをそのまま記録する特性テストで安全網を作る</li>
          <li>一気に書き直さず、ボーイスカウトルールやストラングラーパターンで少しずつ改善する</li>
          <li>小さなステップとテストの確認を繰り返し、リファクタリングと機能変更を混ぜない</li>
        </ul>
      </section>

      <Quiz
        color="yellow"
        questions={[
          {
            question: "Michael Feathersが提示したレガシーコードの定義として正しいものはどれか？",
            options: [
              "5年以上前に書かれたコード",
              "テストのないコード",
              "コメントが一切ないコード",
              "レビューを受けていないコード",
            ],
            answer: 1,
            explanation: "Feathersは「レガシーコードとはテストのないコードである」と定義しました。書かれた時期ではなく、安全に変更できる仕組みの有無が本質とされています。",
          },
          {
            question: "特性テスト(characterization test)の書き方として正しいものはどれか？",
            options: [
              "仕様書に書かれているべき正しい動作を新たに定義してテストにする",
              "現在実際に動いている振る舞いを、一見おかしく見えるものも含めていったんそのまま記録する",
              "テストは書かず、目視での動作確認だけで済ませる",
              "バグに見える挙動は事前にすべて修正してからテストを書く",
            ],
            answer: 1,
            explanation: "特性テストは「正しいはずの動作」ではなく「現状の実際の振る舞い」を記録するテストです。安全網ができてから、バグかどうかの判断は別途行います。",
          },
          {
            question: "レガシーコードを改善する際の進め方として適切なものはどれか？",
            options: [
              "安全網がない状態でも、いきなり内部構造を全面的に書き直す",
              "小さなステップに分け、各ステップ後にテストで振る舞いを確認しながら進める",
              "リファクタリングと機能追加・バグ修正を1つのコミットにまとめて効率化する",
              "改善は一度に完了させ、途中でコミットは行わない",
            ],
            answer: 1,
            explanation: "小さなステップに分割し、各ステップでテストにより振る舞いの維持を確認しながら進めることが、レガシーコード改善のリスクを抑える基本です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="maintenance" lessonId="legacy-code" color="yellow" />
      <LessonNav lessons={lessons} currentId="legacy-code" basePath="/learn/maintenance" color="yellow" />
    </div>
  );
}
