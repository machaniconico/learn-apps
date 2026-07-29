import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function LoggingDesignLesson() {
  const lessons = getAllLessons("operations");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-400 mb-4">運用・監視 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">ログ設計</h1>
        <p className="text-gray-400">
          障害調査に役立つログレベル・構造化ログの設計と、ログを溜めすぎず活用するための工夫を学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ログレベルの使い分け</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ログには重要度に応じた<strong className="text-red-400">レベル</strong>を設定し、
          目的に応じて出力する情報の量を切り替えられるようにします。
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">error</h3>
            <p className="text-sm text-gray-400">正常な処理が継続できない異常。即座の対応が必要になりうる。</p>
            <p className="text-xs text-gray-500 mt-1">例: 決済ゲートウェイへの接続失敗、未処理の例外</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-yellow-400 mb-1">warn</h3>
            <p className="text-sm text-gray-400">処理は継続できるが、注意すべき予兆。</p>
            <p className="text-xs text-gray-500 mt-1">例: リトライの発生、キューの滞留増加</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">info</h3>
            <p className="text-sm text-gray-400">正常な動作の記録。ビジネスイベントの追跡に有用。</p>
            <p className="text-xs text-gray-500 mt-1">例: 注文確定、バッチ処理の開始・終了</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-400 mb-1">debug</h3>
            <p className="text-sm text-gray-400">開発・調査時の詳細情報。本番では通常無効化する。</p>
            <p className="text-xs text-gray-500 mt-1">例: 関数の引数、内部状態のダンプ</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">構造化ログ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          自由なテキストではなくJSONなどの<strong className="text-red-400">構造化ログ</strong>で出力すると、
          機械的な検索・集計・フィルタリングが容易になります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`// 非構造化ログ(従来のスタイル)
console.log("2026-03-01 09:12:03 ERROR order ord-4821 payment failed: gateway_timeout");
// → 「gateway_timeoutで失敗した注文だけ」を機械的に抽出しづらい

// 構造化ログ(推奨)
logger.error("payment failed", {
  orderId: "ord-4821",
  reason: "gateway_timeout",
  correlationId: req.correlationId,
});
// 出力: {"timestamp":"...","level":"error","msg":"payment failed",
//        "orderId":"ord-4821","reason":"gateway_timeout","correlationId":"..."}`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30">
          <p className="text-sm text-red-400 font-semibold mb-1">Correlation ID(相関ID)</p>
          <p className="text-sm text-gray-300">
            1つのリクエストに関わる全てのログに共通のIDを付与しておくと、そのIDで検索するだけで
            リクエストの一生分のログを時系列で追跡でき、障害調査の時間を大きく短縮できます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">何を記録し、何を記録しないか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          障害調査やビジネス分析に役立つ情報を記録する一方で、機密情報の扱いには注意が必要です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`// 記録すべき情報の例
logger.info("order created", {
  orderId: "ord-9931",
  userId: "usr-5502",
  totalAmount: 3480,
  paymentMethod: "credit_card",
});

// 記録してはいけない情報(セキュリティリスク)
// NG: パスワード、カード番号全体、認証トークンそのもの
logger.info("login attempt", {
  email: "user_502@example.com",
  password: "hunter2",        // 絶対にNGな例
});

// OK: 機密情報はマスキングするか存在有無だけ記録する
logger.info("login attempt", {
  email: "u***@example.com",
  hasPassword: true,
});`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ログを溜めすぎないための工夫</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ログは資産であると同時に、保管し続ければストレージコストと検索性能を圧迫する負債にもなります。
          代表的な対策は以下の通りです。
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4">
          <li><strong className="text-red-400">保持期間の設定</strong>: 重要度に応じてログの保存期間を分け、古いものは自動削除・圧縮する</li>
          <li><strong className="text-red-400">サンプリング</strong>: debugレベルなど大量に出るログは、一定割合だけ残す</li>
          <li><strong className="text-red-400">ログローテーション</strong>: 一定サイズ・期間でファイルを切り替え、古いファイルを圧縮・削除する</li>
        </ul>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`# ログローテーション設定の例(概念)
rotate:
  filenamePattern: "logs/app-%DATE%.log"
  maxSizePerFile: "20m"
  retentionDays: 14
  compressOldFiles: true`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-red-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>ログレベル(error/warn/info/debug)を適切に使い分ける</li>
          <li>構造化ログとCorrelation IDで検索性と追跡性を高める</li>
          <li>パスワードやカード番号などの機密情報はログに残さず、マスキングする</li>
          <li>保持期間・サンプリング・ローテーションでログの肥大化を防ぐ</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "「リトライは発生したが処理は継続できている」状態を記録するのに最も適したログレベルはどれか？",
            options: ["error", "warn", "info", "debug"],
            answer: 1,
            explanation: "処理は継続できるものの注意すべき予兆はwarnレベルが適切です。errorは処理が継続できない異常に使います。",
          },
          {
            question: "構造化ログの利点として最も適切なものはどれか？",
            options: [
              "ログの出力量を必ず減らせる",
              "機械的に検索・集計・フィルタリングしやすくなる",
              "ログレベルの区別が不要になる",
              "本番環境でのログ出力が禁止される",
            ],
            answer: 1,
            explanation: "JSON形式などの構造化ログはフィールド単位での検索・集計が容易になり、ログ管理ツールとの連携もしやすくなります。",
          },
          {
            question: "ログに関する扱いとして適切なものはどれか？",
            options: [
              "ユーザーのパスワードは調査のためにそのままログへ出力する",
              "機密情報はマスキングするか、存在の有無だけを記録し、保持期間やローテーションで肥大化も防ぐ",
              "ログは一度出力したら永久に全件保存し続けるべきである",
              "Correlation IDは個人情報なのでログに含めてはいけない",
            ],
            answer: 1,
            explanation: "パスワードなどの機密情報はマスキングし、ログはローテーションや保持期間の設定で肥大化を防ぎます。Correlation IDはリクエスト追跡用の識別子であり、個人情報ではありません。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="operations" lessonId="logging-design" color="red" />
      <LessonNav lessons={lessons} currentId="logging-design" basePath="/learn/operations" color="red" />
    </div>
  );
}
