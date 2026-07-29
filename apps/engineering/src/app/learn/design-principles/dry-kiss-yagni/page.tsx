import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("design-principles");

export default function DryKissYagniLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-violet-500/20 text-violet-400 text-xs font-semibold px-2 py-1 rounded">設計原則 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">DRY・KISS・YAGNI</h1>
        <p className="text-gray-400">重複を避けるDRY、単純さを保つKISS、将来の機能を先取りしないYAGNIという3つの実践的な原則を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">DRY（Don&#39;t Repeat Yourself）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">DRY原則</strong>は「同じ知識を複数箇所に重複させない」
          という原則です。ここでの「知識」とは、コードの見た目の重複だけでなく、
          <strong className="text-violet-400">同じビジネスルールや仕様</strong>が複数箇所に
          散らばっている状態を指します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 悪い例: 送料無料の閾値（5000円）が複数箇所に重複している
function calculateShipping(cart) {
  if (cart.total >= 5000) return 0
  return 500
}

function showFreeShippingBanner(cart) {
  if (cart.total >= 5000) return "送料無料まであと少し！"
  return ""
}

// 5000円という閾値を変更する際、両方の箇所を修正し忘れるリスクがある`}</code>
        </pre>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm mt-4">
          <code className="text-gray-300">{`// 良い例: ビジネスルールを1箇所にまとめる
const FREE_SHIPPING_THRESHOLD = 5000

function calculateShipping(cart) {
  if (cart.total >= FREE_SHIPPING_THRESHOLD) return 0
  return 500
}

function showFreeShippingBanner(cart) {
  if (cart.total >= FREE_SHIPPING_THRESHOLD) return "送料無料まであと少し！"
  return ""
}`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            DRYは「見た目が似ているコードを無理に共通化する」原則ではありません。
            たまたま今のコードが似ているだけで、変更理由が異なる場合は無理に共通化すべきではなく、
            共通化しすぎるとかえって結合度が上がってしまいます（DRYのやりすぎ）。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">KISS（Keep It Simple, Stupid）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">KISS原則</strong>は「不必要な複雑さを持ち込まず、
          シンプルな設計を保つ」という原則です。将来の柔軟性を見越して抽象化やパターンを
          先回りして導入した結果、今の要件に対しては過剰に複雑な実装になってしまうことがあります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">複雑にしすぎた例</h3>
            <p className="text-gray-300 text-sm">
              単純な条件分岐で済む処理に対して、汎用的な「ルールエンジン」フレームワークを
              独自に構築し、設定ファイルでルールを組み立てる方式にしてしまう
            </p>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">シンプルに保った例</h3>
            <p className="text-gray-300 text-sm">
              条件分岐がそのまま読みやすいコードとして書かれており、
              仕様変更があれば該当箇所だけを素直に修正できる
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">YAGNI（You Aren&#39;t Gonna Need It）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">YAGNI原則</strong>は「今必要とされていない機能を、
          将来使うかもしれないという理由だけで先取りして実装しない」という原則です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 悪い例: 現時点で通貨は日本円しか扱わないのに、
// 「将来海外展開するかもしれない」という理由で多通貨対応の抽象化を先取りする
class Price {
  constructor(amount, currency, exchangeRateProvider, roundingStrategy) {
    // 使われない拡張ポイントが実装の複雑さを増している
  }
}

// 良い例: 今必要な範囲だけをシンプルに実装し、
// 実際に多通貨対応が必要になった時点で設計を見直す
class Price {
  constructor(amountInYen) {
    this.amountInYen = amountInYen
  }
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          「将来のための先取り実装」は、その予測が外れた場合には
          <strong className="text-violet-400">使われないコードの保守コスト</strong>だけが残ります。
          実際にその機能が必要になったタイミングで設計するほうが、正確な要件に基づいた
          設計判断ができます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">3原則のバランス</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          DRY・KISS・YAGNIは、それぞれ単独ではなく互いにバランスを取りながら適用する必要があります。
        </p>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">DRYのやりすぎに注意する</p>
              <p className="text-gray-400">見た目が似ているだけの偶然の重複を共通化すると、無関係な箇所同士が結合し、KISSを損なう</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">YAGNIとKISSは相性が良い</p>
              <p className="text-gray-400">今使わない機能を作らないことは、そのままシンプルさの維持につながる</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">重複が本当に「同じ知識」かを見極める</p>
              <p className="text-gray-400">DRYを適用する前に、その重複が同じビジネスルールに由来するのか確認する</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-violet-500/10 border border-violet-500/30">
        <h2 className="text-xl font-bold text-violet-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; DRYは「同じビジネスルール・知識」の重複を1箇所にまとめる原則で、見た目の重複を機械的に共通化する原則ではない</li>
          <li>&#8226; KISSは、今の要件に対して不必要な複雑さを持ち込まないという原則</li>
          <li>&#8226; YAGNIは、将来使うかもしれないという理由だけで機能を先取り実装しない原則</li>
          <li>&#8226; DRYのやりすぎは無関係な箇所を結合させ、KISSを損なうことがある</li>
          <li>&#8226; 重複を共通化する前に、それが「同じ変更理由から生まれる同じ知識」かを見極める</li>
        </ul>
      </section>

      <Quiz
        color="violet"
        questions={[
          {
            question: "DRY原則における「重複」が本来指しているものはどれか？",
            options: [
              "コードの見た目がたまたま似ていること",
              "同じビジネスルール・仕様という『知識』が複数箇所に散らばっていること",
              "同じ変数名を複数回使うこと",
              "同じファイル内に複数の関数が定義されていること",
            ],
            answer: 1,
            explanation: "DRYが問題視するのは、見た目の重複ではなく、同じビジネスルールという知識が複数箇所に重複して存在してしまう状態です。",
          },
          {
            question: "YAGNI原則が戒めている行動はどれか？",
            options: [
              "今必要な機能だけをシンプルに実装すること",
              "将来使うかもしれないという理由だけで、今は不要な拡張性を先取りして実装すること",
              "重複したコードを1箇所にまとめること",
              "受け入れ基準を明確に書くこと",
            ],
            answer: 1,
            explanation: "YAGNIは、実際に必要になっていない機能を「将来のため」という理由だけで先取り実装することを戒める原則です。",
          },
          {
            question: "DRYをやりすぎることで起こりうる問題として適切なものはどれか？",
            options: [
              "コードの行数が増えすぎる",
              "見た目が似ているだけの無関係な箇所を無理に共通化し、意図せず結合度が上がってしまう",
              "テストが不要になる",
              "非機能要件を満たせなくなる",
            ],
            answer: 1,
            explanation: "たまたま似ているだけで変更理由が異なるコードを共通化すると、本来無関係な箇所同士が結合してしまい、片方の変更がもう片方に影響を及ぼすようになります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="design-principles" lessonId="dry-kiss-yagni" color="violet" />
      <LessonNav lessons={lessons} currentId="dry-kiss-yagni" basePath="/learn/design-principles" color="violet" />
    </div>
  );
}
