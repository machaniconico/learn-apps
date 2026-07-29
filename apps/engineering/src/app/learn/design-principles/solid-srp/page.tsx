import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("design-principles");

export default function SolidSrpLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-violet-500/20 text-violet-400 text-xs font-semibold px-2 py-1 rounded">設計原則 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">単一責任の原則(SRP)</h1>
        <p className="text-gray-400">クラスやモジュールが持つ責任を1つに絞ることで変更に強い設計を作るSRPの考え方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">SRPとは何か</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">単一責任の原則（Single Responsibility Principle）</strong>は、
          「クラスを変更する理由は1つであるべき」という原則です。ここでの「責任」とは
          機能の数ではなく、<strong className="text-violet-400">誰の要求で、なぜそのクラスを変更することになるか</strong>
          という変更理由の単位を指します。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            「1つのメソッドしか持たないクラスにすべき」という意味ではありません。
            関連する複数のメソッドが同じ理由で変更されるなら、それは1つの責任として1つのクラスにまとめてよいのです。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">SRP違反の例</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          次の疑似コードでは、1つのクラスが「注文の計算ロジック」と「レシートの印字フォーマット」という
          2つの異なる変更理由を抱えてしまっています。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 悪い例: 2つの異なる変更理由が混在している
class Order {
  calculateTotal(items) {
    // 税率や割引ルールが変わるたびに変更される
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  printReceipt(items) {
    // レシートのフォーマットが変わるたびに変更される
    let text = "--- 領収書 ---\\n"
    for (const item of items) {
      text += item.name + " x" + item.quantity + "\\n"
    }
    return text
  }
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          「税率の計算ロジックを変えたい経理担当の都合」と「レシートの見た目を変えたい店舗運用の都合」は、
          まったく別の理由から発生する変更です。この2つが同じクラスに同居していると、
          一方の変更がもう一方に予期せぬ影響を与えるリスクが生まれます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">責任を分離した改善例</h2>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 良い例: 変更理由ごとにクラスを分離する
class OrderCalculator {
  calculateTotal(items) {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }
}

class ReceiptPrinter {
  print(items) {
    let text = "--- 領収書 ---\\n"
    for (const item of items) {
      text += item.name + " x" + item.quantity + "\\n"
    }
    return text
  }
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          こうしておくことで、税率計算のロジックを変更してもレシートのフォーマットには影響せず、
          それぞれを独立してテストすることもできます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">SRPを適用するメリットと注意点</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-violet-400 mb-2">メリット</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 変更の影響範囲が予測しやすくなる</li>
              <li>&#8226; テストが書きやすくなる（1つの責任だけを検証すればよい）</li>
              <li>&#8226; クラスの役割が名前から推測しやすくなる</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-violet-400 mb-2">注意点</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 分割しすぎるとクラス間の呼び出しが増え、逆に追いにくくなる</li>
              <li>&#8226; 「変更理由が本当に別か」を見極めることが重要（形だけの分割は意味がない）</li>
              <li>&#8226; チームの規模やドメインの複雑さに応じて適切な粒度は変わる</li>
            </ul>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          SRPを適用する際に自分に問いかけるとよい質問は、
          「このクラスを変更しなければならなくなるとしたら、それはどんな理由が考えられるか？
          その理由は1つに絞れているか？」です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-violet-500/10 border border-violet-500/30">
        <h2 className="text-xl font-bold text-violet-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; SRPにおける「責任」は、クラスを<strong className="text-violet-400">変更する理由</strong>の単位を指す</li>
          <li>&#8226; 異なる変更理由が1つのクラスに混在すると、片方の変更がもう片方に予期せぬ影響を与える</li>
          <li>&#8226; 変更理由ごとにクラスを分離することで、影響範囲が予測しやすくテストもしやすくなる</li>
          <li>&#8226; 分割しすぎると追いにくくなるため、「本当に別の変更理由か」を見極めることが重要</li>
        </ul>
      </section>

      <Quiz
        color="violet"
        questions={[
          {
            question: "SRPにおける「責任」が意味するものはどれか？",
            options: [
              "クラスが持つメソッドの総数",
              "クラスを変更する理由の単位",
              "クラスが継承している親クラスの数",
              "クラスが依存するライブラリの数",
            ],
            answer: 1,
            explanation: "SRPの「責任」は、そのクラスを変更しなければならなくなる理由の単位を指します。",
          },
          {
            question: "1つのクラスに「注文金額の計算」と「レシートの印字フォーマット」が同居していることの問題点はどれか？",
            options: [
              "クラス名が長くなること",
              "メソッドの数が増えすぎて読みにくくなること",
              "異なる変更理由が混在し、片方の変更がもう片方に予期せぬ影響を与えるリスクがあること",
              "テストの実行速度が遅くなること",
            ],
            answer: 2,
            explanation: "税率計算のロジック変更とレシートのフォーマット変更は別の変更理由であり、同じクラスに同居させると影響範囲の予測が難しくなります。",
          },
          {
            question: "SRPを適用する際に注意すべき点として適切なものはどれか？",
            options: [
              "すべてのクラスを1メソッドだけに分割すべきである",
              "分割しすぎるとクラス間の呼び出しが増え追いにくくなるため、本当に変更理由が別かを見極める必要がある",
              "SRPは常に厳密に適用し、例外は一切認めるべきではない",
              "SRPはテストのしやすさとは無関係である",
            ],
            answer: 1,
            explanation: "形だけの分割はかえって見通しを悪くすることがあるため、本当に異なる変更理由が存在するかを見極めた上でSRPを適用することが重要です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="design-principles" lessonId="solid-srp" color="violet" />
      <LessonNav lessons={lessons} currentId="solid-srp" basePath="/learn/design-principles" color="violet" />
    </div>
  );
}
