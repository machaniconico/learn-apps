import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "レイヤードアーキテクチャにおける依存の向きのルールとして正しいものはどれか？",
    options: [
      "どの層からどの層へ依存してもよい",
      "上位層(プレゼンテーションに近い層)が下位層に依存し、逆方向には依存しない",
      "下位層が上位層のクラスを直接インスタンス化する",
      "すべての層が同じファイルにまとめられていればよい",
    ],
    answer: 1,
    explanation: "レイヤードアーキテクチャでは上位層が下位層のAPIを呼び出し、下位層は上位層を知らないという一方向の依存が基本原則です。",
  },
  {
    question: "クリーンアーキテクチャ・ヘキサゴナルアーキテクチャに共通する目的として最も適切なものはどれか？",
    options: [
      "フレームワークの機能をできるだけ多く使うこと",
      "ドメイン(ビジネスロジック)をフレームワークやDBなどの外部技術から独立させること",
      "テストコードを書かずに済ませること",
      "すべての処理を1つのクラスにまとめること",
    ],
    answer: 1,
    explanation: "どちらもビジネスロジックを中心に据え、外部技術への依存をインターフェース(ポート)越しに切り離すことでテスト容易性と技術の差し替え可能性を高めます。",
  },
  {
    question: "マイクロサービス化を検討する際の考え方として適切なものはどれか？",
    options: [
      "分割すればするほど無条件に保守性が上がるので、規模に関わらず最初から細かく分割すべき",
      "サービス分割は独立デプロイ・独立スケールの利点と引き換えに、分散システムの複雑さや運用コストが増える、というトレードオフとして検討する",
      "マイクロサービスを採用すればテストや監視の手間は不要になる",
      "チームの運用体制に関わらず、流行しているので採用すべき",
    ],
    answer: 1,
    explanation: "マイクロサービスは万能な正解ではなく、独立性という利点と、ネットワーク越しの通信・分散トランザクション・運用コストの増加という代償を天秤にかけて判断するトレードオフです。",
  },
  {
    question: "イベント駆動アーキテクチャでPub/Subを使う際に注意すべき点はどれか？",
    options: [
      "Publisherは必ずSubscriberの数を把握していなければならない",
      "同期呼び出しと同じく、処理順序と即時の整合性が常に保証される",
      "処理が非同期になるため結果整合性を前提とした設計や、イベントの重複・順序に対する考慮が必要になる",
      "Subscriberを増やすとPublisher側のコードを毎回書き換える必要がある",
    ],
    answer: 2,
    explanation: "Pub/Subは疎結合を実現しますが、処理が非同期に分散するため即時の強整合性は保証されず、重複配信や順序の乱れに耐える設計(冪等性など)が必要です。",
  },
  {
    question: "REST APIとGraphQL APIの使い分けについて適切な説明はどれか？",
    options: [
      "GraphQLは常にRESTの上位互換であり、RESTを使う理由はない",
      "RESTはリソース指向でキャッシュや仕様の単純さに強く、GraphQLはクライアントが必要なデータ形状を柔軟に指定できる代わりにキャッシュ設計や運用が複雑になりやすい、という適材適所の関係にある",
      "RESTはHTTPを使わない",
      "GraphQLはデータベースの代替である",
    ],
    answer: 1,
    explanation: "RESTとGraphQLはどちらも一長一短があり、要件(キャッシュのしやすさ、クライアントの多様性、オーバーフェッチの回避など)に応じて選択するものです。",
  },
  {
    question: "API設計でバージョニングや一貫したエラーレスポンス形式を用意する目的として適切なものはどれか？",
    options: [
      "APIの利用者を減らすため",
      "既存のクライアントを壊さずに変更を加え、エラー発生時にクライアント側が機械的に処理しやすくするため",
      "レスポンス速度を意図的に遅くするため",
      "ドキュメントを書かなくて済むようにするため",
    ],
    answer: 1,
    explanation: "バージョニングは後方互換性を保ちながら変更を進めるための仕組みであり、一貫したエラー形式はクライアント側のエラーハンドリングを簡潔にします。",
  },
  {
    question: "ADR(Architecture Decision Record)に必ず含めるべき要素はどれか？",
    options: [
      "決定した本人の個人的な感想のみ",
      "背景(Context)・決定内容(Decision)・その結果生じる影響(Consequences)",
      "決定に反対した人の名前のみ",
      "プロジェクトの予算総額のみ",
    ],
    answer: 1,
    explanation: "ADRは「なぜその決定に至ったか」「何を決めたか」「その結果どんな影響(良い面・悪い面双方)があるか」を残すことで、後から振り返れる記録になります。",
  },
  {
    question: "アーキテクチャ選定における一般的な判断姿勢として適切なものはどれか？",
    options: [
      "常に最も複雑で高度なアーキテクチャを選ぶべきである",
      "プロジェクトの規模・チーム体制・将来の変更可能性とのトレードオフを踏まえ、過不足のない構造を選ぶべきである",
      "一度決めたアーキテクチャは記録も見直しも不要である",
      "アーキテクチャはコードを書き始めてから考えればよい",
    ],
    answer: 1,
    explanation: "アーキテクチャに唯一の正解はなく、規模や変更頻度、チームの習熟度に見合った過不足のない構造を選び、必要なら記録を残して後から見直すのが実践的な姿勢です。",
  },
];

export default function ArchitectureLearnPage() {
  const lessons = getAllLessons("architecture");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-purple-400 mb-2">アーキテクチャ</h1>
        <DifficultyBadge difficulty="advanced" />
        <p className="text-gray-400 mt-2">
          システム全体の構造をどう組み立てるか。層の分け方から分散システムへの分割まで、規模に応じた設計判断を学びましょう
        </p>
      </div>

      <ProgressBar categoryId="architecture" totalLessons={6} color="purple" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/architecture" color="purple" />
      </section>

      {/* アーキテクチャとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">アーキテクチャを学ぶ意味</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-purple-400">アーキテクチャ</strong>とは、システムをどのような単位に分割し、
          それぞれがどう責任を持ち、どう連携するかという全体構造の設計です。個々のクラスやメソッドの設計原則
          (SOLIDなど)がミクロな視点だとすれば、アーキテクチャはシステム全体を俯瞰するマクロな視点にあたります。
        </p>
        <p className="text-gray-300 leading-relaxed">
          このコースで扱うアーキテクチャに「唯一の正解」はありません。どれも
          <strong className="text-purple-400">トレードオフ</strong>を伴う選択肢であり、
          プロジェクトの規模・チームの体制・将来の変化に対する要求によって適切な答えが変わります。
          それぞれの利点だけでなく、代償として何を引き受けることになるかを合わせて理解していきましょう。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128736;</div>
            <h3 className="font-semibold text-white mb-1">構造を分ける</h3>
            <p className="text-sm text-gray-400">層・境界・サービス単位で責任を分割する考え方</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9878;</div>
            <h3 className="font-semibold text-white mb-1">トレードオフで選ぶ</h3>
            <p className="text-sm text-gray-400">どの構造にも利点と代償があることを踏まえて判断する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128221;</div>
            <h3 className="font-semibold text-white mb-1">決定を記録する</h3>
            <p className="text-sm text-gray-400">ADRなどで判断の背景を残し、後から見直せるようにする</p>
          </div>
        </div>
      </section>

      {/* 学習の流れ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このコースの学習の流れ</h2>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">レイヤードアーキテクチャ</p>
              <p className="text-gray-400">層に分けてシステムを構成する最も基本的な考え方</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">クリーンアーキテクチャとヘキサゴナル</p>
              <p className="text-gray-400">ドメインを外部技術から切り離す設計</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">モノリスとマイクロサービス</p>
              <p className="text-gray-400">デプロイ単位をどう分割するかのトレードオフ</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm font-bold shrink-0">4</span>
            <div>
              <p className="text-white font-semibold">イベント駆動アーキテクチャ</p>
              <p className="text-gray-400">Pub/Subでサービス間を疎結合につなぐ</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm font-bold shrink-0">5</span>
            <div>
              <p className="text-white font-semibold">API設計</p>
              <p className="text-gray-400">REST/GraphQLなどAPIスタイルの選び方</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm font-bold shrink-0">6</span>
            <div>
              <p className="text-white font-semibold">アーキテクチャ決定とADR</p>
              <p className="text-gray-400">設計判断の理由を記録し、後から振り返れるようにする</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="purple" />
      </section>
    </div>
  );
}
