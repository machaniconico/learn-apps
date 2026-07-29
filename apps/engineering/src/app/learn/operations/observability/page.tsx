import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function ObservabilityLesson() {
  const lessons = getAllLessons("operations");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-400 mb-4">運用・監視 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">オブザーバビリティ</h1>
        <p className="text-gray-400">
          ログ・メトリクス・トレースの3本柱でシステム内部の状態を外部から把握するオブザーバビリティの考え方を学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">モニタリングとオブザーバビリティの違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-red-400">モニタリング(監視)</strong>は、あらかじめ決めておいた指標(CPU使用率やエラー率など)を
          継続的に観測し、閾値を超えたら知らせる仕組みです。一方で
          <strong className="text-red-400">オブザーバビリティ(可観測性)</strong>は、システムが出力する情報だけを手がかりに、
          「事前に想定していなかった質問」にも答えられる状態を指します。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          たとえば「特定の地域から来た、特定のバージョンのモバイルアプリだけでエラーが増えている」といった、
          事前にダッシュボードを用意していなかった切り口の調査も、可観測性の高いシステムなら
          データを組み合わせて掘り下げられます。モニタリングは「既知の未知」を検知する仕組み、
          オブザーバビリティは「未知の未知」にも対応できる能力と整理できます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">3本柱: ログ・メトリクス・トレース</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">ログ(Logs)</h3>
            <p className="text-sm text-gray-400 mb-2">
              「いつ、何が起きたか」を記録する時系列のイベント。個々のリクエストやエラーの詳細な文脈を確認するのに向く。
            </p>
            <pre className="bg-gray-950 rounded-lg p-3 text-xs overflow-x-auto border border-gray-700">
              <code className="text-gray-300 font-mono">{`{"timestamp":"2026-03-01T09:12:03Z","level":"error","msg":"payment failed","orderId":"ord-4821","reason":"gateway_timeout"}`}</code>
            </pre>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">メトリクス(Metrics)</h3>
            <p className="text-sm text-gray-400 mb-2">
              時系列で集計された数値。リクエスト数・エラー率・レイテンシなど、システム全体の傾向を低コストで把握できる。
            </p>
            <pre className="bg-gray-950 rounded-lg p-3 text-xs overflow-x-auto border border-gray-700">
              <code className="text-gray-300 font-mono">{`http_requests_total{status="500", route="/api/orders"} 42
http_request_duration_seconds{quantile="0.99", route="/api/orders"} 1.8`}</code>
            </pre>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">トレース(Traces)</h3>
            <p className="text-sm text-gray-400">
              1つのリクエストが複数のサービスをまたいで処理される過程を、時間軸に沿って可視化したもの。
              マイクロサービス構成でどのサービスがボトルネックかを特定するのに役立つ。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">分散トレーシングの仕組み</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          分散トレーシングでは、1つのリクエストに<strong className="text-red-400">トレースID</strong>を発行し、
          リクエストが経由する各サービスがその処理単位を<strong className="text-red-400">スパン</strong>として記録します。
          スパンには開始・終了時刻や親スパンとの関係が含まれ、これをつなぎ合わせることで
          リクエスト全体の処理経路と、どこで時間がかかっているかが一目でわかります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`trace_id=8f3a...  span=api-gateway        duration=210ms
  └─ span=order-service       duration=180ms
       └─ span=inventory-service duration=120ms
       └─ span=payment-service   duration=40ms`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30">
          <p className="text-sm text-red-400 font-semibold mb-1">読み解き方</p>
          <p className="text-sm text-gray-300">
            この例では、api-gatewayからorder-serviceの呼び出しで大半の時間が消費されており、
            さらにその内訳としてinventory-serviceの処理が支配的だとわかります。ボトルネックの特定にトレースが役立ちます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">オブザーバビリティ導入の心構え</h2>
        <p className="text-gray-300 leading-relaxed">
          3本柱を導入すること自体が目的ではありません。大切なのは「本番環境で何が起きているかを、
          事前に想定していなかった問いにも答えられる形で把握できるか」です。導入初期は
          既存の障害調査で「あの時この情報があれば早く原因がわかったのに」という振り返りをもとに、
          必要なログ・メトリクス・トレースを段階的に増やしていくのが現実的な進め方です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-red-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>モニタリングは「既知の異常」を検知し、オブザーバビリティは「未知の問い」に答える能力</li>
          <li>ログ・メトリクス・トレースはそれぞれ役割が異なり、組み合わせて使う</li>
          <li>分散トレーシングはトレースIDとスパンでリクエストの経路と所要時間を可視化する</li>
          <li>導入は一度に完璧を目指さず、実際の障害調査から必要な情報を段階的に増やす</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "オブザーバビリティがモニタリングと最も異なる点はどれか？",
            options: [
              "オブザーバビリティはCPU使用率しか扱わない",
              "事前に想定していなかった問いにも、出力データを組み合わせて答えられる状態を目指す",
              "オブザーバビリティはアラートを一切使わない",
              "モニタリングの方が新しい概念である",
            ],
            answer: 1,
            explanation: "モニタリングは既知の異常を閾値で検知する仕組みですが、オブザーバビリティは事前に想定していなかった切り口の調査にも対応できる状態を指します。",
          },
          {
            question: "分散トレーシングにおける「スパン」の説明として正しいものはどれか？",
            options: [
              "システム全体のログをまとめて圧縮したファイル",
              "1つのリクエストの中で、あるサービス・処理単位が担当した区間の記録",
              "アラートを送信するための設定ファイル",
              "エラーレベルのログだけを集めたもの",
            ],
            answer: 1,
            explanation: "スパンは、1つのトレース(リクエスト全体)の中で個々のサービスや処理が担当した区間を表す記録単位で、開始・終了時刻や親子関係を持ちます。",
          },
          {
            question: "オブザーバビリティを段階的に導入する際の現実的な進め方はどれか？",
            options: [
              "最初からあらゆる可能性を網羅したログ・メトリクスをすべて実装してからリリースする",
              "過去の障害調査で不足していた情報を振り返り、必要なテレメトリを段階的に追加していく",
              "トレースだけを導入し、ログとメトリクスは不要とする",
              "本番環境が安定するまでは何も計測しない",
            ],
            answer: 1,
            explanation: "完璧な計測を最初から目指すのではなく、実際の障害調査の振り返りをもとに、必要なログ・メトリクス・トレースを段階的に充実させていくのが現実的です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="operations" lessonId="observability" color="red" />
      <LessonNav lessons={lessons} currentId="observability" basePath="/learn/operations" color="red" />
    </div>
  );
}
