import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("git-workflow");

export default function BranchingStrategiesLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">Git運用 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">ブランチ戦略</h1>
        <p className="text-gray-400">Git Flow・GitHub Flowなど代表的なブランチ運用モデルと、チームに合った戦略の選び方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜブランチ戦略が必要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          複数人が同時に開発を進める中で、「いつ・どこで・何を統合するか」のルールがないと、
          誰かの未完成な変更が他の人の作業やリリースに混ざってしまいます。
          ブランチ戦略は、この統合のタイミングと方法をチームで合意しておく仕組みです。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">GitHub Flow / トランクベース開発（現代の主流）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          継続的デリバリーを実践する現代のWebサービス開発では、
          <strong className="text-orange-400">mainブランチを常にリリース可能な状態に保ち</strong>、
          そこから短命なフィーチャーブランチを切って作業し、レビューを経てすぐにmainへ統合する
          <strong className="text-orange-400">GitHub Flow</strong>や
          <strong className="text-orange-400">トランクベース開発</strong>が広く採用されています。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`GitHub Flowの基本的な流れ:

1. main から feature/add-checkout のようなブランチを作成する
2. そのブランチで作業し、こまめにコミットする
3. 作業がまとまったらプルリクエストを作成する
4. レビューとCIのチェックが通ったらmainにマージする
5. mainへのマージをトリガーに自動でデプロイする（継続的デリバリー）`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            ブランチの寿命が短いほど、他のブランチとのコンフリクトが起きにくくなります。
            「大きな機能を長期間別ブランチで開発し続ける」よりも、
            フィーチャーフラグ等を使って小さく分割し頻繁に統合するほうが、現代の実務では好まれます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Git Flow（伝統的なモデル）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-orange-400">Git Flow</strong>は、
          main（本番）・develop（開発統合）・feature・release・hotfixという
          複数の役割を持つブランチを使い分ける、比較的重厚なモデルです。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`Git Flowの主なブランチ:

main     - 本番リリース済みの状態を表す
develop  - 次のリリースに向けた開発の統合先
feature  - developから分岐し、個々の機能を開発する
release  - リリース準備（バージョン確定・最終調整）を行う
hotfix   - 本番で見つかった緊急バグをmainに直接適用し、developにもマージバックする`}</code>
        </pre>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-2">Git Flowが向くケース</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 複数バージョンを同時にサポートするパッケージソフトウェア</li>
              <li>&#8226; リリースサイクルが数週間〜数ヶ月と長い開発</li>
              <li>&#8226; リリース前に明示的な検証フェーズが必要な業務系システム</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-2">向かないケース</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 1日に何度もデプロイするWebサービス</li>
              <li>&#8226; developとmainの二重管理がコンフリクトの温床になりやすい小〜中規模チーム</li>
            </ul>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          Git Flowは決して「古くて使うべきでない」モデルではありませんが、
          高頻度デプロイを前提とする現代のSaaS開発では、ブランチの管理コストが
          メリットを上回ってしまうことが多く、GitHub Flowやトランクベース開発が選ばれる傾向にあります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">チームに合った戦略の選び方</h2>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">デプロイ頻度を確認する</p>
              <p className="text-gray-400">1日に何度もデプロイするなら、GitHub Flow / トランクベース開発が適している</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">複数バージョンの同時サポートが必要か確認する</p>
              <p className="text-gray-400">古いバージョンにもパッチを当て続ける必要があるなら、releaseブランチの管理が必要になる</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">CI/CDの成熟度を確認する</p>
              <p className="text-gray-400">自動テスト・自動デプロイが整っているほど、短命なブランチでの頻繁な統合がしやすくなる</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 現代のWebサービス開発では、mainを常にリリース可能に保つGitHub Flow / トランクベース開発が主流</li>
          <li>&#8226; Git Flowはリリースサイクルが長い・複数バージョンを同時サポートする場面で有効な選択肢</li>
          <li>&#8226; ブランチの寿命が短いほどコンフリクトが起きにくい</li>
          <li>&#8226; デプロイ頻度・複数バージョンサポートの要否・CI/CDの成熟度をもとに戦略を選ぶ</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "GitHub Flowの基本的な考え方として正しいものはどれか？",
            options: [
              "releaseブランチとhotfixブランチを必ず併用する",
              "featureブランチを数ヶ月単位で維持し、まとめて一度にマージする",
              "mainブランチを常にリリース可能な状態に保ち、短命なフィーチャーブランチから頻繁に統合する",
              "developブランチを常に本番相当として扱う",
            ],
            answer: 2,
            explanation: "GitHub Flowはmainを常にデプロイ可能な状態に保ち、短命なブランチを頻繁に統合するシンプルなモデルです。",
          },
          {
            question: "Git Flowが向いているケースとして適切なものはどれか？",
            options: [
              "1日に何度もデプロイするSaaSサービス",
              "複数バージョンを同時にサポートする必要があり、リリースサイクルが長いソフトウェア",
              "CI/CDが高度に自動化された継続的デリバリー環境",
              "小規模チームで最速のリリースサイクルを求める場合",
            ],
            answer: 1,
            explanation: "Git Flowは複数バージョンの並行サポートやリリース前の明示的な検証フェーズが必要な場面で有効です。高頻度デプロイのSaaSにはオーバーヘッドが大きくなりがちです。",
          },
          {
            question: "ブランチの寿命を短く保つことの利点はどれか？",
            options: [
              "他のブランチとのコンフリクトが起きにくくなる",
              "レビューが不要になる",
              "テストを実行しなくてよくなる",
              "コミットメッセージを書かなくてよくなる",
            ],
            answer: 0,
            explanation: "ブランチが長く生き続けるほど他の変更との差分が大きくなり、統合時のコンフリクトが起きやすくなります。短命なブランチはこのリスクを下げます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="git-workflow" lessonId="branching-strategies" color="orange" />
      <LessonNav lessons={lessons} currentId="branching-strategies" basePath="/learn/git-workflow" color="orange" />
    </div>
  );
}
