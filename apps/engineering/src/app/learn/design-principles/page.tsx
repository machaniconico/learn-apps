import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("design-principles");

const quizQuestions: QuizQuestion[] = [
  {
    question: "単一責任の原則（SRP）が指す「責任」とは何か？",
    options: [
      "クラスの行数の多さ",
      "クラスを変更する理由",
      "クラスが持つメソッドの数",
      "クラスが使うライブラリの種類",
    ],
    answer: 1,
    explanation: "SRPにおける「責任」は「クラスを変更する理由」を指します。変更理由が複数あるクラスは責任が混在していると考えます。",
  },
  {
    question: "開放閉鎖の原則（OCP）が求めるものはどれか？",
    options: [
      "既存コードの修正によって新機能を追加する",
      "拡張には開いていて、修正には閉じている設計にする",
      "すべてのクラスをfinalにして拡張を禁止する",
      "テストコードを書かずに済ませる",
    ],
    answer: 1,
    explanation: "OCPは、新しい振る舞いを追加する際に既存コードを変更せず、拡張（新しいクラスの追加など）で対応できる設計を求めます。",
  },
  {
    question: "リスコフ置換の原則（LSP）に違反している状況はどれか？",
    options: [
      "サブクラスが基底クラスのインターフェースをすべて実装している",
      "サブクラスに差し替えても呼び出し側のコードが正しく動作する",
      "サブクラスに差し替えると、基底クラスが保証していた前提が崩れ呼び出し側が壊れる",
      "サブクラスが基底クラスのメソッドをオーバーライドしていない",
    ],
    answer: 2,
    explanation: "LSPは、サブクラスに差し替えても呼び出し側が期待する振る舞いが保たれることを求めます。前提が崩れる場合はLSP違反です。",
  },
  {
    question: "インターフェース分離の原則（ISP）が解決しようとする問題はどれか？",
    options: [
      "クラスの継承階層が深すぎること",
      "クライアントが、自分が使わないメソッドへの依存を強制されること",
      "テストコードのカバレッジが低いこと",
      "変数名が分かりにくいこと",
    ],
    answer: 1,
    explanation: "ISPは、肥大化したインターフェースによってクライアントが使わないメソッドにまで依存させられる問題を、インターフェースの分割によって解決します。",
  },
  {
    question: "依存性逆転の原則（DIP）の考え方として正しいものはどれか？",
    options: [
      "上位モジュールが下位モジュールの実装に直接依存すべき",
      "上位モジュールも下位モジュールも抽象（インターフェース）に依存すべき",
      "すべてのモジュールをグローバル変数で共有すべき",
      "下位モジュールは上位モジュールの実装を継承すべき",
    ],
    answer: 1,
    explanation: "DIPは、上位モジュールが下位モジュールの具体的な実装に直接依存するのではなく、両者が抽象に依存することで柔軟性を高める原則です。",
  },
  {
    question: "YAGNI原則が戒めているものはどれか？",
    options: [
      "コードの重複",
      "複雑すぎる実装",
      "「将来使うかもしれない」という理由で今は不要な機能を先取りして実装すること",
      "命名が分かりにくいこと",
    ],
    answer: 2,
    explanation: "YAGNI（You Aren't Gonna Need It）は、今必要とされていない機能を将来のためだけに先取りして実装することを戒める原則です。",
  },
  {
    question: "高凝集・低結合な設計が望ましいとされる理由はどれか？",
    options: [
      "コードの行数が最も少なくなるから",
      "モジュール内部はまとまりがあり、モジュール間の依存が少ないため、変更の影響範囲が狭くなるから",
      "すべての処理を1つの巨大なクラスにまとめられるから",
      "テストを書かなくてよくなるから",
    ],
    answer: 1,
    explanation: "高凝集はモジュール内部の一貫性、低結合はモジュール間の依存の少なさを示し、両方を満たすことで変更の影響範囲を狭く保てます。",
  },
  {
    question: "リーキーアブストラクション（抽象化の漏れ）とはどのような状態か？",
    options: [
      "抽象化がまったく行われていない状態",
      "抽象化した内部の実装詳細が、インターフェース越しに利用者側へ意図せず露出してしまう状態",
      "インターフェースにメソッドが1つしかない状態",
      "すべての型が抽象クラスとして定義されている状態",
    ],
    answer: 1,
    explanation: "リーキーアブストラクションは、抽象化によって隠したはずの実装詳細が利用者側に漏れ出し、抽象化の意味が薄れてしまう状態を指します。",
  },
];

export default function DesignPrinciplesCategoryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-violet-400 mb-2">設計原則</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="intermediate" />
          <span className="text-gray-500 text-sm">6レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          変更に強いコードを支えるSOLID原則を中心に、DRY・KISS・YAGNI、凝集度と結合度、
          抽象化と境界設計まで、良い設計を見極めるための判断基準を学びます。
          特定の言語に依存しない、設計の考え方そのものに焦点を当てます。
        </p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId="design-principles" totalLessons={6} color="violet" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/design-principles" color="violet" />
      </section>

      <section className="mb-12 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このカテゴリで学ぶこと</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          良い設計とは「今動くコード」ではなく、
          <strong className="text-violet-400">将来の変更に対してどれだけコストが小さいか</strong>
          で評価されます。SOLID原則をはじめとする設計原則は、絶対的なルールというより、
          「この変更は将来どんな影響を及ぼしそうか」を判断するための思考の道具です。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#129513;</div>
            <h3 className="font-semibold text-white mb-1">SOLID原則を理解する</h3>
            <p className="text-sm text-gray-400">SRP・OCP・LSP・ISP・DIPの5原則を具体例で学ぶ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9878;&#65039;</div>
            <h3 className="font-semibold text-white mb-1">実践的なバランス感覚を養う</h3>
            <p className="text-sm text-gray-400">DRY・KISS・YAGNIをやりすぎない適用ラインを学ぶ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128736;&#65039;</div>
            <h3 className="font-semibold text-white mb-1">境界を設計する視点を得る</h3>
            <p className="text-sm text-gray-400">凝集度・結合度・抽象化の観点でモジュール分割を判断する</p>
          </div>
        </div>
      </section>

      <Quiz questions={quizQuestions} color="violet" />
    </div>
  );
}
