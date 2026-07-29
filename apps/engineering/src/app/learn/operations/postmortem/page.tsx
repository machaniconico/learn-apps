import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function PostmortemLesson() {
  const lessons = getAllLessons("operations");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-400 mb-4">運用・監視 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">ポストモーテム</h1>
        <p className="text-gray-400">
          障害から学びを得て再発を防ぐための、非難のない振り返りであるポストモーテムの書き方と進め方を学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ポストモーテムとは何か</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-red-400">ポストモーテム</strong>とは、障害やインシデントが収束した後に行う
          振り返りのプロセスと、その成果物であるドキュメントを指します。目的は個人の責任を追及することではなく、
          何が起きたかを正確に記録し、同じ原因で再び障害が起きないよう組織として学ぶことです。
        </p>
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
          <p className="text-sm text-red-400 font-semibold mb-1">非難のない(Blameless)文化</p>
          <p className="text-sm text-gray-300">
            「誰が間違えたか」を追及する文化では、ミスをした人が事実を隠したり報告を避けたりするようになり、
            根本原因の分析に必要な情報が集まらなくなります。「なぜその判断が当時は合理的に見えたのか」
            「どうすれば仕組みとして防げたか」に焦点を当てることで、正直な情報共有が促されます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ポストモーテムに書くべき項目</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          形式はチームによって異なりますが、一般的に以下の項目を含めます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`# ポストモーテム: 注文APIのエラー率上昇 (2026-03-01)

## 概要
- 影響時間: 09:12 〜 09:47 (35分間)
- 影響範囲: 注文APIの約12%のリクエストが失敗
- 検知経緯: エラー率上昇アラートにより自動検知

## タイムライン
- 09:05  新バージョンのデプロイを開始
- 09:12  エラー率上昇アラートが発火
- 09:15  オンコール担当が対応を開始、トリアージ
- 09:20  直前のデプロイが原因と推測しロールバックを実施
- 09:35  エラー率が正常値まで低下
- 09:47  完全復旧を確認、インシデントを終息とみなす

## 根本原因
- 新バージョンで追加した外部APIクライアントのタイムアウト設定が
  誤って極端に短い値になっていた

## 寄与要因
- ステージング環境の負荷がテスト時と本番で大きく異なっていた
- タイムアウト設定値に対する自動テストが存在しなかった

## 良かった点
- アラートにより5分以内に異常を検知できた
- ロールバック手順が整備されており、迅速に復旧できた

## 再発防止のアクションアイテム
- [ ] タイムアウト設定値の妥当性を検証する自動テストを追加する
- [ ] ステージング環境の負荷を本番に近づける
- [ ] デプロイ後の自動ロールバック条件(エラー率の急上昇)を設定する`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">良い例と避けたい例</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-2">避けたい書き方</h3>
            <p className="text-sm text-gray-400">
              「担当者がタイムアウト設定を確認せずにデプロイしたことが原因」のように、
              個人の不注意を原因として断定する書き方は、次に同じミスをしないための
              仕組みの改善につながりにくく、報告する側の心理的な抵抗も生みます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">推奨する書き方</h3>
            <p className="text-sm text-gray-400">
              「タイムアウト設定値を検証する自動テストが存在せず、誤った値がレビューをすり抜けた」
              のように、個人ではなく仕組みの不足として記述すると、具体的な改善策(自動テストの追加)につながります。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">アクションアイテムのフォローアップ</h2>
        <p className="text-gray-300 leading-relaxed">
          ポストモーテムを書いて終わりにせず、洗い出した再発防止のアクションアイテムには
          担当者と期限を設定し、通常のタスク管理と同様に追跡します。すべてのアクションアイテムを
          一度に完了させる必要はなく、影響度や実現コストをもとに優先順位をつけて、
          着実に消化していくことが重要です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-red-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>ポストモーテムの目的は個人の責任追及ではなく、組織としての再発防止</li>
          <li>タイムライン・根本原因・寄与要因・良かった点・アクションアイテムを記録する</li>
          <li>原因は個人の不注意ではなく仕組みの不足として記述する</li>
          <li>アクションアイテムには担当者と期限を設定し、優先順位をつけて追跡する</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "ポストモーテムを「非難のない(blameless)」ものにする理由として最も適切なものはどれか？",
            options: [
              "個人の責任をうやむやにして評価に影響を与えないため",
              "非難する文化では正直な情報共有が妨げられ、根本原因の分析や再発防止策の合意が難しくなるため",
              "非難がないと障害報告書自体が不要になるから",
              "法律上の義務だから",
            ],
            answer: 1,
            explanation: "個人が責められる文化ではミスや懸念を正直に共有しにくくなります。非難のない文化により、事実に基づいた分析と組織的な改善が可能になります。",
          },
          {
            question: "ポストモーテムの原因記述として適切なものはどれか？",
            options: [
              "「担当者の不注意が原因」と個人の資質に帰着させる",
              "「妥当性を検証する自動テストが存在しなかった」など、仕組みの不足として記述する",
              "原因の記述は省略し、対応時間だけを記録する",
              "原因はすべて「運が悪かった」と記述する",
            ],
            answer: 1,
            explanation: "個人の不注意ではなく、仕組みの不足として原因を記述することで、具体的で再発防止につながる改善策を導きやすくなります。",
          },
          {
            question: "ポストモーテムのアクションアイテムの扱い方として適切なものはどれか？",
            options: [
              "書いたらそれで終わりとし、以後追跡しない",
              "担当者と期限を設定し、優先順位をつけて通常のタスクと同様に追跡する",
              "すべてのアクションアイテムを即日中に完了させなければならない",
              "アクションアイテムはポストモーテムには含めない",
            ],
            answer: 1,
            explanation: "アクションアイテムは担当者と期限を設定して追跡し、優先順位に応じて着実に消化していくことが再発防止の実効性を高めます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="operations" lessonId="postmortem" color="red" />
      <LessonNav lessons={lessons} currentId="postmortem" basePath="/learn/operations" color="red" />
    </div>
  );
}
