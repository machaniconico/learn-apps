import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "ADR(Architecture Decision Record)を書く主な目的として適切なものはどれか？",
    options: [
      "決定した人の評価を上げるため",
      "重要な設計判断について、背景・決定内容・その結果生じる影響を記録し、後から振り返れるようにするため",
      "コードレビューを省略できるようにするため",
      "議事録の代わりにすべての会話を逐語で残すため",
    ],
    answer: 1,
    explanation: "ADRは「なぜその判断に至ったか」を将来のチームメンバー(自分自身も含む)が理解できるようにするための記録です。",
  },
  {
    question: "ADRの基本的な構成要素として適切な組み合わせはどれか？",
    options: [
      "Context(背景) / Decision(決定内容) / Consequences(結果として生じる影響)",
      "予算 / 締切 / 担当者の氏名のみ",
      "決定に反対した人の名前のみ",
      "使用したエディタの種類のみ",
    ],
    answer: 0,
    explanation: "一般的なADRテンプレートは、なぜ検討したか(Context)、何を決めたか(Decision)、その結果何が起きるか(Consequences、良い面・悪い面双方)から構成されます。",
  },
  {
    question: "ADRを書くタイミングとして適切なものはどれか？",
    options: [
      "プロジェクトが完全に終了してから、まとめて過去の全決定を書く",
      "アーキテクチャに影響する重要な決定(採用技術の変更、サービス分割など)を行った際、その都度記録する",
      "誰かに指摘された場合のみ、事後的に取り繕うために書く",
      "ADRは一度書いたら二度と見返さないので、内容は重要ではない",
    ],
    answer: 1,
    explanation: "ADRは決定した時点、あるいはそれに近いタイミングで書くことで、当時の文脈(なぜその選択肢を採らなかったか等)を正確に残せます。",
  },
];

export default function ArchitectureDecisionLesson() {
  const lessons = getAllLessons("architecture");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 mb-4">
          アーキテクチャ レッスン6
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">アーキテクチャ決定とADR</h1>
        <p className="text-gray-400">
          重要な設計判断とその理由を記録するArchitecture Decision Record(ADR)の書き方と活用法を学ぶ
        </p>
      </div>

      {/* なぜ意思決定を記録するのか */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">なぜ意思決定を記録するのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「なぜこのフレームワークを選んだのか」「なぜマイクロサービス化を見送ったのか」といった判断は、
          時間が経つと当事者の記憶からも薄れていきます。新しく参加したメンバーは、その経緯を知らないまま
          「今のコードは変えられない前提」として扱ってしまったり、逆に既に検討済みの案を再提案してしまったりします。
        </p>
        <p className="text-gray-300 leading-relaxed">
          <strong className="text-purple-400">ADR(Architecture Decision Record)</strong>は、
          こうした重要な設計判断を短い文書として記録し、後から誰でも経緯を追えるようにする手法です。
        </p>
      </section>

      {/* ADRの基本構成 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ADRの基本構成</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ADRには様々な流儀がありますが、代表的なテンプレートは次の3要素(+タイトルとステータス)です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`# ADR-0007: 注文サービスのデータストアにPostgreSQLを採用する

## Status(状態)
Accepted (承認済み) — 2026-03-01

## Context(背景)
注文サービスは強い整合性が求められる決済関連の書き込みが多く、
複雑な結合クエリでの集計要件もある。チームはリレーショナルDBの運用経験が豊富。
候補として PostgreSQL / MongoDB / DynamoDB を比較した。

## Decision(決定内容)
注文サービスのプライマリデータストアとして PostgreSQL を採用する。

## Consequences(結果として生じる影響)
- 良い面: トランザクション整合性が確保しやすい。チームの学習コストが低い。
- 悪い面: 将来的に書き込みが急増した場合、水平シャーディングの設計コストが発生する。
- 対応: 半年後にスループットを再計測し、必要ならシャーディング導入を再検討する ADR を書く。`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          重要なのは「何を選んだか」だけでなく、「他にどんな選択肢があり、なぜそれを選ばなかったか」
          「この決定によってどんな悪い面を引き受けることになるか」まで書くことです。
        </p>
      </section>

      {/* ADRを書くタイミングと運用 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ADRを書くタイミングと運用</h2>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold text-sm">書くべきタイミング</p>
            <p className="text-gray-400 text-sm">
              採用技術の選定、サービス分割の判断、大規模なデータモデルの変更など、後から覆すコストが高い決定を行った直後
            </p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold text-sm">保管場所</p>
            <p className="text-gray-400 text-sm">
              リポジトリ内に docs/adr/ のようなディレクトリを作り、コードと一緒にバージョン管理する運用が広く使われている
            </p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold text-sm">状態の変化</p>
            <p className="text-gray-400 text-sm">
              決定が後から覆った場合は元のADRを削除せず、Status を Superseded(後継あり)にして新しいADRへのリンクを残す
            </p>
          </div>
        </div>
      </section>

      {/* 良いADRの条件 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">良いADRの条件</h2>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li>1つのADRは1つの決定だけを扱い、短く読み切れる分量にする</li>
          <li>検討した他の選択肢と、それを採らなかった理由も残す</li>
          <li>良い影響だけでなく、引き受けることになる悪い影響も正直に書く</li>
          <li>後から見返す人が前提知識ゼロでも文脈を理解できるように書く</li>
        </ul>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-purple-500/10 border border-purple-500/30">
        <h2 className="text-lg font-bold text-purple-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>ADRはContext(背景)・Decision(決定内容)・Consequences(結果として生じる影響)を軸に記録する</li>
          <li>覆すコストの高い重要な決定を行った直後に、その都度書くのが基本</li>
          <li>良い面だけでなく代償も正直に書き、決定が覆った場合はSupersededとして履歴を残す</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="purple" />
      </section>

      <LessonCompleteButton categoryId="architecture" lessonId="architecture-decision" color="purple" />
      <LessonNav lessons={lessons} currentId="architecture-decision" basePath="/learn/architecture" color="purple" />
    </div>
  );
}
