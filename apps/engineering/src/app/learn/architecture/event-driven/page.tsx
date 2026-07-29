import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "イベント駆動アーキテクチャの基本的な仕組みとして正しいものはどれか？",
    options: [
      "Publisherが特定のSubscriberを名指しで呼び出す",
      "Publisherはイベントを発行するだけで、誰がどれだけ購読しているかを知らない。Subscriberが必要なイベントを購読して処理する",
      "Publisherとサブスクライバーは常に同一プロセス内で同期的に処理を行う",
      "イベント駆動アーキテクチャはメッセージを一切使わない",
    ],
    answer: 1,
    explanation: "Pub/Subの核心は、PublisherとSubscriberが互いの存在を知らずに済む疎結合な関係にあります。Publisherはイベントを発行するだけで、誰が購読しているかを意識しません。",
  },
  {
    question: "イベント駆動アーキテクチャを採用する際に必ず考慮すべき点はどれか？",
    options: [
      "イベントは必ず発行した順序通りに、必ず1回だけ届くと仮定してよい",
      "処理が非同期・分散するため、イベントの重複配信や順序の乱れが起こりうることを前提に、冪等性のある処理や結果整合性の設計が必要になる",
      "Pub/Subを使えばデータの整合性について何も考える必要がなくなる",
      "SubscriberはPublisherの実装の詳細を知っておく必要がある",
    ],
    answer: 1,
    explanation: "多くのメッセージング基盤は「少なくとも1回(at-least-once)」の配信保証を採用しており、重複や順序の乱れが起こりえます。そのためSubscriber側で冪等な処理を設計する必要があります。",
  },
  {
    question: "イベント駆動アーキテクチャのデバッグが難しくなる理由として適切なものはどれか？",
    options: [
      "処理がすべて1つの関数呼び出しスタック内で完結するため",
      "処理の流れが複数のサービス・非同期のイベント発行/購読に分散し、1つのリクエストの全体像を追うのに分散トレーシングなどの仕組みが必要になるため",
      "イベント駆動アーキテクチャではログを一切出力できないため",
      "同期処理よりコード量が必ず少なくなるため",
    ],
    answer: 1,
    explanation: "同期呼び出しと違い、処理が複数のサービスに非同期でまたがるため、1つの操作がどのイベントを経てどこまで処理されたかを追跡する仕組み(相関ID・分散トレーシングなど)が別途必要になります。",
  },
];

export default function EventDrivenLesson() {
  const lessons = getAllLessons("architecture");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 mb-4">
          アーキテクチャ レッスン4
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">イベント駆動アーキテクチャ</h1>
        <p className="text-gray-400">
          イベントの発行と購読でサービス間を疎結合につなぐイベント駆動アーキテクチャの仕組みを学ぶ
        </p>
      </div>

      {/* イベント駆動アーキテクチャとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">イベント駆動アーキテクチャとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-purple-400">イベント駆動アーキテクチャ</strong>は、
          「注文が作成された」「支払いが完了した」のような<strong className="text-purple-400">出来事(イベント)</strong>を
          発行し、それに関心のあるサービスがそれぞれ独立して反応する構成です。
        </p>
        <p className="text-gray-300 leading-relaxed">
          サービスAがサービスBのAPIを直接呼び出す同期的な連携と違い、AはイベントをPublish(発行)するだけで、
          誰がそれをSubscribe(購読)して何をするかを知る必要がありません。これによりサービス間の
          <strong className="text-purple-400">疎結合</strong>が実現します。
        </p>
      </section>

      {/* Pub/Subの仕組み */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">Pub/Subの仕組み</h2>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`Order Service --publish--> [ "OrderCreated" event ] --> Event Bus / Broker
                                                              |
                          +-----------------------------------+-----------------------------+
                          |                                    |                             |
                  Inventory Service                    Notification Service          Analytics Service
                  (subscribe)                           (subscribe)                   (subscribe)
                  在庫を引き当てる                        確認メールを送る               集計データを更新する`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          擬似コードで表すと、PublisherはSubscriberの存在を意識せずイベントを発行するだけです。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-3">
          <code className="text-gray-300 font-mono">{`// Publisher側(Order Service)
function createOrder(input):
    order = Order.create(input)
    save(order)
    eventBus.publish("OrderCreated", { orderId: order.id, items: order.items })
    // Inventory/Notification/Analyticsを直接呼び出さない

// Subscriber側(Inventory Service)
eventBus.subscribe("OrderCreated", (event) => {
    reserveInventory(event.items)  // 独立して在庫を引き当てる
})

// Subscriber側(Notification Service)
eventBus.subscribe("OrderCreated", (event) => {
    sendConfirmationEmail(event.orderId)  // 独立して通知を送る
})`}</code>
        </pre>
      </section>

      {/* 主なパターン */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">主なパターン</h2>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold text-sm">イベント通知(Event Notification)</p>
            <p className="text-gray-400 text-sm">「何が起きたか」を最小限の情報(IDなど)だけ通知し、詳細が必要な購読者は別途問い合わせる</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold text-sm">イベントキャリードステートトランスファー</p>
            <p className="text-gray-400 text-sm">イベントに必要なデータ本体を含めて配信し、購読者が問い合わせなしに処理を完結できるようにする</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold text-sm">イベントソーシング</p>
            <p className="text-gray-400 text-sm">状態そのものではなく、状態を変化させた一連のイベント列を記録の正とみなす(応用度の高いパターン)</p>
          </div>
        </div>
      </section>

      {/* メリットと注意点 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">メリットと注意点</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">メリット</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; PublisherとSubscriberが互いを知らずに済む疎結合な設計</li>
              <li>&#8226; 新しい購読者(機能)を追加してもPublisher側の変更が不要</li>
              <li>&#8226; 一時的な負荷の急増をキューがバッファとして吸収できる</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-rose-400 mb-2">注意点</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 処理は非同期になるため、即時の強い整合性は保証されない(結果整合性が前提)</li>
              <li>&#8226; イベントの重複配信・順序の乱れに耐える冪等な処理設計が必要</li>
              <li>&#8226; 処理の全体像を追うには分散トレーシングなどの仕組みが要る</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-purple-500/10 border border-purple-500/30">
        <h2 className="text-lg font-bold text-purple-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>Publisherはイベントを発行するだけで、Subscriberの存在を知らない疎結合な関係を作る</li>
          <li>イベント通知・イベントキャリードステートトランスファー・イベントソーシングなど複数のパターンがある</li>
          <li>非同期化によって疎結合と負荷吸収を得る代わりに、結果整合性や冪等性の設計、可観測性の確保が必要になる</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="purple" />
      </section>

      <LessonCompleteButton categoryId="architecture" lessonId="event-driven" color="purple" />
      <LessonNav lessons={lessons} currentId="event-driven" basePath="/learn/architecture" color="purple" />
    </div>
  );
}
