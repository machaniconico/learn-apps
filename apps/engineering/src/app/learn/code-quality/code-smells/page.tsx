import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function CodeSmellsLesson() {
  const lessons = getAllLessons("code-quality");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">コード品質 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">コードスメルの見つけ方</h1>
        <p className="text-gray-400">長すぎるメソッドや重複コードなど、設計上の問題を示唆するコードスメルの種類と見つけ方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コードスメルとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-blue-400">コードスメル(code smell)</strong>とは、
          それ自体がバグではないものの、設計上の問題を抱えている可能性を示す「兆候」のことです。
          「臭い」がするからといって必ず腐っているとは限りませんが、確認する価値のあるサインです。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">代表的なコードスメル</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">長すぎるメソッド(Long Method)</h3>
            <p className="text-gray-300 text-sm mb-3">
              1つの関数が何十行、何百行にもなり、複数の責任を抱えている状態。
              スクロールしないと全体が把握できない関数は分割の候補です。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">重複コード(Duplicated Code)</h3>
            <p className="text-gray-300 text-sm">
              同じ、あるいはよく似たロジックが複数箇所に存在する状態。修正時に1箇所を直し忘れるバグの温床になります。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">巨大なクラス(Large Class / God Object)</h3>
            <p className="text-gray-300 text-sm">
              1つのクラスがあまりに多くのフィールド・メソッドを抱え、無関係な責任まで担っている状態。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">多すぎる引数(Long Parameter List)</h3>
            <p className="text-gray-300 text-sm">
              関数が5個・6個と多くの引数を取る状態。呼び出し側での順序間違いを誘発しやすくなります。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">分岐だらけの条件式(Switch Statements / 深いネスト)</h3>
            <p className="text-gray-300 text-sm">
              同じ種類の条件分岐があちこちに散らばっていたり、if文が何重にもネストしている状態。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コード例で見るコードスメル</h2>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// スメルあり: 長すぎる関数 + 重複ロジック + 深いネスト
function processOrder(order) {
  if (order) {
    if (order.items && order.items.length > 0) {
      let total = 0;
      for (const item of order.items) {
        if (item.category === "book") {
          total += item.price * 0.92; // 書籍は8%軽減税率想定
        } else {
          total += item.price * 1.1;
        }
      }
      if (order.coupon) {
        if (order.coupon.type === "percent") {
          total = total * (1 - order.coupon.value / 100);
        } else if (order.coupon.type === "fixed") {
          total = total - order.coupon.value;
        }
      }
      return total;
    }
  }
  return 0;
}

// 改善: 責任ごとに関数を分割し、ネストを浅くする
function calcItemsTotal(items) {
  return items.reduce((sum, item) => sum + calcItemPrice(item), 0);
}

function calcItemPrice(item) {
  const taxRate = item.category === "book" ? 0.08 : 0.1;
  return item.price * (1 + taxRate);
}

function applyCoupon(total, coupon) {
  if (!coupon) return total;
  if (coupon.type === "percent") return total * (1 - coupon.value / 100);
  if (coupon.type === "fixed") return total - coupon.value;
  return total;
}

function processOrder(order) {
  if (!order?.items?.length) return 0;
  const total = calcItemsTotal(order.items);
  return applyCoupon(total, order.coupon);
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          分割後は各関数が単一の責任を持ち、それぞれ独立してテストできるようになります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コードスメルを見つけるコツ</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 関数名を考えるときに「〜して〜する」のように「と」でつながる場合は責任過多のサイン</li>
          <li>&#8226; 同じ処理を2回コピペした瞬間に、抽出のタイミングだと意識する</li>
          <li>&#8226; 静的解析ツールの複雑度(Cyclomatic Complexity)警告を無視しない</li>
          <li>&#8226; コードレビューで「読みにくい」と感じたら、それ自体がスメルの兆候</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-lg font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; コードスメルはバグではなく「設計上の問題を示唆する兆候」</li>
          <li>&#8226; 長すぎるメソッド・重複コード・巨大クラス・多すぎる引数・深いネストが代表例</li>
          <li>&#8226; 責任ごとに関数を分割することで多くのスメルが解消される</li>
          <li>&#8226; レビュー時の「読みにくさ」の感覚自体を見逃さない</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "コードスメルの説明として最も適切なものはどれか？",
            options: [
              "コンパイルエラーを引き起こす構文の誤り",
              "バグではないが設計上の問題を示唆する兆候",
              "本番環境でのみ発生するランタイムエラー",
              "テストカバレッジの計測結果",
            ],
            answer: 1,
            explanation: "コードスメルはそれ自体がバグではなく、設計改善の余地があることを示す兆候です。",
          },
          {
            question: "同じロジックが複数のファイルに存在し、修正時に一部を直し忘れやすい状態を指すスメルはどれか？",
            options: ["Long Method", "Duplicated Code", "Large Class", "Dead Code"],
            answer: 1,
            explanation: "重複コード(Duplicated Code)は、修正漏れによるバグの温床になりやすい代表的なスメルです。",
          },
          {
            question: "多くのコードスメルを解消する基本的なアプローチとして適切なものはどれか？",
            options: [
              "コメントを大量に追加して説明を補う",
              "責任ごとに関数・クラスを分割し、単一責任に近づける",
              "変数名をすべて1文字に短縮する",
              "テストを削除して実装を単純化する",
            ],
            answer: 1,
            explanation: "多くのコードスメルは責任が混在していることに起因するため、責任ごとに分割することが基本的な解消法です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="code-quality" lessonId="code-smells" color="blue" />
      <LessonNav lessons={lessons} currentId="code-smells" basePath="/learn/code-quality" color="blue" />
    </div>
  );
}
