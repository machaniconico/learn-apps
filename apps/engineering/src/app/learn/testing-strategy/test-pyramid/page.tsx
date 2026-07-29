import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function TestPyramidLesson() {
  const lessons = getAllLessons("testing-strategy");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-pink-500/20 text-pink-400 text-xs font-semibold px-2 py-1 rounded">テスト戦略 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">テストピラミッド</h1>
        <p className="text-gray-400">単体テスト・結合テスト・E2Eテストのバランスを示すテストピラミッドの考え方と、その意義を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">テストピラミッドとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          テストピラミッドは、テストの種類ごとに「どれくらいの数を書くべきか」を示す考え方です。
          下に行くほど実行が速く安定していて数を多く書き、上に行くほど実行が遅く壊れやすいため数を絞ります。
        </p>
        <div className="flex flex-col items-center gap-2 py-4">
          <div className="w-40 py-3 rounded-lg bg-pink-500/20 border border-pink-500/40 text-center text-sm text-pink-300 font-semibold">
            E2E テスト（少数）
          </div>
          <div className="w-64 py-3 rounded-lg bg-pink-500/15 border border-pink-500/30 text-center text-sm text-pink-300 font-semibold">
            結合テスト（中程度）
          </div>
          <div className="w-96 py-3 rounded-lg bg-pink-500/10 border border-pink-500/20 text-center text-sm text-pink-300 font-semibold">
            単体テスト（最多）
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed">
          もし逆三角形（E2Eばかり多い「アイスクリームコーン型」）になっていると、
          テスト全体の実行が遅くなり、失敗原因の特定にも時間がかかるようになります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">各層の役割と特徴</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">単体テスト（Unit Test）</h3>
            <p className="text-gray-300 text-sm">
              1つの関数・クラスを他の依存から切り離して検証する。実行時間はミリ秒単位。
              失敗した場合、原因箇所がほぼ一意に特定できる。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">結合テスト（Integration Test）</h3>
            <p className="text-gray-300 text-sm">
              複数のモジュール、あるいはDBやAPIなど実際の依存を組み合わせて連携を確認する。
              単体では見つからない「境界の不整合」を検出できる。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">E2Eテスト（End-to-End Test）</h3>
            <p className="text-gray-300 text-sm">
              実際のブラウザ操作などユーザー視点でシステム全体を通しで検証する。
              最も現実に近いが、実行が遅く、環境要因でフレーキー（不安定）になりやすい。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜバランスが大切なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          E2Eテストだけに頼ると、1つのバグを特定するのに広い範囲を疑わなければならず、
          テストスイート全体の実行にも時間がかかります。一方で単体テストだけでは、
          モジュール間の連携部分に潜むバグを見逃す可能性があります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">逆三角形になった場合の問題</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; テストスイート全体の実行に数十分〜数時間かかる</li>
              <li>&#8226; 失敗時にどのモジュールが原因か特定しづらい</li>
              <li>&#8226; 環境依存でフレーキーになりやすく、信頼を失う</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">ピラミッド型を保つ利点</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; 大半のバグを高速な単体テストで即座に発見できる</li>
              <li>&#8226; E2Eは主要なユーザーフローに絞ることで安定運用できる</li>
              <li>&#8226; 開発速度とテストの信頼性を両立できる</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-pink-500/10 border border-pink-500/30">
        <h2 className="text-lg font-bold text-pink-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 単体テストを土台に多く書き、結合・E2Eは徐々に絞り込む</li>
          <li>&#8226; 各層は実行速度・安定性・検出できる問題の種類が異なる</li>
          <li>&#8226; E2Eテストだけに偏る「アイスクリームコーン型」は避ける</li>
          <li>&#8226; バランスの取れたピラミッドが開発速度と信頼性を両立させる</li>
        </ul>
      </section>

      <Quiz
        color="pink"
        questions={[
          {
            question: "テストピラミッドが推奨する構成として適切なものはどれか？",
            options: [
              "結合テストのみを大量に書き、他の層は書かない",
              "単体テストを土台として最も多く書き、上に行くほど数を絞る",
              "すべての層を必ず同じ数だけ書く",
              "E2Eテストを最も多く、単体テストを最も少なく書く",
            ],
            answer: 1,
            explanation: "テストピラミッドは、実行が速く安定した単体テストを土台に多く配置する考え方です。",
          },
          {
            question: "E2Eテストの特徴として適切なものはどれか？",
            options: [
              "常に単体テストより優先して大量に書くべきである",
              "サーバーサイドのロジックのみを検証する",
              "実行が遅く、環境要因でフレーキーになりやすいが、ユーザー視点での動作確認ができる",
              "実行が最も速く、失敗原因も一意に特定しやすい",
            ],
            answer: 2,
            explanation: "E2Eテストは現実に近い検証ができる反面、実行が遅く不安定になりやすいため、主要なフローに絞って書きます。",
          },
          {
            question: "テストの構成が逆三角形（アイスクリームコーン型）になった場合に起きやすい問題はどれか？",
            options: [
              "テストが不要になる",
              "失敗時の原因特定が容易になる",
              "テストスイート全体の実行が高速化する",
              "実行時間が長くなり、失敗原因の特定にも時間がかかるようになる",
            ],
            answer: 3,
            explanation: "重いE2Eテストに偏ると実行時間が伸び、広い範囲を疑う必要が生じて原因特定に時間がかかります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="testing-strategy" lessonId="test-pyramid" color="pink" />
      <LessonNav lessons={lessons} currentId="test-pyramid" basePath="/learn/testing-strategy" color="pink" />
    </div>
  );
}
