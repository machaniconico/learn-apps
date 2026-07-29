import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function MonitoringAlertingLesson() {
  const lessons = getAllLessons("operations");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-400 mb-4">運用・監視 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">モニタリングとアラート設計</h1>
        <p className="text-gray-400">
          システムの異常を検知するモニタリング指標の選び方と、無駄なアラートを減らす設計のコツを学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">何を計測するか: 4つのゴールデンシグナル</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          計測すべき指標に迷ったら、Google SREの考え方である<strong className="text-red-400">4つのゴールデンシグナル</strong>から
          始めるのが定石です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">レイテンシ(Latency)</h3>
            <p className="text-sm text-gray-400">リクエストの処理にかかる時間。平均値だけでなくp95・p99などの分布も見る</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">トラフィック(Traffic)</h3>
            <p className="text-sm text-gray-400">システムへの需要量。秒間リクエスト数など</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">エラー(Errors)</h3>
            <p className="text-sm text-gray-400">失敗したリクエストの割合。明示的なエラーだけでなく誤った応答も含む</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">飽和度(Saturation)</h3>
            <p className="text-sm text-gray-400">CPU・メモリ・キューの詰まり具合など、限界にどれだけ近いか</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">アラートは「症状」に張る</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          アラート設計で最も重要な原則は、<strong className="text-red-400">ユーザーに影響する症状</strong>
          (エラー率の上昇、応答遅延など)に対してアラートを張ることです。考えられる原因1つ1つに
          個別のアラートを設定すると、原因の数だけアラートが増えてしまい、運用が破綻します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`# 原因ベースのアラート(避けたい設計) - 原因が増えるたびにルールも増える
alert: DBConnectionPoolNear80Percent
alert: DiskUsageAbove85Percent
alert: ThirdPartyApiSlowResponse
alert: CacheHitRateBelow50Percent

# 症状ベースのアラート(推奨) - ユーザーへの影響を直接見る
alert: HighErrorRate
  expr: rate(http_requests_total{status=~"5.."}[5m])
        / rate(http_requests_total[5m]) > 0.05
  for: 5m
  summary: "直近5分のエラー率が5%を超えています"`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30">
          <p className="text-sm text-red-400 font-semibold mb-1">補足</p>
          <p className="text-sm text-gray-300">
            原因ベースの指標(DB接続プールの使用率など)は「ダッシュボードで見る診断材料」として残しつつ、
            通知(アラート)は症状ベースに絞ると、担当者が起こされる回数を最小限にできます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">アラート疲れを防ぐ設計</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          アラートが多すぎると担当者は次第に通知を無視するようになり、本当に重要な異常も
          見逃してしまいます。これを<strong className="text-red-400">アラート疲れ</strong>と呼びます。
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li><strong className="text-red-400">継続時間の考慮</strong>: 一瞬の跳ね上がりで発火せず、一定時間(forの指定)継続した場合のみ通知する</li>
          <li><strong className="text-red-400">重複排除とグルーピング</strong>: 同じ根本原因から生じた複数のアラートを1つの通知にまとめる</li>
          <li><strong className="text-red-400">重要度の段階分け</strong>: 即座の対応が必要なものと、翌営業日でよいものを分けて通知経路を変える</li>
          <li><strong className="text-red-400">定期的な棚卸し</strong>: 発火しても対応不要だったアラートは閾値や設計を見直す</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">静的閾値と異常検知</h2>
        <p className="text-gray-300 leading-relaxed">
          「エラー率が5%を超えたら通知」のような<strong className="text-red-400">静的閾値</strong>は
          シンプルで理解しやすい一方、トラフィックの季節変動が大きいサービスでは
          誤検知や見逃しが起きやすくなります。より高度な仕組みでは、過去の傾向から
          動的にベースラインを学習する<strong className="text-red-400">異常検知</strong>を組み合わせますが、
          導入・運用コストが上がるため、まずは症状ベースの静的閾値を丁寧にチューニングすることから始めるのが現実的です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-red-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>まずはレイテンシ・トラフィック・エラー・飽和度の4つのゴールデンシグナルを計測する</li>
          <li>アラートは原因ではなく、ユーザーに影響する症状に対して設定する</li>
          <li>継続時間・重複排除・重要度分けでアラート疲れを防ぐ</li>
          <li>静的閾値をまず丁寧に調整し、必要になってから異常検知の導入を検討する</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "アラート設計の基本原則として正しいものはどれか？",
            options: [
              "考えられる原因の数だけ個別にアラートを用意する",
              "ユーザーに影響する症状に対してアラートを張り、原因の指標はダッシュボードで確認する",
              "アラートは多いほど安全なので上限を設けない",
              "アラートはすべて最優先(即時対応)として扱う",
            ],
            answer: 1,
            explanation: "原因ごとにアラートを増やすとアラート疲れを招きます。ユーザーに影響する症状(エラー率や遅延など)に対して通知を設計し、原因の切り分けはダッシュボードで行うのが基本です。",
          },
          {
            question: "4つのゴールデンシグナルに含まれないものはどれか？",
            options: ["レイテンシ", "トラフィック", "コードのコメント率", "飽和度"],
            answer: 2,
            explanation: "4つのゴールデンシグナルはレイテンシ・トラフィック・エラー・飽和度です。コードのコメント率はシステムの稼働状態を示す指標ではありません。",
          },
          {
            question: "アラート疲れを防ぐための工夫として適切なものはどれか？",
            options: [
              "一瞬の跳ね上がりでも即座に通知し、継続時間は考慮しない",
              "一定時間継続した異常だけを通知し、重複するアラートはまとめる",
              "重要度の区別をなくし、すべて同じ通知経路にする",
              "発火したアラートは棚卸しせず放置する",
            ],
            answer: 1,
            explanation: "継続時間の考慮や重複排除・重要度分けによって不要な通知を減らすことが、アラート疲れを防ぎ本当に重要な異常を見逃さないために重要です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="operations" lessonId="monitoring-alerting" color="red" />
      <LessonNav lessons={lessons} currentId="monitoring-alerting" basePath="/learn/operations" color="red" />
    </div>
  );
}
