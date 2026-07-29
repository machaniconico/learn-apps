import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function StaticAnalysisLesson() {
  const lessons = getAllLessons("code-quality");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">コード品質 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">静的解析とリンター</h1>
        <p className="text-gray-400">コードを実行せずに問題を検出する静的解析ツールとリンターの役割、導入・運用のポイントを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">静的解析とは何か</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-blue-400">静的解析(Static Analysis)</strong>とは、
          プログラムを実際に実行することなく、ソースコードそのものを解析して問題を検出する手法です。
          代表的なツールに<strong className="text-blue-400">リンター</strong>（構文・スタイル・潜在バグを検出）や
          型チェッカー（型の不整合を検出）があります。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">静的解析でできること</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 未使用の変数・importの検出</li>
              <li>&#8226; 型の不整合の検出</li>
              <li>&#8226; セキュリティ上危険なパターンの検出</li>
              <li>&#8226; コーディング規約からの逸脱の検出</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">静的解析でできないこと</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 実行時にしか分からないロジックの誤り</li>
              <li>&#8226; ビジネス要件を満たしているかの確認</li>
              <li>&#8226; パフォーマンスの実測</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">リンターが検出するパターン例</h2>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 検出例1: 使われていない変数
function getUser(id) {
  const debugLabel = "getUser call"; // 未使用 -> リンター警告
  return db.users.find(id);
}

// 検出例2: 意図しない代入 (== vs ===、= vs ==)
if (status = "done") { // 代入になってしまっている -> リンター警告
  console.log("完了");
}

// 検出例3: to-do放置や到達不能コード
function calculate(x) {
  return x * 2;
  console.log("never runs"); // 到達不能 -> リンター警告
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          これらは実行時にたまたま動いてしまうこともあり、人間の目だけでは見落としがちです。
          リンターは同じ規則を機械的に、疲れることなく毎回チェックしてくれます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">導入・運用のポイント</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">1. CIに組み込み、必須ゲートにする</h3>
            <p className="text-gray-300 text-sm mb-3">
              人が気づいたら直すのではなく、リンターが失敗したらマージできない仕組みにすることで、
              チーム全体で規約を守り続けられます。
            </p>
            <pre className="bg-gray-950 rounded-lg p-3 overflow-x-auto text-xs">
              <code className="text-gray-300">{`# .github/workflows/ci.yml (抜粋)
name: CI
on: [pull_request]
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run lint`}</code>
            </pre>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">2. ルールはチームで合意してから厳格化する</h3>
            <p className="text-gray-300 text-sm">
              最初から全ルールを最大厳格度で有効にすると、既存コードとの整合が取れず形骸化しがちです。
              重要なルールから段階的に有効化していきます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">3. 自動修正できるものは自動修正に任せる</h3>
            <p className="text-gray-300 text-sm">
              フォーマットやimportの並び順など、機械的に直せるものは<code className="text-blue-400">--fix</code>で自動修正し、
              人間はロジックの検討に集中します。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">よくある落とし穴</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 警告を無効化(disable)しすぎて、リンターが形骸化してしまう</li>
          <li>&#8226; 型チェッカーの<code className="text-blue-400">any</code>型を多用し、型の恩恵を失う</li>
          <li>&#8226; ルール変更を一度に大量適用し、巨大な差分のPRを作ってしまう</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-lg font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 静的解析はコードを実行せずに問題を検出する手法</li>
          <li>&#8226; リンターは未使用変数・意図しない代入・到達不能コードなどを機械的に検出する</li>
          <li>&#8226; CIに組み込み、失敗したらマージできない必須ゲートにする</li>
          <li>&#8226; 自動修正可能なものは自動修正に任せ、人間はロジックに集中する</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "静的解析の説明として正しいものはどれか？",
            options: [
              "プログラムを実行して性能を測定する手法",
              "ユーザーの操作ログを分析する手法",
              "プログラムを実行せずにソースコードを解析して問題を検出する手法",
              "本番環境でのみ動作する監視の仕組み",
            ],
            answer: 2,
            explanation: "静的解析はコードを実行せず、ソースコードそのものを解析することで問題を検出します。",
          },
          {
            question: "リンターをチームで機能させ続けるための工夫として適切なものはどれか？",
            options: [
              "リンターの設定ファイルはリポジトリに含めない",
              "CIに組み込み、リンターが失敗したらマージできない仕組みにする",
              "個人の裁量で実行するかどうかを毎回自由に決める",
              "警告が出たら常に無効化(disable)して黙らせる",
            ],
            answer: 1,
            explanation: "CIの必須ゲートにすることで、個人の裁量に頼らずチーム全体で規約を守り続けられます。",
          },
          {
            question: "静的解析ツールでは検出できないものはどれか？",
            options: [
              "実行時にしか現れないロジックの誤りやビジネス要件との不整合",
              "未使用の変数",
              "意図しない代入と比較の取り違え",
              "コーディング規約からの逸脱",
            ],
            answer: 0,
            explanation: "静的解析は構文やパターンの検出は得意ですが、実行して初めて分かる振る舞いの誤りは検出できません。そこはテストの領域です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="code-quality" lessonId="static-analysis" color="blue" />
      <LessonNav lessons={lessons} currentId="static-analysis" basePath="/learn/code-quality" color="blue" />
    </div>
  );
}
