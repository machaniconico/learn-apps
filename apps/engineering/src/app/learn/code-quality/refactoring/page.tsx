import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function RefactoringLesson() {
  const lessons = getAllLessons("code-quality");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">コード品質 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">リファクタリングの進め方</h1>
        <p className="text-gray-400">外部から見た振る舞いを変えずに内部構造を改善するリファクタリングの進め方と安全に行うコツを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">リファクタリングとは何か</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          リファクタリングとは、<strong className="text-blue-400">外部から見た振る舞いを変えずに</strong>、
          内部の構造だけを改善することです。マーティン・ファウラーの定義では
          「観察可能な振る舞いを保ったままソフトウェアの内部構造を改善する規律だった手法」とされます。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">重要な区別</p>
          <p className="text-sm text-gray-300">
            バグ修正や機能追加を同時に行うことは<strong className="text-blue-400">リファクタリングではありません</strong>。
            振る舞いが変わる変更と、振る舞いを変えない構造改善は、コミットとして分けるのが原則です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">安全に進めるための原則</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">1. テストという安全網を先に用意する</h3>
            <p className="text-gray-300 text-sm">
              振る舞いが変わっていないことを確認する手段がなければ、リファクタリングは博打になります。
              対象コードにテストがなければ、まずテストを追加してから着手します。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">2. 小さなステップを積み重ねる</h3>
            <p className="text-gray-300 text-sm">
              一度に大きく書き換えるのではなく、「名前を変える」「関数を抽出する」など
              小さな変換を1つずつ行い、都度テストを実行して確認します。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">3. リファクタリングと機能追加を混在させない</h3>
            <p className="text-gray-300 text-sm">
              「構造を整理するコミット」と「機能を追加するコミット」を分けることで、
              レビューしやすく、問題が起きた際の切り分けも容易になります。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">代表的なリファクタリング手法</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「関数の抽出(Extract Function)」は最も基本的で頻繁に使う手法の1つです。
          長い処理の一部に名前をつけて独立させることで、可読性と再利用性が向上します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// before: 1つの関数に責任が混在している
function printInvoice(order) {
  let total = 0;
  for (const item of order.items) {
    total += item.price * item.quantity;
  }
  const tax = total * 0.1;
  const finalAmount = total + tax;

  console.log(\`小計: \${total}円\`);
  console.log(\`税額: \${tax}円\`);
  console.log(\`合計: \${finalAmount}円\`);
}

// after: 計算ロジックを関数として抽出する
function calculateSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function calculateTax(subtotal, rate = 0.1) {
  return subtotal * rate;
}

function printInvoice(order) {
  const subtotal = calculateSubtotal(order.items);
  const tax = calculateTax(subtotal);
  const total = subtotal + tax;

  console.log(\`小計: \${subtotal}円\`);
  console.log(\`税額: \${tax}円\`);
  console.log(\`合計: \${total}円\`);
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          抽出した<code className="text-blue-400">calculateSubtotal</code>や<code className="text-blue-400">calculateTax</code>は
          単体テストの対象にしやすく、他の場所でも再利用できます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">いつリファクタリングするか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          リファクタリングは単独のタスクとして予定するよりも、
          <strong className="text-blue-400">「ボーイスカウトルール」</strong>のように、
          触れたコードを少しだけきれいにしてから離れる習慣として実践するのが効果的です。
        </p>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 新機能を追加する前に、その周辺コードを整理してから着手する</li>
          <li>&#8226; コードレビューで指摘された構造上の問題を、次の変更のタイミングで解消する</li>
          <li>&#8226; 大規模な書き直しは別途計画を立て、段階的に進める</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-lg font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; リファクタリングは振る舞いを変えずに内部構造だけを改善すること</li>
          <li>&#8226; 着手前にテストという安全網を用意する</li>
          <li>&#8226; 小さなステップで進め、都度テストで確認する</li>
          <li>&#8226; 機能追加とリファクタリングはコミットを分ける</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "リファクタリングの定義として正しいものはどれか？",
            options: [
              "テストを削除してコードを単純化すること",
              "バグを修正しながらコードを整理すること",
              "新機能を追加しながらパフォーマンスを改善すること",
              "外部から見た振る舞いを変えずに内部構造を改善すること",
            ],
            answer: 3,
            explanation: "リファクタリングの本質は「振る舞いを変えない」ことです。振る舞いが変わる変更は別の作業として扱います。",
          },
          {
            question: "リファクタリングに着手する前に用意すべきものはどれか？",
            options: [
              "振る舞いが変わっていないことを確認できるテスト",
              "新機能のリリース計画書",
              "パフォーマンス計測ツール",
              "レビュアー全員の事前承認",
            ],
            answer: 0,
            explanation: "テストという安全網がなければ、振る舞いが変わっていないことを確認できず、リファクタリングは危険な賭けになります。",
          },
          {
            question: "リファクタリングと機能追加を同じコミットで行うことについて適切な考え方はどれか？",
            options: [
              "リファクタリングという概念自体が不要になる",
              "レビューや問題の切り分けが難しくなるため、原則としてコミットを分けるべき",
              "効率的なので積極的に混ぜるべき",
              "機能追加のたびに必ずリファクタリングを行うべき",
            ],
            answer: 1,
            explanation: "構造改善と機能変更を分けることで、レビューしやすくなり、問題発生時の原因切り分けも容易になります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="code-quality" lessonId="refactoring" color="blue" />
      <LessonNav lessons={lessons} currentId="refactoring" basePath="/learn/code-quality" color="blue" />
    </div>
  );
}
