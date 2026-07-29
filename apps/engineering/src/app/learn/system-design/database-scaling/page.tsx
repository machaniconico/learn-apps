import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "データベースのレプリケーションの主な目的として適切なものはどれか？",
    options: [
      "データを分割して別々のサーバーに保存することで書き込みを高速化すること",
      "同じデータの複製を複数のノードに持たせることで、読み取りの負荷分散や障害時の冗長性を確保すること",
      "レプリケーションを行うとデータベースのスキーマ変更が不要になること",
      "レプリケーションは常にデータを暗号化する機能である",
    ],
    answer: 1,
    explanation: "レプリケーションは同一データの複製を複数ノードに持つ手法で、主に読み取りのスケールアウトや、障害時にフェイルオーバー先として使う冗長化を目的とします。",
  },
  {
    question: "シャーディングにおける「パーティションキー」の役割として適切なものはどれか？",
    options: [
      "どのデータがどのシャード(分割されたDB)に格納されるかを決定するための基準となるキー",
      "パーティションキーはデータベースのパスワードを表す",
      "パーティションキーを設定すると、すべてのクエリが自動的に高速化される",
      "パーティションキーはレプリケーションの設定にのみ使われる",
    ],
    answer: 0,
    explanation: "パーティションキーは、あるレコードがどのシャードに配置されるかを決めるための値(例: ユーザーIDなど)で、選び方次第でデータの偏りやクエリ効率が大きく変わります。",
  },
  {
    question: "シャーディングによって新たに生じる課題として適切なものはどれか？",
    options: [
      "シャード分割後は一切のクエリが実行できなくなる",
      "複数のシャードにまたがる結合(JOIN)や集計クエリが難しくなり、アプリケーション側での対応やデータの偏り(ホットスポット)への配慮が必要になる",
      "シャーディングを行うとデータの整合性が自動的に保証される",
      "シャーディングは読み取り専用のシステムにしか適用できない",
    ],
    answer: 1,
    explanation: "シャーディングはデータを複数のノードに分割するため、単一DBなら簡単だったクロスシャードの結合・集計クエリが難しくなり、パーティションキーの選び方次第で特定シャードへの偏り(ホットスポット)が生じることもあります。",
  },
];

export default function DatabaseScalingLesson() {
  const lessons = getAllLessons("system-design");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">
          システムデザイン レッスン4
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">データベースのスケーリング</h1>
        <p className="text-gray-400">
          レプリケーション・シャーディングなどデータベースを水平・垂直にスケールさせる手法を学ぶ
        </p>
      </div>

      {/* 垂直スケーリングの限界 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">垂直スケーリングの限界</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          データベースもアプリケーションサーバーと同様、まずは1台のマシンの性能(CPU/メモリ/ディスク)を
          増強する垂直スケーリングで対応することが多いですが、データ量やアクセス数が一定を超えると
          物理的な上限やコストの急増によって限界を迎えます。そこで登場するのが
          <strong className="text-cyan-400">レプリケーション</strong>と<strong className="text-cyan-400">シャーディング</strong>という
          水平方向の対処法です。
        </p>
      </section>

      {/* レプリケーション */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">レプリケーション(読み取りレプリカ)</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          レプリケーションは、同じデータの複製を複数のノードに持たせる手法です。典型的な構成では、
          書き込みを1台の<strong className="text-cyan-400">プライマリ(Primary)</strong>に集約し、
          複数の<strong className="text-cyan-400">レプリカ(Replica)</strong>が読み取り専用として複製を保持します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`Write requests --> Primary DB
                       |
             replicate (非同期 or 同期)
                       |
        +--------------+--------------+
        v                              v
   Replica DB 1                  Replica DB 2
        ^                              ^
        +------ Read requests ---------+`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          読み取りリクエストをレプリカに分散させることで、プライマリの負荷を下げつつ読み取り性能をスケールできます。
          非同期レプリケーションの場合、プライマリへの書き込み直後はレプリカにまだ反映されていない
          「レプリケーション遅延」が生じうる点に注意が必要です。
        </p>
      </section>

      {/* シャーディング */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">シャーディング(水平分割)</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          シャーディングは、データそのものを複数のノード(シャード)に分割して配置する手法です。
          レプリケーションが「同じデータの複製」なのに対し、シャーディングは「異なるデータを別々の場所に置く」点が異なります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`Partition Key: user_id % 3

  user_id = 1, 4, 7, ... --> Shard 0
  user_id = 2, 5, 8, ... --> Shard 1
  user_id = 0, 3, 6, ... --> Shard 2

Application --> Router --+--> Shard 0 (users 1,4,7,...)
                          +--> Shard 1 (users 2,5,8,...)
                          +--> Shard 2 (users 0,3,6,...)`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          パーティションキーの選び方によって、特定のシャードにデータやアクセスが偏る「ホットスポット」が
          発生することがあるため、キー設計は慎重に行う必要があります。
        </p>
      </section>

      {/* トレードオフ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">トレードオフ</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-cyan-400 mb-2">レプリケーション</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 読み取りをスケールでき、障害時の冗長性も得られる</li>
              <li>&#8226; 書き込みは基本的にプライマリ1台のままでボトルネックになりやすい</li>
              <li>&#8226; 非同期レプリケーションではレプリケーション遅延が発生しうる</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-cyan-400 mb-2">シャーディング</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 書き込みも含めてスケールでき、データ量の増加にも対応できる</li>
              <li>&#8226; 複数シャードをまたぐ結合・集計クエリが難しくなる</li>
              <li>&#8226; パーティションキー次第でデータ・アクセスの偏りが生じる</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
        <h2 className="text-lg font-bold text-cyan-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>垂直スケーリングには限界があり、水平方向のレプリケーション・シャーディングが必要になる</li>
          <li>レプリケーションは同じデータの複製で読み取りスケールと冗長性、シャーディングはデータ分割で書き込みも含めたスケールを実現する</li>
          <li>どちらもクロスノードの整合性・クエリの複雑さという代償を伴うため、必要性を見極めて導入する</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="cyan" />
      </section>

      <LessonCompleteButton categoryId="system-design" lessonId="database-scaling" color="cyan" />
      <LessonNav lessons={lessons} currentId="database-scaling" basePath="/learn/system-design" color="cyan" />
    </div>
  );
}
