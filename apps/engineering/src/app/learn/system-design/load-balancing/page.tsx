import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "ラウンドロビン方式の分散アルゴリズムの特徴として正しいものはどれか？",
    options: [
      "常に最も負荷が低いサーバーを計算して選ぶ",
      "登録されたサーバーへ順番に均等にリクエストを割り振る、実装がシンプルな方式",
      "特定のクライアントのリクエストを常に同じサーバーに固定する",
      "サーバーの性能差を必ず考慮して重みづけする",
    ],
    answer: 1,
    explanation: "ラウンドロビンはサーバーへ順番にリクエストを割り振るシンプルな方式です。各サーバーの負荷状況やスペック差は考慮しないため、性能差がある環境では偏りが出ることがあります。",
  },
  {
    question: "L4(トランスポート層)ロードバランシングとL7(アプリケーション層)ロードバランシングの違いとして正しいものはどれか？",
    options: [
      "L4はIPアドレスやポート番号など下位の情報だけを見て振り分け、L7はHTTPヘッダーやURLパスなどアプリケーションの内容を見て振り分けられる",
      "L4とL7はまったく同じ仕組みで、名前が違うだけである",
      "L7は常にL4より高速に処理できる",
      "L4はHTTPリクエストの中身を解析して振り分ける方式である",
    ],
    answer: 0,
    explanation: "L4はTCP/UDPレベルの情報(IP・ポート)のみを見て振り分けるため高速でシンプル、L7はHTTPリクエストの中身(パスやヘッダー)まで見て柔軟な振り分けができますが、その分処理コストがかかります。",
  },
  {
    question: "ロードバランサーのヘルスチェックの目的として適切なものはどれか？",
    options: [
      "サーバーの見た目のデザインを確認するため",
      "各バックエンドサーバーが正常に応答できる状態かを定期的に確認し、異常なサーバーへのリクエスト送信を止めるため",
      "ヘルスチェックはコストがかかるだけで実運用上の意味はない",
      "ヘルスチェックを行うとサーバーの台数が自動的に減る",
    ],
    answer: 1,
    explanation: "ヘルスチェックによって障害中のサーバーを検知し、そのサーバーへのリクエスト送信を一時的に止める(フェイルオーバー)ことで、ユーザーへの影響を最小限に抑えられます。",
  },
];

export default function LoadBalancingLesson() {
  const lessons = getAllLessons("system-design");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">
          システムデザイン レッスン2
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">ロードバランシング</h1>
        <p className="text-gray-400">
          複数サーバーへリクエストを分散するロードバランサーの役割と代表的な分散アルゴリズムを学ぶ
        </p>
      </div>

      {/* ロードバランサーの役割 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ロードバランサーの役割</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-cyan-400">ロードバランサー</strong>は、クライアントからのリクエストを受け取り、
          背後にある複数のサーバー(バックエンド)に振り分ける役割を持つコンポーネントです。
          これにより特定のサーバーへの負荷集中を避け、1台が停止しても全体としてはサービスを継続できるようになります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`Client --> Load Balancer --+--> Server A
                            +--> Server B
                            +--> Server C

  ロードバランサーがどのサーバーに送るかをリクエストごとに決定する`}</code>
        </pre>
      </section>

      {/* 代表的な分散アルゴリズム */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">代表的な分散アルゴリズム</h2>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold text-sm">ラウンドロビン(Round Robin)</p>
            <p className="text-gray-400 text-sm">登録されたサーバーへ順番に均等に割り振る。実装がシンプルで、サーバーの性能が均一な場合に有効</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold text-sm">最少接続(Least Connections)</p>
            <p className="text-gray-400 text-sm">その時点で処理中の接続数が最も少ないサーバーに振り分ける。リクエストごとの処理時間にばらつきがある場合に有効</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold text-sm">重み付け(Weighted)</p>
            <p className="text-gray-400 text-sm">サーバーごとに性能に応じた重みを設定し、性能の高いサーバーへ多くのリクエストを振り分ける</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold text-sm">IPハッシュ(IP Hash)</p>
            <p className="text-gray-400 text-sm">クライアントのIPアドレスに基づいて振り分け先を決定し、同じクライアントは基本的に同じサーバーに送られる</p>
          </div>
        </div>
      </section>

      {/* L4とL7の違い */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">L4とL7ロードバランシングの違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ロードバランサーがどのネットワーク層の情報を見て振り分けるかによって、L4とL7に分類されます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`L4 Load Balancer (Transport Layer)
  見る情報: 送信元/宛先IP, ポート番号
  特徴: 中身を解析しないため高速。TCP/UDP全般に使える

L7 Load Balancer (Application Layer)
  見る情報: HTTPヘッダー, URLパス, Cookieなど
  特徴: "/api/*" は Aサーバー群へ、"/static/*" は Bサーバー群へ、
        のようにリクエスト内容に応じた柔軟な振り分けができる`}</code>
        </pre>
      </section>

      {/* ヘルスチェックとフェイルオーバー */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ヘルスチェックとフェイルオーバー</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ロードバランサーは定期的に各バックエンドへ疎通確認(ヘルスチェック)を行い、応答が異常な
          サーバーを一時的に振り分け対象から外します。これにより、障害の起きたサーバーにリクエストが
          送られ続けてユーザーがエラーを受け取り続ける事態を防ぎます(フェイルオーバー)。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`// 擬似コード: ヘルスチェックの動き
every 10 seconds:
    for server in backendServers:
        response = ping(server + "/health")
        if response.status != 200:
            markUnhealthy(server)   // 振り分け対象から除外
        else:
            markHealthy(server)     // 振り分け対象に復帰`}</code>
        </pre>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
        <h2 className="text-lg font-bold text-cyan-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>ロードバランサーは負荷分散と単一障害点の回避のために複数サーバーへリクエストを振り分ける</li>
          <li>ラウンドロビン・最少接続・重み付け・IPハッシュなど、状況に応じたアルゴリズムを選ぶ</li>
          <li>ヘルスチェックにより異常なサーバーを検知し、フェイルオーバーでユーザーへの影響を抑える</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="cyan" />
      </section>

      <LessonCompleteButton categoryId="system-design" lessonId="load-balancing" color="cyan" />
      <LessonNav lessons={lessons} currentId="load-balancing" basePath="/learn/system-design" color="cyan" />
    </div>
  );
}
