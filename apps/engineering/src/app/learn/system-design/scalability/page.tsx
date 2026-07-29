import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "スケールアップ(垂直スケーリング)の限界として適切なものはどれか？",
    options: [
      "台数を無限に増やせるので限界がない",
      "1台のマシンで積める性能(CPU/メモリ)には物理的・コスト的な上限があり、いずれ頭打ちになる",
      "垂直スケーリングは常に無料で行える",
      "垂直スケーリングを行うとアプリケーションコードの変更が必ず必要になる",
    ],
    answer: 1,
    explanation: "スケールアップは1台のマシンを増強する方法ですが、ハードウェアの性能上限やコストの急上昇により、いずれ限界に達します。",
  },
  {
    question: "アプリケーションサーバーを「ステートレス」に設計することがスケーラビリティにとって重要な理由はどれか？",
    options: [
      "ステートレスにするとデータベースが不要になるため",
      "セッション情報などの状態を特定のサーバーに保持しないことで、どのインスタンスがリクエストを処理しても同じ結果になり、水平スケーリングやロードバランシングがしやすくなるため",
      "ステートレスにすると常にレスポンスが速くなることが保証されるため",
      "ステートレスはセキュリティ上の脆弱性を完全になくす手法であるため",
    ],
    answer: 1,
    explanation: "状態をサーバーに保持しない設計にすることで、リクエストをどのインスタンスに振り分けても同じ結果が得られ、インスタンスの追加・削除が容易になります。",
  },
  {
    question: "システムのボトルネックを見つける際の考え方として適切なものはどれか？",
    options: [
      "常にCPUだけを疑えばよく、他の要因は考えなくてよい",
      "CPU・メモリ・ディスクI/O・ネットワーク・データベースなど、どこが最初に限界を迎えるかは構成によって異なるため、計測して特定する",
      "ボトルネックは常に一定で、システムによって変わることはない",
      "ボトルネックの特定にはコードを一切読む必要がない",
    ],
    answer: 1,
    explanation: "ボトルネックはシステムの構成やワークロードによって異なる場所に現れるため、推測ではなく計測(プロファイリングやメトリクス収集)によって特定する必要があります。",
  },
];

export default function ScalabilityLesson() {
  const lessons = getAllLessons("system-design");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">
          システムデザイン レッスン1
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">スケーラビリティの基本</h1>
        <p className="text-gray-400">
          アクセス増加に耐えるためのスケールアップとスケールアウトの違いと、システム設計における考慮点を学ぶ
        </p>
      </div>

      {/* スケーラビリティとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">スケーラビリティとは何か</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-cyan-400">スケーラビリティ</strong>とは、
          利用者数やデータ量、リクエスト数が増加しても、性能を維持したままシステムを拡張できる性質のことです。
        </p>
        <p className="text-gray-300 leading-relaxed">
          拡張の方向には大きく分けて2つのアプローチがあります。それぞれ得意なことと限界が異なるため、
          両者の違いを理解することがシステムデザインの出発点になります。
        </p>
      </section>

      {/* スケールアップとスケールアウト */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">スケールアップとスケールアウト</h2>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`Scale Up (垂直スケーリング)
+-------------------+       +-----------------------+
|   Server (small)  |  -->  |   Server (bigger CPU,  |
|   CPU 2 / RAM 4GB |       |   more RAM, more disk) |
+-------------------+       +-----------------------+

Scale Out (水平スケーリング)
+-------------------+       +--------+  +--------+  +--------+
|   Server (1台)     |  -->  | Server |  | Server |  | Server |
+-------------------+       +--------+  +--------+  +--------+
                              (同じ性能のサーバーを複数台並べる)`}</code>
        </pre>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-cyan-400 mb-2">スケールアップ(垂直)</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 既存の1台の性能(CPU/メモリ)を増強する</li>
              <li>&#8226; アプリケーションの変更なしに対応できることが多い</li>
              <li>&#8226; ハードウェアの上限・コストの急増でいずれ頭打ちになる</li>
              <li>&#8226; 単一障害点(SPOF)が残る</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-cyan-400 mb-2">スケールアウト(水平)</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 同じ役割のサーバーを複数台に増やして負荷を分散する</li>
              <li>&#8226; 理論上、台数を増やす限りスケールし続けられる</li>
              <li>&#8226; ロードバランサーやステートレス設計など前提となる工夫が必要</li>
              <li>&#8226; 1台が落ちても他が処理を継続でき、可用性も高めやすい</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ボトルネックの見つけ方 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ボトルネックの見つけ方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          スケーリングを検討する前に、まず「何が限界を迎えているのか」を計測することが重要です。
          CPU・メモリ・ディスクI/O・ネットワーク帯域・データベースの接続数など、限界の現れ方はシステムごとに異なります。
        </p>
        <p className="text-gray-300 leading-relaxed">
          例えば、アプリケーションサーバーをいくら水平にスケールしても、背後のデータベースが1台のままでは
          データベースが先に限界を迎え、全体の性能は頭打ちになります。ボトルネックはシステム全体を通して
          最も弱い箇所に現れるため、部分的な増強だけでは解決しないことがあります。
        </p>
      </section>

      {/* ステートレス設計の重要性 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ステートレス設計の重要性</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          水平スケーリングを機能させるには、アプリケーションサーバーが「状態を持たない(ステートレス)」ことが前提になります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`// NG: サーバーのメモリにセッション情報を保持(ステートフル)
function login(request):
    inMemorySessionStore[request.userId] = sessionData
    // このサーバー以外にリクエストが振られると情報が失われる

// OK: セッション情報を外部の共有ストアに保持(ステートレス)
function login(request):
    sharedSessionStore.save(request.userId, sessionData)
    // どのサーバーインスタンスがリクエストを受けても同じ結果になる`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          セッションのような状態は、Redisなどの共有ストアやクライアント側のトークンに持たせることで、
          ロードバランサーが自由にどのインスタンスにでもリクエストを振り分けられるようになります。
        </p>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
        <h2 className="text-lg font-bold text-cyan-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>スケールアップは1台の性能増強、スケールアウトは台数を増やす方式で、性質もコストも異なる</li>
          <li>ボトルネックはシステムごとに現れる場所が違うため、推測ではなく計測して特定する</li>
          <li>水平スケーリングを機能させるには、サーバーをステートレスに保つ設計が前提になる</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="cyan" />
      </section>

      <LessonCompleteButton categoryId="system-design" lessonId="scalability" color="cyan" />
      <LessonNav lessons={lessons} currentId="scalability" basePath="/learn/system-design" color="cyan" />
    </div>
  );
}
