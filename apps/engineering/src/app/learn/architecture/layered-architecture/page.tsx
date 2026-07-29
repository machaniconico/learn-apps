import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "レイヤードアーキテクチャで「上位層は下位層に依存し、下位層は上位層を知らない」というルールを破っている状態はどれか？",
    options: [
      "Application層がDomain層のクラスを呼び出している",
      "Infrastructure層のリポジトリ実装が、Presentation層のコントローラークラスを直接importして使っている",
      "Presentation層がApplication層のユースケースを呼び出している",
      "Domain層が外部のライブラリに一切依存していない",
    ],
    answer: 1,
    explanation: "最下層であるInfrastructure層が最上層のPresentation層に依存するのは、レイヤードアーキテクチャの依存方向のルールに反する典型例です。下位層は上位層の存在を知るべきではありません。",
  },
  {
    question: "レイヤードアーキテクチャのデメリットとして適切なものはどれか？",
    options: [
      "層を分けることで責任の所在が一切わからなくなる",
      "単純な処理でも各層を経由する分、コードの記述量や呼び出しのオーバーヘッドが増えることがある",
      "テストが一切書けなくなる",
      "複数人でのチーム開発ができなくなる",
    ],
    answer: 1,
    explanation: "層を分けることで見通しは良くなりますが、小さな処理でも各層のクラス・インターフェースを経由する分、記述量や呼び出しの段数が増えるというコストがあります。",
  },
  {
    question: "小規模なプロジェクトで4層すべてを厳密に分離することについて、適切な考え方はどれか？",
    options: [
      "規模に関わらず常に4層を厳密に分離すべきであり、例外は許されない",
      "プロジェクトの規模や複雑さに見合わない過剰な分割は、かえって開発速度を落とすことがあるため、必要な粒度を見極めるべき",
      "レイヤードアーキテクチャは大規模プロジェクトでは絶対に使うべきではない",
      "層を分けるかどうかはコードの見た目の問題であり、保守性には影響しない",
    ],
    answer: 1,
    explanation: "アーキテクチャは規模に応じたトレードオフです。小規模なプロジェクトで過度に層を分割すると、間接参照が増えるだけで恩恵が薄いことがあります。",
  },
];

export default function LayeredArchitectureLesson() {
  const lessons = getAllLessons("architecture");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 mb-4">
          アーキテクチャ レッスン1
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">レイヤードアーキテクチャ</h1>
        <p className="text-gray-400">
          プレゼンテーション・ビジネスロジック・データアクセスなど層に分けてシステムを構成するレイヤードアーキテクチャの原則を学ぶ
        </p>
      </div>

      {/* レイヤードアーキテクチャとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">レイヤードアーキテクチャとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-purple-400">レイヤードアーキテクチャ</strong>は、システムを役割ごとの「層(レイヤー)」に
          水平に分割する、最も古典的で広く使われているアーキテクチャパターンです。それぞれの層は特定の関心事だけを
          担当し、隣接する層とだけやり取りします。
        </p>
        <p className="text-gray-300 leading-relaxed">
          目的は<strong className="text-purple-400">関心の分離</strong>です。「画面の表示方法」と「ビジネスルール」と
          「データの永続化方法」を1つのクラスに混在させると、どれか1つを変更したいだけなのに全体を読み解く必要が
          出てきます。層を分けることで、変更の影響範囲を局所化できます。
        </p>
      </section>

      {/* 典型的な4層構成 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">典型的な4層構成</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          層の数や名前は文献によって異なりますが、代表的には次の4層に分けられます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`+-------------------------------------+
|  1. Presentation Layer               |
+-------------------------------------+
|  2. Application Layer                |
+-------------------------------------+
|  3. Domain Layer                     |
+-------------------------------------+
|  4. Infrastructure Layer             |
+-------------------------------------+

  depends on (top -> bottom, one direction only)`}</code>
        </pre>
        <div className="grid md:grid-cols-2 gap-3 mt-4 text-sm">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold">1. Presentation Layer(プレゼンテーション層)</p>
            <p className="text-gray-400">画面表示・APIハンドラなど、外部との入出力を担当</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold">2. Application Layer(アプリケーション層)</p>
            <p className="text-gray-400">ユースケースの処理フローを組み立てる</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold">3. Domain Layer(ドメイン層)</p>
            <p className="text-gray-400">ビジネスルールそのものを表現する中核</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold">4. Infrastructure Layer(インフラ層)</p>
            <p className="text-gray-400">DBアクセス・外部API呼び出しなど技術的な実現手段</p>
          </div>
        </div>
      </section>

      {/* 依存の向きのルール */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">依存の向きのルール</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          レイヤードアーキテクチャの核となるルールは単純です。<strong className="text-purple-400">上位層は下位層を呼び出せるが、
          下位層は上位層のことを一切知らない</strong>、という一方向の依存です。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          擬似コードで表すと次のような呼び出し関係になります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`// OK: 上位層 -> 下位層
function PresentationHandler(request):
    result = ApplicationService.execute(request)
    return renderResponse(result)

function ApplicationService.execute(input):
    entity = DomainRule.apply(input)
    InfrastructureRepository.save(entity)

// NG: 下位層 -> 上位層への逆依存
function InfrastructureRepository.save(entity):
    PresentationHandler.notifyUser(entity)  // 違反: 下位層が上位層を知っている`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          この逆依存が発生すると、Infrastructure層の変更がPresentation層に波及したり、
          Infrastructure層を単体でテストできなくなったりします。
        </p>
      </section>

      {/* メリットとトレードオフ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">メリットとトレードオフ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          レイヤードアーキテクチャは万能ではなく、次のようなメリットと代償を天秤にかけて採用します。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">メリット</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 変更の影響範囲が層の中に留まりやすい</li>
              <li>&#8226; 新しいメンバーが「どこに何を書くか」を理解しやすい</li>
              <li>&#8226; 各層を独立してテストしやすい</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-rose-400 mb-2">代償・注意点</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 単純な処理でも複数層を経由し、記述量が増えやすい</li>
              <li>&#8226; 層の分け方が曖昧だと、Domain層が薄い「anemic」な構造になりやすい</li>
              <li>&#8226; 小規模プロジェクトでは過剰設計になりうる</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-purple-500/10 border border-purple-500/30">
        <h2 className="text-lg font-bold text-purple-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>レイヤードアーキテクチャは責任ごとに層を分け、上位層→下位層への一方向の依存を保つ</li>
          <li>典型的にはPresentation / Application / Domain / Infrastructureの4層に分けられる</li>
          <li>層を分ける恩恵と、間接参照が増えるコストはトレードオフであり、規模に応じて粒度を調整する</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="purple" />
      </section>

      <LessonCompleteButton categoryId="architecture" lessonId="layered-architecture" color="purple" />
      <LessonNav lessons={lessons} currentId="layered-architecture" basePath="/learn/architecture" color="purple" />
    </div>
  );
}
