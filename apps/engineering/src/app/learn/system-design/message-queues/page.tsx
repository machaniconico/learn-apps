import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "メッセージキューを導入する主な目的として適切なものはどれか？",
    options: [
      "処理を呼び出し元(Producer)と実行先(Consumer)の間で疎結合にし、急激な負荷変動をキューがバッファとして吸収できるようにするため",
      "すべての処理を必ず同期的に実行させるため",
      "メッセージキューを使うとデータの永続化が一切不要になるため",
      "Producer側の処理速度を意図的に遅くするため",
    ],
    answer: 0,
    explanation: "メッセージキューはProducerとConsumerの間にキューというバッファを挟むことで、両者を疎結合にし、リクエストの急増があってもキューに溜めて順次処理することができます。",
  },
  {
    question: "「at-least-once(少なくとも1回)」の配信保証を採用するメッセージキューを使う際、Consumer側で考慮すべきことはどれか？",
    options: [
      "同じメッセージが複数回届いても結果が変わらない「冪等性」を持たせた処理にする必要がある",
      "メッセージは絶対に重複しないと仮定してよい",
      "配信保証の種類によらず、Consumer側は何も考慮しなくてよい",
      "at-least-onceでは、メッセージが失われることは絶対にない代わりに重複は起こらない",
    ],
    answer: 0,
    explanation: "at-least-onceは「最低1回は届くが、重複して届く可能性がある」保証です。そのため同じメッセージを複数回処理しても結果が変わらない冪等な処理を設計する必要があります。",
  },
  {
    question: "デッドレターキュー(Dead Letter Queue)の役割として適切なものはどれか？",
    options: [
      "正常に処理が完了したメッセージだけを保存する場所",
      "何度リトライしても処理に失敗し続けるメッセージを退避させ、後で調査・再処理できるようにする場所",
      "デッドレターキューはメッセージキュー全体を停止させるための仕組みである",
      "Producerが送信する前のメッセージを一時的に保存するだけの場所",
    ],
    answer: 1,
    explanation: "デッドレターキューは、リトライ上限を超えても処理に失敗し続けるメッセージを隔離する仕組みで、失敗の原因調査や手動での再処理を可能にします。",
  },
];

export default function MessageQueuesLesson() {
  const lessons = getAllLessons("system-design");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">
          システムデザイン レッスン5
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">メッセージキューと非同期処理</h1>
        <p className="text-gray-400">
          処理を非同期化しシステム間を疎結合にするメッセージキューの役割と代表的な利用パターンを学ぶ
        </p>
      </div>

      {/* なぜ非同期処理が必要か */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">なぜ非同期処理が必要か</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「注文を受け付けたら、確認メール送信・在庫引き当て・請求データ生成をすべて行ってからレスポンスを返す」
          という同期的な実装では、どれか1つの処理が遅い・失敗しただけで全体がブロックされ、
          ユーザーは長い待ち時間や不必要なエラーを経験します。
        </p>
        <p className="text-gray-300 leading-relaxed">
          時間のかかる処理や、即座の結果を必要としない処理を<strong className="text-cyan-400">メッセージキュー</strong>を介して
          非同期に実行することで、ユーザーへの応答を素早く返しつつ、後続処理を安定して進められます。
        </p>
      </section>

      {/* メッセージキューの基本構造 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">メッセージキューの基本構造</h2>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`Producer --> [ Message Queue ] --> Consumer
(注文API)      (メッセージが溜まる場所)   (メール送信ワーカー)

// 擬似コード
function handleOrderRequest(order):
    saveOrder(order)
    queue.enqueue({ type: "OrderCreated", orderId: order.id })
    return response("注文を受け付けました")   // 即座に応答を返す

// 別プロセス/別サーバーで動くConsumer
worker.onMessage((message) => {
    if message.type == "OrderCreated":
        sendConfirmationEmail(message.orderId)
        reserveInventory(message.orderId)
})`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          ProducerはConsumerの処理完了を待たずにレスポンスを返せるため、ユーザー体験を損なわずに
          時間のかかる処理を裏側で進められます。
        </p>
      </section>

      {/* 主要パターン */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">主要パターン</h2>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold text-sm">Pub/Sub(発行/購読)</p>
            <p className="text-gray-400 text-sm">1つのメッセージを複数のConsumer(購読者)がそれぞれ受け取り、独立して処理する</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold text-sm">ワーカーキュー(Work Queue)</p>
            <p className="text-gray-400 text-sm">1つのメッセージは複数のワーカーのうちどれか1つだけが受け取り処理する。負荷分散の目的で使われる</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold text-sm">デッドレターキュー(Dead Letter Queue)</p>
            <p className="text-gray-400 text-sm">リトライ上限を超えて処理に失敗し続けたメッセージを退避させ、原因調査や手動再処理を可能にする</p>
          </div>
        </div>
      </section>

      {/* 配信保証と冪等性 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">配信保証(at-least-once等)と冪等性</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          多くのメッセージキューは「少なくとも1回(at-least-once)」の配信保証を採用しています。
          これはメッセージが失われることはほぼないが、ネットワーク障害時の再送などにより
          <strong className="text-cyan-400">重複して届く可能性がある</strong>ことを意味します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`// NG: 冪等でない処理(同じメッセージを2回処理すると二重課金される)
function chargePayment(message):
    charge(message.userId, message.amount)

// OK: 冪等な処理(同じmessageIdの処理は1回しか反映されない)
function chargePaymentIdempotent(message):
    if alreadyProcessed(message.messageId):
        return  // 既に処理済みなら何もしない
    charge(message.userId, message.amount)
    markProcessed(message.messageId)`}</code>
        </pre>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
        <h2 className="text-lg font-bold text-cyan-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>メッセージキューはProducerとConsumerを疎結合にし、負荷の急増をバッファとして吸収する</li>
          <li>Pub/Sub・ワーカーキュー・デッドレターキューなど、目的に応じたパターンを使い分ける</li>
          <li>at-least-onceのような配信保証では重複が起こりうるため、Consumer側は冪等な処理を設計する</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="cyan" />
      </section>

      <LessonCompleteButton categoryId="system-design" lessonId="message-queues" color="cyan" />
      <LessonNav lessons={lessons} currentId="message-queues" basePath="/learn/system-design" color="cyan" />
    </div>
  );
}
