import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function CiBasicsLesson() {
  const lessons = getAllLessons("cicd");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-teal-500/20 text-teal-400 text-xs font-semibold px-2 py-1 rounded">CI/CD レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">継続的インテグレーションの基本</h1>
        <p className="text-gray-400">変更を頻繁に統合しビルド・テストを自動化する継続的インテグレーション(CI)の目的と仕組みを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">CIが解決する問題</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          複数人が長期間ブランチを分けたまま開発を続けると、統合(マージ)する段階で
          大量のコンフリクトや想定外の不具合が発生しがちです。
          <strong className="text-teal-400">継続的インテグレーション(CI)</strong>は、
          各自の変更を<strong className="text-teal-400">頻繁に</strong>main（共有ブランチ）へ統合し、
          そのたびに自動でビルド・テストを実行することで、問題を小さいうちに検出する考え方です。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">CIがない場合</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; 統合のタイミングで大きなコンフリクトが発生する</li>
              <li>&#8226; 問題の発見が数週間後、リリース直前になる</li>
              <li>&#8226; 「動くこと」の確認が手動レビューだけに依存する</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">CIがある場合</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; 変更のたびに自動テストが走り、即座に問題が分かる</li>
              <li>&#8226; 差分が小さいうちに統合するのでコンフリクトが小さい</li>
              <li>&#8226; 「テストが通っている」という客観的な事実で品質を判断できる</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">最小限のCIワークフロー例</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          プルリクエストが作成・更新されるたびに、依存関係のインストール・型チェック・テストを自動実行する例です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# ① .github/workflows/ci.yml
name: CI
on:
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run typecheck
      - run: npm test`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          このワークフローが緑（成功）にならない限りマージできないようブランチ保護ルールを設定することで、
          「テストが通っているコードだけがmainに入る」状態を機械的に強制できます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">CIを機能させるための習慣</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; ブランチの寿命を短くし、こまめにmainへ統合する（トランクベース開発に近づける）</li>
          <li>&#8226; ビルドが壊れたら最優先で直す（「赤いまま放置」を許容しない文化を作る）</li>
          <li>&#8226; テストの実行時間を意識し、遅くなりすぎたら並列化やテストピラミッドの見直しを行う</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-teal-500/10 border border-teal-500/30">
        <h2 className="text-lg font-bold text-teal-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; CIは変更を頻繁に統合し、自動テストで問題を早期発見する仕組み</li>
          <li>&#8226; ブランチ保護と組み合わせ、テストが通ったコードだけmainに入る状態を作る</li>
          <li>&#8226; 差分を小さく保つことでコンフリクトも小さくなる</li>
          <li>&#8226; ビルドが壊れたら最優先で修正する文化が前提になる</li>
        </ul>
      </section>

      <Quiz
        color="teal"
        questions={[
          {
            question: "継続的インテグレーション(CI)の目的として最も適切なものはどれか？",
            options: [
              "ブランチをできるだけ長期間分けたまま開発を続けること",
              "変更を頻繁に共有ブランチへ統合し、自動テストで問題を早期に検出すること",
              "手動でのコードレビューを完全に廃止すること",
              "本番環境への直接コミットを推奨すること",
            ],
            answer: 1,
            explanation: "CIは変更を頻繁に統合し、自動化されたビルド・テストで問題を早期発見することが目的です。",
          },
          {
            question: "CIによってブランチの統合時に起きやすい問題がどう変化するか、適切なものはどれか？",
            options: [
              "統合のたびに毎回大きなコンフリクトが発生するようになる",
              "差分が小さいうちに頻繁に統合するため、コンフリクトが小さく済みやすくなる",
              "CIを導入するとコンフリクトの概念自体がなくなる",
              "CIはコンフリクトの発生とは無関係である",
            ],
            answer: 1,
            explanation: "頻繁に統合することで差分が小さく保たれ、コンフリクトの規模も小さくなりやすくなります。",
          },
          {
            question: "CIのワークフローが失敗した(赤くなった)ときに望ましい対応はどれか？",
            options: [
              "気づいたメンバーが暇なときに直せばよい",
              "最優先で修正し、赤い状態を放置しない",
              "失敗したテストをすべて削除して緑にする",
              "次のリリースまで放置してよい",
            ],
            answer: 1,
            explanation: "CIが壊れた状態を放置すると本来の目的（早期発見）が機能しなくなるため、最優先で修正する文化が重要です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cicd" lessonId="ci-basics" color="teal" />
      <LessonNav lessons={lessons} currentId="ci-basics" basePath="/learn/cicd" color="teal" />
    </div>
  );
}
