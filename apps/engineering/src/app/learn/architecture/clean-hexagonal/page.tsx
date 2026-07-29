import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "クリーンアーキテクチャにおける依存の方向のルールとして正しいものはどれか？",
    options: [
      "依存は常に「内側(ドメイン)から外側(フレームワーク)」へ向かう",
      "依存は常に「外側(フレームワーク)から内側(ドメイン)」へ向かい、内側は外側の存在を知らない",
      "内側と外側は自由に双方向で依存してよい",
      "依存の方向という概念自体が存在しない",
    ],
    answer: 1,
    explanation: "クリーンアーキテクチャの核となる規則は「依存性のルール」で、依存は必ず外側から内側へ向かい、ドメイン(Entities/Use Cases)はフレームワークやDBの存在を知りません。",
  },
  {
    question: "ヘキサゴナルアーキテクチャの「ポート」と「アダプター」の関係として正しいものはどれか？",
    options: [
      "ポートはアプリケーション側が定義するインターフェース、アダプターはそれを実装しDBや外部APIなど具体的な技術に接続する部品",
      "ポートは外部のライブラリそのもの、アダプターはアプリケーションのビジネスロジックそのもの",
      "ポートとアダプターは同じものを指す別名であり、区別する意味はない",
      "アダプターはアプリケーション内部のドメインロジックであり、ポートは無関係な外部サービスである",
    ],
    answer: 0,
    explanation: "ポートはアプリケーションが必要とする操作を抽象化したインターフェースで、アダプターがそれを具体的な技術(DB、外部API、UIなど)に接続する実装を提供します。",
  },
  {
    question: "クリーンアーキテクチャ・ヘキサゴナルアーキテクチャを採用する際に考慮すべき点はどれか？",
    options: [
      "抽象化の層が増えるため、小規模で変化の少ないプロジェクトでは過剰設計になりうる",
      "これらのアーキテクチャを使えば設計判断は一切不要になる",
      "テストが書きにくくなるというデメリットしかない",
      "外部技術への依存が逆に増えてしまう",
    ],
    answer: 0,
    explanation: "ドメインを外部技術から独立させる恩恵(テスト容易性・技術の差し替え可能性)がある一方、インターフェースや層が増えることでコード量が増え、小規模プロジェクトでは費用対効果が見合わないことがあります。",
  },
];

export default function CleanHexagonalLesson() {
  const lessons = getAllLessons("architecture");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 mb-4">
          アーキテクチャ レッスン2
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">クリーンアーキテクチャとヘキサゴナル</h1>
        <p className="text-gray-400">
          ドメインを中心に据え外部依存を切り離すクリーンアーキテクチャとヘキサゴナルアーキテクチャの考え方を学ぶ
        </p>
      </div>

      {/* なぜ外部依存を切り離すのか */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">なぜ「外部依存を切り離す」のか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ビジネスロジックのクラスが特定のDBライブラリやWebフレームワークのAPIに直接依存していると、
          そのフレームワークやDBを変更・アップデートするたびにビジネスロジックまで書き換える必要が出てきます。
          また、DBに接続しないとビジネスロジックのテストすら実行できなくなってしまいます。
        </p>
        <p className="text-gray-300 leading-relaxed">
          <strong className="text-purple-400">クリーンアーキテクチャ</strong>と<strong className="text-purple-400">ヘキサゴナルアーキテクチャ
          (ポート&amp;アダプター)</strong>は、どちらも「ビジネスロジック(ドメイン)を中心に据え、
          フレームワークやDBなどの技術的な詳細を周辺の交換可能な部品として扱う」という同じ思想を、
          異なる図で表現したものです。
        </p>
      </section>

      {/* クリーンアーキテクチャの同心円構造 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">クリーンアーキテクチャの同心円構造</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Robert C. Martinが提唱したクリーンアーキテクチャは、同心円でシステムを表現します。
          円の内側に行くほど抽象度が高く、外側に行くほど具体的な技術に近づきます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`+-------------------------------------------------+
|  Frameworks & Drivers (Web, DB, UI)              |
|  +---------------------------------------------+ |
|  |  Interface Adapters (Controller, Gateway)    | |
|  |  +-------------------------------------------+
|  |  |  Application Business Rules (Use Cases)  |||
|  |  |  +---------------------------------------+||
|  |  |  |  Enterprise Business Rules (Entities) |||
|  |  |  +---------------------------------------+||
|  |  +-------------------------------------------+
|  +---------------------------------------------+ |
+-------------------------------------------------+

  dependency rule: outer -> inner のみ`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          最も内側のEntities(ドメインモデル)は何にも依存せず、外側のUse Casesがそれを利用し、
          さらに外側のController/Gatewayが技術的な入出力を仲介し、最外周のフレームワークやDBがそれを実行します。
        </p>
      </section>

      {/* ヘキサゴナルアーキテクチャ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ヘキサゴナルアーキテクチャ(ポート&amp;アダプター)</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Alistair Cockburnが提唱したヘキサゴナルアーキテクチャは、アプリケーションを中心に置き、
          外部とのやり取りをすべて「ポート(インターフェース)」と「アダプター(実装)」の組で表現します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`HTTP Adapter --- Port ---+
                          |
CLI Adapter  --- Port ---+--[ Application Core / Domain ]--+--- Port --- DB Adapter
                          |                                 |
Test Adapter --- Port ---+                                 +--- Port --- Email Adapter

  左側: Application を駆動する側 (driving/primary adapters)
  右側: Application が駆動する側 (driven/secondary adapters)`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          擬似コードで表すと、アプリケーション中核はポート(インターフェース)だけを知っています。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-3">
          <code className="text-gray-300 font-mono">{`// Port(アプリケーション側が定義するインターフェース)
interface OrderRepositoryPort:
    findById(id): Order
    save(order): void

// Application Core はポートにのみ依存する
class PlaceOrderUseCase:
    constructor(repo: OrderRepositoryPort)
    execute(input):
        order = Order.create(input)
        repo.save(order)

// Adapter(具体的な技術を実装する側)
class PostgresOrderRepositoryAdapter implements OrderRepositoryPort:
    findById(id): // PostgreSQLへのクエリ
    save(order):  // PostgreSQLへの書き込み

class InMemoryOrderRepositoryAdapter implements OrderRepositoryPort:
    findById(id): // テスト用のインメモリ実装
    save(order):  // テスト用のインメモリ実装`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          テスト時はInMemoryアダプターに差し替えるだけで、DBなしにユースケースのロジックを検証できます。
        </p>
      </section>

      {/* 適用判断とコスト */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">適用判断とコスト</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          どちらのアーキテクチャも「ビジネスロジックを技術の変化から守る」という価値がありますが、
          その代償としてインターフェースの定義やアダプターの実装が増え、コード量・ファイル数は増加します。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-purple-400 font-bold shrink-0 w-32">向いている場面</span>
            <p className="text-gray-300 text-sm">ドメインロジックが複雑・長期運用される・DBやフレームワークの変更可能性がある</p>
          </div>
          <div className="flex gap-3 items-start p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-purple-400 font-bold shrink-0 w-32">向いていない場面</span>
            <p className="text-gray-300 text-sm">単純なCRUD中心の小規模アプリ、短命なプロトタイプ、ドメインロジックがほぼ存在しない場合</p>
          </div>
        </div>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-purple-500/10 border border-purple-500/30">
        <h2 className="text-lg font-bold text-purple-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>クリーンアーキテクチャは同心円、ヘキサゴナルはポート&amp;アダプターで「外側から内側への依存」を表現する</li>
          <li>ドメイン(ビジネスロジック)は外部技術のインターフェースを知らず、外側の実装を差し替え可能にする</li>
          <li>ドメインの複雑さに見合わない場合は過剰設計になりうるため、プロジェクトの性質に応じて採否を判断する</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="purple" />
      </section>

      <LessonCompleteButton categoryId="architecture" lessonId="clean-hexagonal" color="purple" />
      <LessonNav lessons={lessons} currentId="clean-hexagonal" basePath="/learn/architecture" color="purple" />
    </div>
  );
}
