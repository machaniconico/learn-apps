import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("design-principles");

export default function SolidOcpLspLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-violet-500/20 text-violet-400 text-xs font-semibold px-2 py-1 rounded">設計原則 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">開放閉鎖の原則とリスコフ置換(OCP/LSP)</h1>
        <p className="text-gray-400">拡張に開き修正に閉じるOCPと、派生型が基底型と置換可能であるべきというLSPを具体例で学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">開放閉鎖の原則（OCP）とは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">開放閉鎖の原則（Open/Closed Principle）</strong>は、
          「拡張には開いていて、修正には閉じている」設計を目指す原則です。
          新しい振る舞いを追加するとき、既存のコードを書き換えるのではなく、
          コードを追加するだけで対応できる状態が理想とされます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 悪い例: 割引種別が増えるたびにこの関数を書き換える必要がある
function calculateDiscount(type, price) {
  if (type === "seasonal") {
    return price * 0.9
  } else if (type === "member") {
    return price * 0.85
  }
  // 新しい割引種別を追加するたびにここを修正することになる
  return price
}`}</code>
        </pre>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm mt-4">
          <code className="text-gray-300">{`// 良い例: 新しい割引ルールは既存コードを変更せず追加できる
interface DiscountRule {
  apply(price: number): number
}

class SeasonalDiscount implements DiscountRule {
  apply(price) { return price * 0.9 }
}

class MemberDiscount implements DiscountRule {
  apply(price) { return price * 0.85 }
}

// 新しい割引を追加したい場合は、新しいクラスを追加するだけでよい
class ClearanceDiscount implements DiscountRule {
  apply(price) { return price * 0.5 }
}

function calculateDiscount(rule: DiscountRule, price: number) {
  return rule.apply(price)
}`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            OCPは「絶対に修正してはいけない」という意味ではありません。
            将来どのような変化が起こりやすいかを見極め、変化の起きやすい部分を拡張ポイントとして
            設計しておく、という実践的な指針です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">リスコフ置換の原則（LSP）とは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">リスコフ置換の原則（Liskov Substitution Principle）</strong>は、
          「基底型のオブジェクトを使っているコードは、その派生型に置き換えても正しく動作すべき」
          という原則です。継承関係が「is-a」の形をしているかどうかだけでなく、
          <strong className="text-violet-400">振る舞い上の約束事が守られているか</strong>を問います。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">LSP違反の古典例: 正方形と長方形</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          数学的には「正方形は特殊な長方形である」と言えますが、
          プログラム上でRectangleを継承したSquareを作ると、しばしばLSP違反が起きます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`class Rectangle {
  setWidth(w) { this.width = w }
  setHeight(h) { this.height = h }
  area() { return this.width * this.height }
}

// Squareは幅と高さが常に等しくなければならない制約を持つ
class Square extends Rectangle {
  setWidth(w) {
    this.width = w
    this.height = w // 幅を変えると高さも変わってしまう
  }
  setHeight(h) {
    this.width = h
    this.height = h
  }
}

// Rectangleを前提にしたコード
function resize(rect) {
  rect.setWidth(4)
  rect.setHeight(5)
  console.log(rect.area()) // Rectangleなら20を期待するが、Squareを渡すと25になる
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          呼び出し側は「setWidthとsetHeightは独立して設定できる」というRectangleの前提を信じてコードを書いています。
          Squareに差し替えるとその前提が崩れるため、これはLSP違反です。
          継承関係を作る前に「基底型が保証している振る舞いを、派生型も本当に守れるか」を検討する必要があります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">OCPとLSPの関係</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          OCPは「拡張ポイントを作って新しい振る舞いを追加できるようにする」原則ですが、
          その拡張（派生型やインターフェース実装）がLSPに違反していると、
          拡張したはずのコードが既存の呼び出し元を壊してしまいます。
          OCPを実現するための拡張は、LSPを満たして初めて安全に機能します。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-violet-500/10 border border-violet-500/30">
        <h2 className="text-xl font-bold text-violet-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; OCPは「拡張には開き、修正には閉じている」設計を目指す原則</li>
          <li>&#8226; 変化しやすい部分をインターフェースなどの拡張ポイントとして設計する</li>
          <li>&#8226; LSPは「派生型に差し替えても呼び出し側が正しく動作すべき」という原則</li>
          <li>&#8226; 継承関係は「is-a」の形だけでなく、振る舞い上の前提が守られているかで判断する</li>
          <li>&#8226; OCPで作った拡張がLSPに違反していると、追加したはずのコードが呼び出し元を壊す</li>
        </ul>
      </section>

      <Quiz
        color="violet"
        questions={[
          {
            question: "開放閉鎖の原則（OCP）が求める設計として正しいものはどれか？",
            options: [
              "新しい振る舞いを追加するたびに既存コードを書き換える",
              "if文を使わずにすべてをswitch文で書く",
              "すべてのクラスをfinalにして継承を禁止する",
              "新しい振る舞いをコードの追加だけで実現でき、既存コードの修正が不要になる設計",
            ],
            answer: 3,
            explanation: "OCPは、既存コードを修正することなく新しい振る舞いを追加（拡張）できる設計を求めます。",
          },
          {
            question: "正方形（Square）が長方形（Rectangle）を継承した実装がLSP違反とされる理由はどれか？",
            options: [
              "SquareがRectangleと同じ名前のメソッドを持っているから",
              "Squareにareaメソッドが定義されていないから",
              "setWidthとsetHeightが独立して設定できるというRectangleの前提が、Squareでは崩れてしまうから",
              "Squareのコード行数がRectangleより少ないから",
            ],
            answer: 2,
            explanation: "呼び出し側はRectangleの「幅と高さは独立して設定できる」という前提を信じてコードを書いているため、その前提が崩れるSquareへの置き換えはLSP違反です。",
          },
          {
            question: "OCPとLSPの関係として適切な説明はどれか？",
            options: [
              "OCPはクラスの命名規則についての原則である",
              "OCPで追加した拡張がLSPに違反していると、拡張したはずのコードが既存の呼び出し元を壊してしまう",
              "LSPを満たせばOCPを検討する必要はなくなる",
              "OCPとLSPはまったく無関係な原則である",
            ],
            answer: 1,
            explanation: "OCPによる拡張（派生型やインターフェース実装の追加）は、それがLSPを満たして初めて呼び出し側を壊さずに安全に機能します。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="design-principles" lessonId="solid-ocp-lsp" color="violet" />
      <LessonNav lessons={lessons} currentId="solid-ocp-lsp" basePath="/learn/design-principles" color="violet" />
    </div>
  );
}
