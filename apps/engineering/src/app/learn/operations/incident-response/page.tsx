import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function IncidentResponseLesson() {
  const lessons = getAllLessons("operations");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-400 mb-4">運用・監視 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">インシデント対応</h1>
        <p className="text-gray-400">
          障害発生時の検知・初動対応・エスカレーションなど、インシデント対応の基本的な流れを学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">インシデント対応の流れ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          インシデント対応は、思いつきで動くのではなく一定の流れに沿って進めることで、
          混乱した状況でも冷静に対処できます。
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">1. 検知</h3>
            <p className="text-sm text-gray-400">アラートやユーザー報告により異常を把握する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">2. トリアージ(重大度判定)</h3>
            <p className="text-sm text-gray-400">影響範囲とビジネスへの影響度から、対応の緊急度を判定する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">3. 初動対応(影響の緩和)</h3>
            <p className="text-sm text-gray-400">ロールバックやフィーチャーフラグ無効化など、まず影響を止める</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">4. エスカレーション</h3>
            <p className="text-sm text-gray-400">必要な専門知識を持つ担当者やステークホルダーへ連絡する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">5. 収束・復旧確認</h3>
            <p className="text-sm text-gray-400">指標が正常範囲に戻ったことを確認し、インシデントの終息を宣言する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">6. 事後対応</h3>
            <p className="text-sm text-gray-400">ポストモーテムを実施し、再発防止策を計画する</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">まず影響を止める: 緩和優先の原則</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          障害対応で陥りやすい罠は、根本原因を完全に理解するまで対応を保留してしまうことです。
          ユーザーへの影響が続いている間は、原因の完全な特定よりも
          <strong className="text-red-400">影響を止めること</strong>を優先します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`# 即応できる緩和策の例
- 直前のデプロイが疑わしい → まずロールバックする
- 特定の新機能が原因と疑われる → フィーチャーフラグで無効化する
- 特定の外部依存先が不調 → サーキットブレーカーで切り離し、縮退運転に切り替える
- 特定エンドポイントへの過剰な負荷 → レート制限を一時的に強化する`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30">
          <p className="text-sm text-red-400 font-semibold mb-1">根本原因の追求はその後で</p>
          <p className="text-sm text-gray-300">
            影響を止めてユーザーへの被害が収まった後、落ち着いてログやトレースを調査し、
            根本原因を特定してから恒久対応を行います。急いで根本対応まで一気に行おうとすると、
            さらなる不具合を生むリスクが高まります。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">役割分担: インシデントコマンダー制</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          大規模な障害では、複数人が同時に調査・対応にあたることで混乱が生じがちです。
          <strong className="text-red-400">インシデントコマンダー</strong>を1人立て、
          全体の状況把握・意思決定・コミュニケーションの調整役に専念させることで、
          他のメンバーは調査や修正作業に集中できます。
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li><strong className="text-red-400">インシデントコマンダー</strong>: 状況の統括、意思決定、対応の優先順位付け</li>
          <li><strong className="text-red-400">調査担当</strong>: ログ・メトリクス・トレースを見て原因を切り分ける</li>
          <li><strong className="text-red-400">コミュニケーション担当</strong>: ステータスページの更新や社内外への状況共有を行う</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">エスカレーションとコミュニケーション</h2>
        <p className="text-gray-300 leading-relaxed">
          対応中は、社内の関係者やサポートチームに向けて定期的に状況を共有します。
          「まだ調査中」であっても沈黙するのではなく、「何がわかっていて、何がわかっていないか」
          「次にいつ更新するか」を明示することで、問い合わせの集中や不安の増大を防げます。
          外部向けのステータスページがある場合は、そこにも同様の情報を反映します。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-red-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>検知→トリアージ→初動対応→エスカレーション→収束→事後対応の流れを意識する</li>
          <li>根本原因の完全な特定より先に、影響を止める緩和策(ロールバック等)を優先する</li>
          <li>インシデントコマンダー制で役割を分担し、混乱を防ぐ</li>
          <li>調査中でも定期的な状況共有を行い、関係者の不安や問い合わせ集中を防ぐ</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "直前のデプロイが原因と疑われる障害が発生した際、最初に取るべき対応はどれか？",
            options: [
              "根本原因を完全に特定できるまで一切対応しない",
              "まずロールバックやフィーチャーフラグの無効化など、影響を止める即応策を取る",
              "翌営業日まで対応を待つ",
              "対応より先に原因となったコードの書いた担当者を特定する",
            ],
            answer: 1,
            explanation: "ユーザーへの影響が続いている間は、根本原因の完全な特定より先に影響を止める緩和策を優先します。",
          },
          {
            question: "インシデントコマンダー制を導入する目的として最も適切なものはどれか？",
            options: [
              "障害の責任を1人に押し付けるため",
              "全体の状況把握・意思決定・コミュニケーションを1人に集約し、他のメンバーが調査や修正に集中できるようにするため",
              "対応する人数を減らしてコストを削減するため",
              "ポストモーテムを書かずに済ませるため",
            ],
            answer: 1,
            explanation: "インシデントコマンダーは責任追及のための役割ではなく、統括・意思決定・調整に専念することで対応全体を円滑に進めるための役割です。",
          },
          {
            question: "調査が長引いている最中の関係者へのコミュニケーションとして適切なものはどれか？",
            options: [
              "調査が完全に終わるまで一切連絡しない",
              "わかっていること・わかっていないこと・次の更新予定時刻を定期的に共有する",
              "不確かな情報は一切共有せず沈黙を保つ",
              "対応が終わってから初めて状況を説明する",
            ],
            answer: 1,
            explanation: "調査中であっても、判明している範囲と不明な点、次の更新予定を定期的に共有することで、問い合わせの集中や不安を抑えられます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="operations" lessonId="incident-response" color="red" />
      <LessonNav lessons={lessons} currentId="incident-response" basePath="/learn/operations" color="red" />
    </div>
  );
}
