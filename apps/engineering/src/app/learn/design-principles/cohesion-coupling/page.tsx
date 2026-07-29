import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("design-principles");

export default function CohesionCouplingLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-violet-500/20 text-violet-400 text-xs font-semibold px-2 py-1 rounded">設計原則 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">凝集度と結合度</h1>
        <p className="text-gray-400">モジュール内部のまとまりを示す凝集度と、モジュール間の依存の強さを示す結合度の関係と設計指針を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">凝集度とは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">凝集度（Cohesion）</strong>は、
          1つのモジュール（クラスや関数）の内部にある要素同士が、
          どれだけ強く関連し合っているかを示す指標です。
          凝集度が高いほど「そのモジュールが1つのまとまった役割を果たしている」と言えます。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">高凝集の例</h3>
            <p className="text-gray-300 text-sm">
              「税込価格を計算する」「割引を適用する」「送料を計算する」という、
              すべて「注文金額の計算」という1つの目的に関連するメソッドを持つクラス
            </p>
          </div>
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">低凝集の例</h3>
            <p className="text-gray-300 text-sm">
              「注文金額の計算」「メール送信」「ログイン認証」など、
              互いに関連の薄い処理が1つの「Utilクラス」にまとめて詰め込まれている状態
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">結合度とは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">結合度（Coupling）</strong>は、
          モジュール同士がどれだけ強く依存し合っているかを示す指標です。
          結合度が低いほど、あるモジュールの変更が他のモジュールに影響を与えにくくなります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 結合度が高い例: OrderServiceがMySqlOrderRepositoryの実装詳細を直接知っている
class OrderService {
  private repository = new MySqlOrderRepository()

  getOrder(id) {
    return this.repository.findByIdWithRawSql(id)
  }
}

// 結合度が低い例: OrderServiceは抽象（インターフェース）にのみ依存する
interface OrderRepository {
  findById(id): Order
}

class OrderService {
  constructor(private repository: OrderRepository) {}

  getOrder(id) {
    return this.repository.findById(id)
  }
}`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            結合度を下げる代表的な手段が、前のレッスンで学んだ依存性逆転の原則（DIP）です。
            抽象への依存に切り替えることで、実装の詳細を変更してもOrderServiceに影響が及びません。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">凝集度の種類（強い順の目安）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          凝集度には段階があり、代表的なものを強い順に紹介します。
          すべてを厳密に覚える必要はありませんが、「機能的凝集」に近づけることを目指すと
          設計の指針になります。
        </p>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">機能的凝集（強い・望ましい）</p>
            <p className="text-gray-400 text-xs">モジュール内のすべての要素が、1つの明確な役割を果たすために協調している</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">逐次的凝集</p>
            <p className="text-gray-400 text-xs">あるステップの出力が次のステップの入力になるような処理の集まり</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">論理的凝集</p>
            <p className="text-gray-400 text-xs">似た種類の処理をフラグで分岐させてまとめただけの集まり</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">偶発的凝集（弱い・避けたい）</p>
            <p className="text-gray-400 text-xs">特に関連のない処理が、たまたま同じモジュールに置かれているだけの集まり</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">高凝集・低結合を実現する設計指針</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-violet-400 mb-2">凝集度を高める</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 「このクラスの目的を一言で説明できるか」を問う（SRPと同じ視点）</li>
              <li>&#8226; 関連の薄い処理を「Utilクラス」に寄せ集めない</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-violet-400 mb-2">結合度を下げる</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 具体的な実装ではなく抽象（インターフェース）に依存する（DIP）</li>
              <li>&#8226; モジュール間でやり取りするデータを必要最小限にする</li>
            </ul>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          高凝集・低結合という2つの指標は、SOLID原則をはじめとする様々な設計原則が
          目指している最終的なゴールでもあります。個別の原則に迷ったときは、
          「これは凝集度を上げる方向か、結合度を下げる方向か」を基準に判断すると整理しやすくなります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-violet-500/10 border border-violet-500/30">
        <h2 className="text-xl font-bold text-violet-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 凝集度はモジュール内部の要素同士の関連の強さ、結合度はモジュール間の依存の強さを示す</li>
          <li>&#8226; 高凝集・低結合が望ましく、変更の影響範囲を狭く保つことができる</li>
          <li>&#8226; 凝集度には機能的凝集（強い）から偶発的凝集（弱い）まで段階がある</li>
          <li>&#8226; 結合度を下げる代表的な手段は抽象（インターフェース）への依存（DIP）</li>
          <li>&#8226; SOLIDなどの設計原則は、最終的に高凝集・低結合を実現するための道具と捉えられる</li>
        </ul>
      </section>

      <Quiz
        color="violet"
        questions={[
          {
            question: "凝集度と結合度の説明として正しいものはどれか？",
            options: [
              "凝集度と結合度はまったく同じ意味の言葉である",
              "凝集度と結合度はテストの網羅率を示す指標である",
              "凝集度はモジュール内部の要素同士の関連の強さ、結合度はモジュール間の依存の強さを示す",
              "凝集度はモジュール間の依存の強さ、結合度はモジュール内部の関連の強さを示す",
            ],
            answer: 2,
            explanation: "凝集度はモジュール内部の要素同士の関連の強さ、結合度はモジュール間の依存の強さを表す指標です。",
          },
          {
            question: "「注文金額の計算」「メール送信」「ログイン認証」など関連の薄い処理を1つの『Utilクラス』にまとめてしまう状態はどれに該当するか？",
            options: [
              "リスコフ置換の原則を満たしている状態",
              "凝集度が低い（偶発的凝集に近い）状態",
              "機能的凝集が高い状態",
              "結合度が低い状態",
            ],
            answer: 1,
            explanation: "関連の薄い処理を寄せ集めただけのクラスは凝集度が低く、偶発的凝集に近い状態です。",
          },
          {
            question: "結合度を下げるための代表的な手段はどれか？",
            options: [
              "すべての処理を1つのクラスに集約する",
              "具体的な実装クラスを直接newして使う",
              "グローバル変数を増やしてモジュール間でデータを共有する",
              "抽象（インターフェース）に依存し、具体的な実装は外部から注入する",
            ],
            answer: 3,
            explanation: "抽象への依存に切り替え、具体的な実装を注入する（DIP）ことで、実装の変更が呼び出し側に影響しにくくなり結合度が下がります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="design-principles" lessonId="cohesion-coupling" color="violet" />
      <LessonNav lessons={lessons} currentId="cohesion-coupling" basePath="/learn/design-principles" color="violet" />
    </div>
  );
}
