import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function CodeReviewBasicsLesson() {
  const lessons = getAllLessons("code-quality");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">コード品質 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">コードレビューの基本</h1>
        <p className="text-gray-400">コードレビューの目的と、建設的なフィードバックを行う・受け取るための基本的な心構えを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コードレビューはなぜ必要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コードレビューとは、ある人が書いたコードの変更を、別の人が実装に着手する前・マージする前に確認するプロセスです。
          単なる「あら探し」ではなく、<strong className="text-blue-400">品質保証</strong>と
          <strong className="text-blue-400">知識共有</strong>を同時に実現する仕組みとして機能します。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">品質面の効果</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; バグやエッジケースの見落としを本番前に発見できる</li>
              <li>&#8226; セキュリティ上のリスクを複数人の目でチェックできる</li>
              <li>&#8226; 設計上の一貫性が保たれる</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">チーム面の効果</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; コードベース全体の知識がチームに広がる</li>
              <li>&#8226; 経験の浅いメンバーの学習機会になる</li>
              <li>&#8226; 特定の人しか分からない「属人化」を防げる</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">何を見るか: レビューの観点</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          限られた時間で効果的にレビューするには、優先順位をつけて観点を絞ることが大切です。
          細かいスタイルの指摘に時間を使いすぎて、設計上の問題を見落とすのは本末転倒です。
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold">1</span>
              <h3 className="font-semibold text-white">正確性</h3>
            </div>
            <p className="text-gray-300 text-sm">仕様通りに動くか。境界値やエラー時の挙動は考慮されているか。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold">2</span>
              <h3 className="font-semibold text-white">設計・保守性</h3>
            </div>
            <p className="text-gray-300 text-sm">責任が適切に分割されているか。将来の変更に耐えられる構造か。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold">3</span>
              <h3 className="font-semibold text-white">セキュリティ</h3>
            </div>
            <p className="text-gray-300 text-sm">入力値の検証、認証・認可、機密情報の取り扱いに問題はないか。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold">4</span>
              <h3 className="font-semibold text-white">テスト</h3>
            </div>
            <p className="text-gray-300 text-sm">振る舞いを保証するテストが追加・更新されているか。</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">フィードバックの伝え方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          レビューコメントの書き方次第で、同じ指摘でも受け取り方が大きく変わります。
          「人」ではなく「コード」に対してコメントすることを意識しましょう。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">避けたい書き方</h3>
            <p className="text-sm text-gray-300">「これは間違っています」「なぜこう書いたんですか？」</p>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">望ましい書き方</h3>
            <p className="text-sm text-gray-300">
              「このケースでnullが渡るとエラーになりそうです。早期returnを追加するとどうでしょうか？」
            </p>
          </div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            指摘には<strong className="text-blue-400">理由</strong>を添え、可能であれば
            <strong className="text-blue-400">代替案</strong>まで提示すると、著者が対応しやすくなります。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">レビューを受ける側の心構え</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          レビューは著者にとっても学びの機会です。指摘を人格への攻撃と捉えず、
          コードをより良くするための材料として受け止めることが大切です。
        </p>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 指摘の意図が分からなければ、防御的にならず質問する</li>
          <li>&#8226; 意見が分かれた場合は、口頭やペアプロで背景をすり合わせる</li>
          <li>&#8226; 対応した箇所には返信し、対応しない場合は理由を明記する</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-lg font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; コードレビューの目的は品質保証と知識共有の両立</li>
          <li>&#8226; 観点は正確性・設計・セキュリティ・テストの順に優先度をつける</li>
          <li>&#8226; コメントは「コード」に向け、理由と代替案をセットで伝える</li>
          <li>&#8226; レビューを受ける側も学びの機会として前向きに向き合う</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "コードレビューの目的として最も適切なものはどれか？",
            options: [
              "著者の実装スキルを採点し評価すること",
              "品質保証と知識共有を通じてチーム全体の生産性を高めること",
              "レビュアーの好みのスタイルに全て統一すること",
              "マージまでの時間を意図的に長くすること",
            ],
            answer: 1,
            explanation: "コードレビューは個人採点ではなく、品質保証と知識共有を同時に実現するプロセスです。",
          },
          {
            question: "限られた時間で効果的にレビューするための優先順位付けとして適切なものはどれか？",
            options: [
              "インデントの空白の数から確認する",
              "正確性・設計・セキュリティ・テストなど影響の大きい観点を優先する",
              "コメントの文字数が多い箇所から確認する",
              "ファイル名のアルファベット順に確認する",
            ],
            answer: 1,
            explanation: "細かいスタイルより先に、バグや設計上の問題など影響の大きい観点を優先して確認します。",
          },
          {
            question: "建設的なレビューコメントの特徴として適切なものはどれか？",
            options: [
              "「これは間違っています」とだけ書く",
              "指摘の理由を添え、可能であれば代替案も提示する",
              "著者の過去のミスを引き合いに出す",
              "問題点だけを列挙し改善案には触れない",
            ],
            answer: 1,
            explanation: "理由と代替案をセットで伝えることで、著者が納得して対応しやすくなります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="code-quality" lessonId="code-review-basics" color="blue" />
      <LessonNav lessons={lessons} currentId="code-review-basics" basePath="/learn/code-quality" color="blue" />
    </div>
  );
}
