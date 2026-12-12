import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("team-agile");

export default function AgileScrumLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">チーム開発・アジャイル レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">アジャイル開発とスクラムの基本</h1>
        <p className="text-gray-400">短い反復で価値を届けるアジャイルの考え方と、スプリント・ロール・イベントの基本を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜアジャイル開発が選ばれるのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ソフトウェア開発では、最初に立てた計画どおりにすべてが進むことはほとんどありません。
          市場の変化、ユーザーの反応、実際に作ってみて初めて分かる技術的な課題など、
          開発には常に<strong className="text-orange-400">不確実性</strong>が伴います。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-orange-400">アジャイル開発</strong>は、この不確実性を前提とし、
          「1〜2週間などの短い期間で動くソフトウェアを届け、ユーザーや関係者からフィードバックを得て軌道修正する」
          というサイクルを繰り返す開発アプローチです。
          大きな賭けを一度にするのではなく、小さく作って早く学ぶことでリスクを最小化します。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">よくある誤解</p>
          <p className="text-sm text-gray-300">
            アジャイルは「計画も設計もせず勢いで作ること」ではありません。
            むしろ、変化に耐えられるようにテスト自動化・リファクタリング・定期的な計画見直しを規律正しく行う開発手法です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">スクラムの3つの役割（ロール）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          アジャイル開発を実践するための代表的なフレームワークが<strong className="text-orange-400">スクラム（Scrum）</strong>です。
          スクラムチームでは、次の3つの役割が明確に分担されます。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">プロダクトオーナー（PO）</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              「何を作るか（What / Why）」に責任を持つ役割。プロダクトバックログを管理し、ビジネス価値の高い順に優先順位を付けます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">開発者（Developers）</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              「どう作るか（How）」に責任を持つ役割。エンジニア・デザイナー・QAなどが協力し、スプリントごとに動く成果物（インクリメント）を完成させます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">スクラムマスター（SM）</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              スクラムの仕組みが正しく機能するようチームを支援する役割。障害物の除去や会議のファシリテーション、プロセス改善を促します。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">スプリントと4つのイベント</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          スクラムでは、1〜2週間（最長1か月）の固定期間を<strong className="text-orange-400">スプリント</strong>と呼び、
          毎回同じリズムで以下の4つのイベントを回します。リズムが固定されていることで、
          進捗の透明性と予測可能性が高まります。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">スプリントプランニング（開始時）</p>
              <p className="text-gray-400 text-sm">このスプリントのゴールを決め、プロダクトバックログから取り組む項目を選んで計画を立てる</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">デイリースクラム（毎日15分）</p>
              <p className="text-gray-400 text-sm">スプリントゴールに向けた進捗と詰まり（ブロッカー）を共有し、今日の動きを調整する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">スプリントレビュー（終了時）</p>
              <p className="text-gray-400 text-sm">完成した動くソフトウェアを関係者にデモし、フィードバックを得てバックログを更新する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">4</span>
            <div>
              <p className="text-white font-semibold">スプリントレトロスペクティブ（終了時）</p>
              <p className="text-gray-400 text-sm">チームの進め方・協働・ツールを振り返り、次のスプリントで試す改善策を1〜2個決める</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">成果物と「完了の定義（DoD）」</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          スクラムには<strong className="text-orange-400">プロダクトバックログ</strong>（全体の要望リスト）、
          <strong className="text-orange-400">スプリントバックログ</strong>（今回のスプリントでやる計画）、
          <strong className="text-orange-400">インクリメント</strong>（今回完成した動く成果物）という3つの成果物があります。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          ここで重要なのが<strong className="text-orange-400">完了の定義（Definition of Done / DoD）</strong>です。
          「コードを書いた」だけで完了とする人と、「テスト通過・レビュー承認・ステージング確認まで終わって完了」とする人が混在すると、
          品質や進捗の認識が崩れます。チーム全員で「どこまでできたら完了か」を明文化しておくことが現場の鉄則です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; アジャイルは不確実性を前提に、短い反復で価値を届けて学びを得るアプローチ</li>
          <li>&#8226; スクラムは <strong className="text-orange-400">PO・開発者・スクラムマスター</strong> の3役割で責務を分担する</li>
          <li>&#8226; プランニング &#8594; デイリー &#8594; レビュー &#8594; レトロスペクティブ の一定リズムで透明性を保つ</li>
          <li>&#8226; レビューは「プロダクト」の検査、レトロスペクティブは「進め方・チーム」の検査と役割が異なる</li>
          <li>&#8226; 完了の定義（DoD）をチームで合意しておくことで品質と進捗のブレを防ぐ</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "スクラムにおけるスプリントレビューとスプリントレトロスペクティブの違いとして正しいものはどれか？",
            options: [
              "レビューは動くプロダクトを検査してフィードバックを得る場、レトロスペクティブはチームの進め方を振り返り改善する場",
              "レビューは開発者のみが参加し、レトロスペクティブは顧客が参加する",
              "どちらも同じ内容の会議で、呼び方が違うだけ",
              "レビューはスプリント開始時に行い、レトロスペクティブは毎日行う",
            ],
            answer: 0,
            explanation: "スプリントレビューは「作ったもの（プロダクト）」、レトロスペクティブは「作り方（プロセスや協働）」を検査・適応するイベントです。",
          },
          {
            question: "デイリースクラムの主な目的として最も適切なものはどれか？",
            options: [
              "上司に進捗を報告し、個人の評価を受けること",
              "スプリントゴールに対する進捗と障害を確認し、チームで当日の計画を調整すること",
              "その場で1時間かけて詳細な設計議論を行うこと",
              "次の四半期の予算を決めること",
            ],
            answer: 1,
            explanation: "デイリースクラムは報告会ではなく、開発者同士がゴールに向けて動きを調整し、詰まりを早期に共有する15分の場です。",
          },
          {
            question: "「完了の定義（Definition of Done / DoD）」をチームで決めておく理由は何か？",
            options: [
              "メンバーごとの「完了」の基準のズレを防ぎ、出荷可能な品質を一定に保つため",
              "開発者の残業時間を計算するため",
              "仕様変更を一切禁止するため",
              "プロダクトバックログの項目数を減らすため",
            ],
            answer: 0,
            explanation: "テスト・レビュー・動作確認など完了条件を共通化することで、未完成の作業が隠れるのを防ぎ、品質を担保できます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="team-agile" lessonId="agile-scrum" color="orange" />
      <LessonNav lessons={lessons} currentId="agile-scrum" basePath="/learn/team-agile" color="orange" />
    </div>
  );
}
