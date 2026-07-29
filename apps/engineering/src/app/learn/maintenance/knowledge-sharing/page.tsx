import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function KnowledgeSharingLesson() {
  const lessons = getAllLessons("maintenance");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-400 mb-4">保守 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">ナレッジ共有と属人化解消</h1>
        <p className="text-gray-400">
          特定の人しか分からない状態(属人化)を防ぎ、チーム全体で知識を共有する仕組みづくりを学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">属人化とそのリスク</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-yellow-400">属人化</strong>とは、特定のモジュールや業務知識が
          特定の担当者にしか把握されておらず、その人がいないと変更や障害対応が滞ってしまう状態を指します。
          このリスクを表す指標として<strong className="text-yellow-400">バス係数(Bus Factor)</strong>
          という考え方があります。
        </p>
        <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
          <h3 className="font-semibold text-yellow-400 mb-1">バス係数とは</h3>
          <p className="text-sm text-gray-400">
            「チームの何人が同時にいなくなったら、プロジェクトが立ち行かなくなるか」を表す数値です。
            バス係数が1のチームは、たった1人の担当者が抜けただけでプロジェクトが停滞するリスクを抱えています。
            この数値を高める(担当者を増やす)ことが、属人化解消の目標になります。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ドキュメント文化の作り方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          知識を個人の頭の中だけに留めず、必要なタイミングで誰でも参照できる形で残します。
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4">
          <li><strong className="text-yellow-400">README</strong>: セットアップ手順や全体構成など、新規参加者が最初に読むべき情報</li>
          <li><strong className="text-yellow-400">ADR(Architecture Decision Record)</strong>: なぜその設計を選んだのかという意思決定の背景</li>
          <li><strong className="text-yellow-400">Runbook(運用手順書)</strong>: 障害対応やよくある運用作業の具体的な手順</li>
        </ul>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`# Runbookの例: 決済バッチが異常終了した場合の対応手順

1. 監視ダッシュボードでバッチの失敗ログを確認する
2. エラーメッセージから、以下のどのパターンかを切り分ける
   - 外部決済APIのタイムアウト → リトライキューの状態を確認し再実行する
   - データ不整合エラー → 対象レコードを一覧化し、担当チームへエスカレーションする
3. 対応後、影響を受けた注文の件数と対応状況をSlackの #payments-ops に報告する`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ドキュメントは書いて終わりにしない</p>
          <p className="text-sm text-gray-300">
            仕組みが変わってもドキュメントが更新されないと、古い情報を信じて誤った対応をしてしまう
            リスクがあります。手順を変更した際は、コードと同じようにレビューを通してドキュメントも更新する運用を定着させます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ペアプロ・モブプロ・コードレビューでの共有</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ドキュメントだけでなく、日々の開発プロセスの中に知識共有を組み込むことも重要です。
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li><strong className="text-yellow-400">ペアプログラミング</strong>: 2人で1つの実装に取り組み、リアルタイムで知識を伝える</li>
          <li><strong className="text-yellow-400">モブプログラミング</strong>: チーム全員で1つの画面を見ながら実装し、知識を全体に広げる</li>
          <li><strong className="text-yellow-400">コードレビュー</strong>: 実装の背景や設計判断をコメントとして残し、レビュアー以外も後から参照できるようにする</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">オンボーディングとローテーション</h2>
        <p className="text-gray-300 leading-relaxed">
          新しいメンバーが特定のモジュールに早期に触れられるよう、
          <strong className="text-yellow-400">オンボーディング</strong>のプロセスを整備します。
          さらに、担当領域を固定しすぎず、定期的に<strong className="text-yellow-400">ローテーション</strong>
          (担当替え)を行うことで、複数人が同じ領域に詳しくなり、属人化が自然と解消されていきます。
          オンコール当番を輪番制にすることも、運用知識を特定の人に偏らせないための有効な手段です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-yellow-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>属人化のリスクはバス係数という考え方で表され、係数を高めることが目標になる</li>
          <li>README・ADR・Runbookなど、知識を個人ではなくドキュメントに残す</li>
          <li>ドキュメントは書いて終わりにせず、変更のたびに更新する運用を定着させる</li>
          <li>ペアプロ・モブプロ・コードレビューやローテーションを通じて、日々の開発の中で知識を広げる</li>
        </ul>
      </section>

      <Quiz
        color="yellow"
        questions={[
          {
            question: "「バス係数(Bus Factor)」が表すものとして正しいものはどれか？",
            options: [
              "チームの平均通勤時間",
              "何人のメンバーが同時にいなくなったらプロジェクトが立ち行かなくなるかを表す数値",
              "テストカバレッジの割合",
              "コードレビューにかかる平均時間",
            ],
            answer: 1,
            explanation: "バス係数は、属人化の度合いを表す指標で、少人数が抜けただけでプロジェクトが停滞するリスクを示します。この数値を高めることが属人化解消の目標です。",
          },
          {
            question: "Runbookやドキュメントの運用として適切なものはどれか？",
            options: [
              "一度書いたら更新せず、初版のまま参照し続ける",
              "手順や仕組みが変わった際は、コードと同様にレビューを通してドキュメントも更新する",
              "ドキュメントは属人化を助長するので作成しない方がよい",
              "ドキュメントは新入社員以外は読む必要がない",
            ],
            answer: 1,
            explanation: "ドキュメントは書いて終わりではなく、実態と乖離しないよう継続的に更新する運用を定着させることが重要です。",
          },
          {
            question: "属人化を防ぐための日々の開発プロセスの工夫として適切なものはどれか？",
            options: [
              "担当領域を固定し、決して変更しない",
              "ペアプログラミングやモブプログラミング、定期的なローテーションで知識を複数人に広げる",
              "コードレビューでは実装意図のコメントを残さない",
              "オンコール担当は常に同じ1人に固定する",
            ],
            answer: 1,
            explanation: "ペアプロ・モブプロ・ローテーション・輪番制のオンコールなどにより、特定の人だけに知識や役割が偏らないようにすることが属人化の解消につながります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="maintenance" lessonId="knowledge-sharing" color="yellow" />
      <LessonNav lessons={lessons} currentId="knowledge-sharing" basePath="/learn/maintenance" color="yellow" />
    </div>
  );
}
