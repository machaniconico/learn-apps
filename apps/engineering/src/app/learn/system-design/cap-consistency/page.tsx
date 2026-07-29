import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "CAP定理の正確な内容として適切なものはどれか？",
    options: [
      "一貫性(Consistency)・可用性(Availability)・分断耐性(Partition tolerance)の3つから、常に自由に2つだけを選んで実装できる",
      "分散システムでネットワーク分断が発生した際、一貫性と可用性のどちらを優先するかというトレードオフを示す定理である",
      "CAP定理はデータベースを使わないシステムにのみ適用される",
      "分断耐性を持たないシステムほど信頼性が高いと結論づける定理である",
    ],
    answer: 1,
    explanation: "「3つから2つを選べる」という説明はよくある誤解です。正確には、分散システムである以上ネットワーク分断は避けられない前提となり、分断が起きた際に一貫性と可用性のどちらを優先するかを問う定理です。",
  },
  {
    question: "分断耐性(Partition tolerance)が「事実上前提」とされる理由として適切なものはどれか？",
    options: [
      "分断耐性は開発者の努力次第で完全に無くせる性質だから",
      "複数ノードにまたがる分散システムでは、ネットワーク分断(通信の遮断・遅延)がいつか必ず起こりうるため、それに備えない設計は現実的でないから",
      "分断耐性は一貫性や可用性より重要度が低いから",
      "分断耐性は単一サーバー構成のシステムにのみ関係するから",
    ],
    answer: 1,
    explanation: "ネットワークは物理的に切断や遅延が起こりうるため、複数ノードで構成される分散システムにおいて分断耐性を持たない選択肢は現実的ではなく、CP系かAP系かという議論が中心になります。",
  },
  {
    question: "CP系のシステムが分断発生時に取る挙動として適切なものはどれか？",
    options: [
      "分断が起きても常に全ノードが応答を返し続ける",
      "一貫性を優先するため、最新の状態を保証できないノードは、分断が解消するまで応答を拒否したりエラーを返したりすることがある",
      "分断が起きると自動的にデータを削除する",
      "CP系のシステムは分断への対応を一切考慮していない",
    ],
    answer: 1,
    explanation: "CP系(Consistency優先)のシステムは、分断中に古い/不確かなデータを返すくらいなら、一貫性を保証できるまで応答を拒否する(可用性を犠牲にする)という挙動を取ります。",
  },
  {
    question: "強整合性と結果整合性の違いとして適切なものはどれか？",
    options: [
      "強整合性は更新後のどの時点で読んでも必ず最新の値を返すことを保証するが、その分レイテンシや可用性の面でコストがかかる。結果整合性は一時的に古い値を返しうるが最終的には値が収束し、可用性やスケーラビリティを得やすい",
      "結果整合性は常にデータが失われることを意味する",
      "強整合性はキャッシュを使わないことを意味する用語である",
      "強整合性と結果整合性に実質的な違いはない",
    ],
    answer: 0,
    explanation: "強整合性は即時の一貫した読み取りを保証する代わりに可用性やレイテンシの面で代償を払い、結果整合性は一時的な不一致を許容する代わりに可用性やスケーラビリティで有利になります。",
  },
];

export default function CapConsistencyLesson() {
  const lessons = getAllLessons("system-design");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">
          システムデザイン レッスン6
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">CAP定理と整合性モデル</h1>
        <p className="text-gray-400">
          分散システムにおける一貫性・可用性・分断耐性のトレードオフを示すCAP定理と整合性モデルの種類を学ぶ
        </p>
      </div>

      {/* CAP定理の正確な意味 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">CAP定理の正確な意味</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          CAP定理は「一貫性(Consistency)・可用性(Availability)・分断耐性(Partition tolerance)の
          3つのうち、好きな2つを自由に選んで実装できる」としばしば俗説的に説明されますが、これは正確ではありません。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          正確には、<strong className="text-cyan-400">分散システムでネットワーク分断が実際に発生した際に、
          一貫性(C)と可用性(A)のどちらを優先するかを選ばなければならない</strong>、というトレードオフを示す定理です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`Node A <---- network ----> Node B
             (通信が分断された状態)

  Node A にだけ書き込みリクエストが来た場合:

  選択肢1 (Consistency優先 = CP):
    Node B と同期できないので、Node A は応答を拒否/エラーを返す
    -> 一貫性は守られるが、可用性が失われる

  選択肢2 (Availability優先 = AP):
    Node A は同期できないまま書き込みに応答する
    -> 可用性は保たれるが、Node A と Node B の間に一時的な不整合が生じる`}</code>
        </pre>
      </section>

      {/* なぜPは事実上必須なのか */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">なぜP(分断耐性)は事実上前提なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          複数のノードが物理的に離れたネットワークで通信する以上、ケーブルの断線・スイッチの故障・
          一時的な遅延などによる<strong className="text-cyan-400">分断</strong>はいつか必ず起こりえます。
          分断が起きないことを前提にしたシステムは、分散システムとして現実的ではありません。
        </p>
        <p className="text-gray-300 leading-relaxed">
          そのため実務上の議論は「CかAかPか」の3択ではなく、「分断が起きた瞬間に、CとAのどちらを優先する設計にするか」
          という<strong className="text-cyan-400">CP系かAP系か</strong>の選択にほぼ収束します。
        </p>
      </section>

      {/* CP系とAP系の具体例 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">CP系とAP系の具体例</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-cyan-400 mb-2">CP系(一貫性を優先)</h3>
            <p className="text-gray-400 text-sm mb-2">分断中は不確かな応答をするくらいなら、応答を拒否する</p>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 銀行の残高更新など、古い値を返すことが許されない用途</li>
              <li>&#8226; 一部の分散データベースの強整合モード</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-cyan-400 mb-2">AP系(可用性を優先)</h3>
            <p className="text-gray-400 text-sm mb-2">分断中でも応答を返し続け、後で整合性を収束させる</p>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; SNSの「いいね」数のような、多少古くても致命的でない情報</li>
              <li>&#8226; 一部のNoSQLデータベースの結果整合モード</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 整合性モデルの種類 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">整合性モデルの種類</h2>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold text-sm">強整合性(Strong Consistency)</p>
            <p className="text-gray-400 text-sm">更新後、どのノードにアクセスしても必ず最新の値が返る。実現にはノード間の同期コストがかかる</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold text-sm">結果整合性(Eventual Consistency)</p>
            <p className="text-gray-400 text-sm">更新直後は古い値が返ることがあるが、時間が経てば最終的にすべてのノードの値が収束する</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold text-sm">因果整合性(Causal Consistency)</p>
            <p className="text-gray-400 text-sm">因果関係のある操作(例: 投稿とその返信)の順序だけは保証し、無関係な操作の順序は保証しない中間的なモデル</p>
          </div>
        </div>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
        <h2 className="text-lg font-bold text-cyan-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>CAP定理は「3つから2つを選ぶ」俗説ではなく、「分断発生時にCとAのどちらを優先するか」を示す定理</li>
          <li>分散システムである以上、分断耐性(P)は事実上の前提となり、議論の中心はCP系かAP系かになる</li>
          <li>強整合性・結果整合性・因果整合性など、扱うデータの性質に応じた整合性モデルを選択する</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="cyan" />
      </section>

      <LessonCompleteButton categoryId="system-design" lessonId="cap-consistency" color="cyan" />
      <LessonNav lessons={lessons} currentId="cap-consistency" basePath="/learn/system-design" color="cyan" />
    </div>
  );
}
