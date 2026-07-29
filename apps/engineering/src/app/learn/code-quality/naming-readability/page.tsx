import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function NamingReadabilityLesson() {
  const lessons = getAllLessons("code-quality");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">コード品質 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">命名と可読性</h1>
        <p className="text-gray-400">変数・関数・クラスの命名がコードの可読性に与える影響と、良い名前を選ぶための指針を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">名前はコードの一番のドキュメント</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コメントを書かなくても、<strong className="text-blue-400">名前そのものが意図を語る</strong>のが理想です。
          良い名前は「これは何のためのものか」「何をするものか」を読み手に瞬時に伝えます。
          逆に悪い名前は、読むたびに実装を追いかけて意味を推測する手間を発生させます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm mt-3">
          <code className="text-gray-300">{`// 悪い例: 何のデータか、何をする関数か分からない
function calc(d, x) {
  return d.filter(i => i.s === x).length;
}

// 良い例: 名前だけで意図が読み取れる
function countOrdersByStatus(orders, status) {
  return orders.filter(order => order.status === status).length;
}`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">良い名前をつけるための指針</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">1. 意図を明確にする</h3>
            <p className="text-gray-300 text-sm">
              <code className="text-blue-400">d</code>や<code className="text-blue-400">tmp</code>のような汎用的な名前は避け、
              何のための値かを名前に反映させます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">2. 型・種類を暗示する語を使う</h3>
            <p className="text-gray-300 text-sm">
              真偽値には<code className="text-blue-400">isActive</code>や<code className="text-blue-400">hasPermission</code>のように
              is/has/can から始める。配列やコレクションには複数形を使う。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">3. 対称性を保つ</h3>
            <p className="text-gray-300 text-sm">
              <code className="text-blue-400">open/close</code>、<code className="text-blue-400">start/stop</code>のように、
              対になる操作は対になる語彙で命名し、探しやすくする。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">4. スコープに応じた長さにする</h3>
            <p className="text-gray-300 text-sm">
              ループカウンタのような狭いスコープの変数は短くてもよいが、
              広いスコープで使う変数・関数ほど具体的で長い名前が望ましい。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">可読性を高めるその他の工夫</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          命名だけでなく、コードの構造そのものも可読性に大きく影響します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm mt-3">
          <code className="text-gray-300">{`// 悪い例: ネストが深く、条件の意図が読みにくい
function getDiscount(user) {
  if (user) {
    if (user.isPremium) {
      if (user.orderCount > 10) {
        return 0.2;
      } else {
        return 0.1;
      }
    }
  }
  return 0;
}

// 良い例: 早期returnでネストを浅くし、条件に名前をつける
function getDiscount(user) {
  if (!user) return 0;
  if (!user.isPremium) return 0;

  const isLoyalCustomer = user.orderCount > 10;
  return isLoyalCustomer ? 0.2 : 0.1;
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          <strong className="text-blue-400">早期return</strong>でネストを減らし、
          条件式に意味のある変数名（<code className="text-blue-400">isLoyalCustomer</code>）をつけることで、
          コメントがなくても意図が伝わるコードになります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コメントとの使い分け</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コメントは「何をしているか」ではなく「なぜそうしているか」を書くのが基本です。
          「何をしているか」はコードそのものと良い命名で語らせましょう。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">避けたいコメント</h3>
            <pre className="text-xs text-gray-300 overflow-x-auto"><code>{`// iを1増やす
i++;`}</code></pre>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">意味のあるコメント</h3>
            <pre className="text-xs text-gray-300 overflow-x-auto"><code>{`// 外部APIの仕様上、リトライ回数は
// 3回までに制限する必要がある
const MAX_RETRY = 3;`}</code></pre>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-lg font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 名前は「見ただけで意図が分かる」ことを最優先にする</li>
          <li>&#8226; 真偽値はis/has/canで始め、コレクションは複数形にする</li>
          <li>&#8226; 早期returnでネストを浅くし、条件に名前をつける</li>
          <li>&#8226; コメントは「何を」ではなく「なぜ」を書く</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "変数名 `d` や `tmp` のような汎用的な名前が問題視される理由はどれか？",
            options: [
              "読み手が実装を追いかけて意味を推測する手間が発生するから",
              "コンパイラがエラーを出すから",
              "テストが書けなくなるから",
              "タイプ数が少なくなりすぎるから",
            ],
            answer: 0,
            explanation: "汎用的な名前は意図を伝えないため、読み手が実装を読んで推測する必要が生じ、可読性を下げます。",
          },
          {
            question: "真偽値を返す変数・関数の命名として推奨される形はどれか？",
            options: [
              "英単語を使わず数字だけにする",
              "できるだけ短い1文字にする",
              "isActive, hasPermission, canEdit のように is/has/can から始める",
              "value, data, flag のような汎用名",
            ],
            answer: 2,
            explanation: "is/has/can から始めることで、その変数・関数が真偽値であることが名前だけで伝わります。",
          },
          {
            question: "「何をしているか」ではなく「なぜそうしているか」を書くべきとされるものはどれか？",
            options: ["ファイル名", "コメント", "変数名", "コミットハッシュ"],
            answer: 1,
            explanation: "コードと良い命名で「何をしているか」は表現できるため、コメントは背景や理由(なぜ)を補うために使います。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="code-quality" lessonId="naming-readability" color="blue" />
      <LessonNav lessons={lessons} currentId="naming-readability" basePath="/learn/code-quality" color="blue" />
    </div>
  );
}
