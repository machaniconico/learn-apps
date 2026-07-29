import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("requirements");

export default function EstimationLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2 py-1 rounded">要件定義 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">見積もりの技法</h1>
        <p className="text-gray-400">プランニングポーカーやストーリーポイントなど、開発工数を見積もる代表的な手法と精度を高めるコツを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">見積もりはなぜ難しいのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ソフトウェア開発の見積もりは、プロジェクトの初期ほど不確実性が高く、
          正確な人日を出すことが原理的に困難です。この不確実性は開発が進むにつれて
          徐々に小さくなっていく、という考え方は「不確実性コーン」と呼ばれます。
        </p>
        <p className="text-gray-300 leading-relaxed">
          そのため見積もりの目的は「完璧な正確さ」を追求することではなく、
          <strong className="text-emerald-400">優先順位付けや計画に使える程度の精度</strong>を、
          チームの合意のもとで素早く出すことにあります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ストーリーポイントと相対見積もり</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-emerald-400">ストーリーポイント</strong>は、時間ではなく
          「他のタスクと比べてどのくらい大きい・複雑か」という相対的な大きさを表す指標です。
          人によって作業速度が異なるため、絶対的な時間よりも相対比較の方が見積もりが安定しやすいとされています。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">相対見積もり（ストーリーポイント）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 「Aの2倍の大きさ」のような相対比較で見積もる</li>
              <li>&#8226; 個人差の影響を受けにくい</li>
              <li>&#8226; チームのベロシティ（1スプリントで消化できるポイント）と組み合わせて計画に使う</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-300 mb-2">絶対見積もり（人日・時間）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 「3人日」のように具体的な時間で見積もる</li>
              <li>&#8226; 契約や外部への報告で必要になる場合がある</li>
              <li>&#8226; 担当者のスキル差や割り込み作業の影響を受けやすい</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">プランニングポーカー</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-emerald-400">プランニングポーカー</strong>は、
          チーム全員が同時にカードでポイントを提示することで、声の大きい人の意見に
          引っ張られずに見積もりを出す手法です。フィボナッチ数列に近い数字
          （1, 2, 3, 5, 8, 13...）がよく使われます。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">ストーリーを読み上げ、質疑応答する</p>
              <p className="text-gray-400 text-sm">受け入れ基準を確認し、不明点を解消する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">全員が同時にカードを出す</p>
              <p className="text-gray-400 text-sm">他人の数字を見てから出すのを防ぎ、独立した見積もりを引き出す</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">意見が割れたら議論する</p>
              <p className="text-gray-400 text-sm">最大値・最小値を出した人がその理由を説明し、認識のズレを解消する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold shrink-0">4</span>
            <div>
              <p className="text-white font-semibold">再度見積もり、合意する</p>
              <p className="text-gray-400 text-sm">議論を経て再投票し、チームとしての見積もりを確定する</p>
            </div>
          </div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            プランニングポーカーの目的は正確な数字を当てることではなく、
            <strong className="text-emerald-400">見積もりの過程で認識のズレを発見し解消すること</strong>にあります。
            数字がバラつくこと自体が、隠れた前提の違いに気づく貴重な機会です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">見積もり精度を上げるコツ</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">過去の実績データを活用する</h3>
            <p className="text-gray-300 text-sm">過去に完了したストーリーのポイントと実際の消化スピード（ベロシティ）を参考にする</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">不確実性の高い部分はスパイクで検証する</h3>
            <p className="text-gray-300 text-sm">見積もり前に短期間の技術調査（スパイク）を行い、不確実性を減らしてから本見積もりする</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">ストーリーを適切な大きさに分割する</h3>
            <p className="text-gray-300 text-sm">大きすぎるストーリーは見積もり誤差も大きくなるため、小さく分割してから見積もる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">計画にバッファを持たせる</h3>
            <p className="text-gray-300 text-sm">見積もり自体を水増しするのではなく、計画段階で割り込み対応等の余地を確保する</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
        <h2 className="text-xl font-bold text-emerald-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; プロジェクト初期は不確実性が高く、見積もりの目的は完璧さではなく計画に使える精度を得ること</li>
          <li>&#8226; ストーリーポイントは相対的な大きさを表す指標で、個人差の影響を受けにくい</li>
          <li>&#8226; プランニングポーカーは声の大きい人に引っ張られず、認識のズレを発見するための手法</li>
          <li>&#8226; 過去の実績データ・スパイク・適切な分割・計画上のバッファで精度を高められる</li>
        </ul>
      </section>

      <Quiz
        color="emerald"
        questions={[
          {
            question: "ストーリーポイントの説明として最も適切なものはどれか？",
            options: [
              "実際にかかった時間を正確に記録した値",
              "他のタスクと比べた相対的な大きさ・複雑さを表す指標",
              "担当者の給与に連動する評価指標",
              "テストの網羅率を示す指標",
            ],
            answer: 1,
            explanation: "ストーリーポイントは絶対的な時間ではなく、他のタスクとの相対的な大きさ・複雑さを表す指標です。",
          },
          {
            question: "プランニングポーカーで全員が同時にカードを出す理由はどれか？",
            options: [
              "ゲームとして楽しくするため",
              "他人の数字に引っ張られない、独立した見積もりを引き出すため",
              "時間を短縮するため",
              "見積もり結果を記録に残さないため",
            ],
            answer: 1,
            explanation: "同時に出すことで、声の大きい人や先に出た数字に引っ張られることなく、それぞれの独立した見積もりを引き出せます。",
          },
          {
            question: "見積もりの精度を高める方法として適切でないものはどれか？",
            options: [
              "不確実性の高い部分を事前にスパイクで技術調査する",
              "大きすぎるストーリーを小さく分割してから見積もる",
              "見積もり自体の数値をこっそり大きめに水増しして安全を図る",
              "過去の実績データやチームのベロシティを参考にする",
            ],
            answer: 2,
            explanation: "見積もりの数値を水増しすることは精度を高める方法ではありません。不確実性への備えは計画段階のバッファで確保し、見積もり自体は正直に出すべきです。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="requirements" lessonId="estimation" color="emerald" />
      <LessonNav lessons={lessons} currentId="estimation" basePath="/learn/requirements" color="emerald" />
    </div>
  );
}
