import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "スケールアップとスケールアウトの違いとして正しいものはどれか？",
    options: [
      "スケールアップはサーバー台数を増やし、スケールアウトは1台の性能を上げること",
      "スケールアップは1台のマシンの性能(CPU/メモリ)を上げ、スケールアウトはマシンの台数を増やして負荷を分散すること",
      "両者はまったく同じ意味である",
      "スケールアウトは常にスケールアップより安価である",
    ],
    answer: 1,
    explanation: "スケールアップ(垂直スケーリング)は既存マシンの増強、スケールアウト(水平スケーリング)は台数を増やす方法で、性質もコスト構造も異なります。",
  },
  {
    question: "ロードバランサーの役割として最も適切なものはどれか？",
    options: [
      "データベースの整合性を保証する",
      "複数のサーバーにリクエストを振り分け、特定のサーバーへの負荷集中や単一障害点を避ける",
      "クライアントのブラウザキャッシュを管理する",
      "ソースコードのバージョン管理を行う",
    ],
    answer: 1,
    explanation: "ロードバランサーは受け取ったリクエストを複数のバックエンドに分散し、可用性とスケーラビリティを高める役割を持ちます。",
  },
  {
    question: "キャッシュ導入時に併せて検討すべき課題はどれか？",
    options: [
      "キャッシュは一度設定すれば無効化を考える必要はない",
      "キャッシュされたデータと元データとの整合性をどう保つか(無効化・TTL設計)",
      "キャッシュを使うとデータベースの設計が不要になる",
      "キャッシュはネットワーク帯域とは無関係である",
    ],
    answer: 1,
    explanation: "キャッシュは速度向上と引き換えに「元データとの不整合が生じうる」という課題を持つため、無効化戦略やTTLの設計が欠かせません。",
  },
  {
    question: "データベースのレプリケーションとシャーディングの違いとして正しいものはどれか？",
    options: [
      "レプリケーションはデータ全体のコピーを複数台に持たせ、シャーディングはデータを分割して別々のサーバーに配置する",
      "レプリケーションとシャーディングは同じ技術の別名である",
      "シャーディングは読み取り性能の向上のみを目的とし、書き込みには関与しない",
      "レプリケーションを行うと必ずデータが失われる",
    ],
    answer: 0,
    explanation: "レプリケーションは同じデータの複製を複数ノードに持つ(主に読み取りスケールや冗長化)手法、シャーディングはデータを分割して各ノードに配置する(書き込みも含めたスケール)手法です。",
  },
  {
    question: "メッセージキューを使った非同期処理の利点はどれか？",
    options: [
      "処理の呼び出し元と実行先を疎結合にし、急激な負荷変動を吸収できる",
      "常に即座に処理結果が返るようになる",
      "メッセージが失われても気にする必要がなくなる",
      "同期処理より必ず実装がシンプルになる",
    ],
    answer: 0,
    explanation: "メッセージキューはProducerとConsumerを疎結合にし、キューがバッファとして働くことで負荷の急増を吸収できますが、配信保証や冪等性の設計は別途必要です。",
  },
  {
    question: "CAP定理の正確な説明として適切なものはどれか？",
    options: [
      "一貫性・可用性・分断耐性の3つから、常に好きな2つを自由に選んで実装できる",
      "分散システムでネットワーク分断が起きた際、一貫性(Consistency)と可用性(Availability)のどちらを優先するかのトレードオフを示す(分断耐性は分散システムである以上ほぼ前提となる)",
      "CAP定理はデータベースの性能にのみ関する法則で、分散システム設計とは無関係である",
      "分断耐性を持たないシステムが最も推奨される構成である",
    ],
    answer: 1,
    explanation: "「3つから2つを選ぶ」という俗説は不正確です。正しくは、ネットワーク分断が発生した状況下で一貫性と可用性のどちらを優先するかを選ぶ、という定理です。",
  },
  {
    question: "強整合性と結果整合性の違いとして正しいものはどれか？",
    options: [
      "強整合性は更新後どの時点でアクセスしても最新の値が読める一方、結果整合性は一時的に古い値が読める可能性があるが最終的には値が収束する",
      "結果整合性の方が常にデータの正確性が高い",
      "強整合性はキャッシュを使わないことを意味する",
      "結果整合性はデータが失われることを前提とした設計である",
    ],
    answer: 0,
    explanation: "強整合性は即時の一貫した読み取りを保証する代わりに可用性やレイテンシで代償を払い、結果整合性は一時的な不一致を許容する代わりに可用性やスケーラビリティを得ます。",
  },
  {
    question: "システムのスケーラビリティを高める設計として重要な考え方はどれか？",
    options: [
      "サーバーにセッション状態を保持し、常に同じサーバーにリクエストを送る必要がある構成にする",
      "アプリケーションサーバーをできるだけステートレスにし、どのインスタンスがリクエストを処理しても同じ結果になるようにする",
      "スケーラビリティはハードウェアの性能だけで決まり、アプリケーション設計とは無関係である",
      "常に単一のサーバーで運用し続けることを目指す",
    ],
    answer: 1,
    explanation: "アプリケーションをステートレスに保つことで、ロードバランサーがどのインスタンスにリクエストを振り分けても正しく動作し、水平スケーリングがしやすくなります。",
  },
];

export default function SystemDesignLearnPage() {
  const lessons = getAllLessons("system-design");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-cyan-400 mb-2">システムデザイン</h1>
        <DifficultyBadge difficulty="advanced" />
        <p className="text-gray-400 mt-2">
          大量のアクセスやデータをどう捌くか。スケーラビリティ・分散データベース・非同期処理など、
          大規模システムを支える設計の基礎を学びましょう
        </p>
      </div>

      <ProgressBar categoryId="system-design" totalLessons={6} color="cyan" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/system-design" color="cyan" />
      </section>

      {/* システムデザインとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">システムデザインを学ぶ意味</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-cyan-400">システムデザイン</strong>は、ユーザー数やデータ量が増えても
          安定して動き続けるように、サーバー・データベース・通信の仕組みを設計する分野です。
          個々の機能が正しく動くことと、それが大量のリクエストに耐えられることは別の問題であり、
          後者を扱うのがこのコースのテーマです。
        </p>
        <p className="text-gray-300 leading-relaxed">
          分散システムには「速くする」「落ちないようにする」の裏に必ず
          <strong className="text-cyan-400">トレードオフ</strong>が存在します。
          一貫性と可用性、コストと冗長性など、何を優先し何を犠牲にするかを理解しながら学んでいきましょう。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128200;</div>
            <h3 className="font-semibold text-white mb-1">負荷に耐える</h3>
            <p className="text-sm text-gray-400">スケーリングと分散でアクセス増加を吸収する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9889;</div>
            <h3 className="font-semibold text-white mb-1">速さを保つ</h3>
            <p className="text-sm text-gray-400">キャッシュや非同期処理でレスポンスを高速化する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9878;</div>
            <h3 className="font-semibold text-white mb-1">トレードオフを見極める</h3>
            <p className="text-sm text-gray-400">一貫性・可用性・コストのバランスを判断する</p>
          </div>
        </div>
      </section>

      {/* 学習の流れ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このコースの学習の流れ</h2>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">スケーラビリティの基本</p>
              <p className="text-gray-400">スケールアップとスケールアウトの違いを理解する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">ロードバランシング</p>
              <p className="text-gray-400">複数サーバーへのリクエスト分散の仕組み</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">キャッシュ戦略</p>
              <p className="text-gray-400">速度と整合性のバランスを取る</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm font-bold shrink-0">4</span>
            <div>
              <p className="text-white font-semibold">データベースのスケーリング</p>
              <p className="text-gray-400">レプリケーションとシャーディング</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm font-bold shrink-0">5</span>
            <div>
              <p className="text-white font-semibold">メッセージキューと非同期処理</p>
              <p className="text-gray-400">処理を非同期化しシステムを疎結合にする</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm font-bold shrink-0">6</span>
            <div>
              <p className="text-white font-semibold">CAP定理と整合性モデル</p>
              <p className="text-gray-400">分散システムの一貫性と可用性のトレードオフ</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="cyan" />
      </section>
    </div>
  );
}
