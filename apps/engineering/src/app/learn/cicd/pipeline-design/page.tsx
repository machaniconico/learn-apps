import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function PipelineDesignLesson() {
  const lessons = getAllLessons("cicd");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-teal-500/20 text-teal-400 text-xs font-semibold px-2 py-1 rounded">CI/CD レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">パイプライン設計</h1>
        <p className="text-gray-400">ビルド・テスト・デプロイの各ステージを組み立てるCI/CDパイプラインの設計方法を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">パイプラインの基本構造</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          CI/CDパイプラインは、コードの変更から本番へのリリースまでを一連の
          <strong className="text-teal-400">ステージ</strong>として自動化したものです。
          各ステージは前段階が成功して初めて実行され、途中で失敗すればそこで止まります。
        </p>
        <div className="flex flex-wrap items-center gap-2 py-4">
          {["Build", "Unit Test", "Integration Test", "Deploy Staging", "E2E Test", "Deploy Production"].map((stage, i, arr) => (
            <div key={stage} className="flex items-center gap-2">
              <span className="px-3 py-2 rounded-lg bg-teal-500/15 border border-teal-500/30 text-sm text-teal-300 font-semibold whitespace-nowrap">
                {stage}
              </span>
              {i < arr.length - 1 && <span className="text-gray-600">&#8594;</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">各ステージの役割</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">1. Build（ビルド）</h3>
            <p className="text-gray-300 text-sm">依存関係のインストール・コンパイル・型チェックなど、実行可能な成果物を作る段階。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">2. Test（テスト）</h3>
            <p className="text-gray-300 text-sm">単体テスト→結合テストの順に、テストピラミッドに沿って軽いものから実行する。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">3. Deploy Staging（ステージング配置）</h3>
            <p className="text-gray-300 text-sm">本番に近い検証環境へ自動デプロイし、E2Eテストなど重い検証を行う。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">4. Deploy Production（本番配置）</h3>
            <p className="text-gray-300 text-sm">承認を経て、あるいは自動で本番環境へリリースする最終ステージ。</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ステージ構成の実装例</h2>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# ① .github/workflows/pipeline.yml
name: Pipeline
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build

  test:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run test:unit
      - run: npm run test:integration

  deploy-staging:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - run: echo "ステージング環境へデプロイ"

  deploy-production:
    needs: deploy-staging
    runs-on: ubuntu-latest
    environment: production # 承認フローを挟める
    steps:
      - run: echo "本番環境へデプロイ"`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          <code className="text-teal-400">needs</code>で前段階への依存を明示することで、
          「ビルドが通らなければテストしない」「テストが通らなければデプロイしない」という
          安全なゲートを構築できます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">設計時に意識すべきこと</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 「速く失敗する(fail fast)」原則で、軽くて速いチェックを先に配置する</li>
          <li>&#8226; 独立したテストは並列実行し、パイプライン全体の待ち時間を短縮する</li>
          <li>&#8226; 本番デプロイの前には手動承認や自動ロールバックの仕組みを用意する</li>
          <li>&#8226; パイプライン自体の設定もコードとしてリポジトリで管理し、レビュー対象にする</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-teal-500/10 border border-teal-500/30">
        <h2 className="text-lg font-bold text-teal-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; パイプラインはビルド→テスト→デプロイの順にステージを積み上げる</li>
          <li>&#8226; 前段階の失敗は後段階に進ませない（fail fast）</li>
          <li>&#8226; 軽いチェックを先に、重い検証を後に配置して時間を節約する</li>
          <li>&#8226; パイプライン設定自体もコードとしてレビュー・バージョン管理する</li>
        </ul>
      </section>

      <Quiz
        color="teal"
        questions={[
          {
            question: "CI/CDパイプラインの一般的なステージ順序として適切なものはどれか？",
            options: [
              "デプロイ → ビルド → テスト",
              "ビルド → テスト → デプロイ",
              "テスト → デプロイ → ビルド",
              "順序を決めず並列に無関係な形で実行する",
            ],
            answer: 1,
            explanation: "実行可能な成果物を作る(ビルド)→検証する(テスト)→本番へ届ける(デプロイ)の順が一般的です。",
          },
          {
            question: "「速く失敗する(fail fast)」という設計原則が意味することはどれか？",
            options: [
              "重い検証を最初に実行し、軽いチェックを後回しにする",
              "実行が軽くて速いチェックを先に配置し、問題があれば早い段階で止める",
              "テストを一切実行せずにデプロイを最速で完了させる",
              "失敗したパイプラインは自動で無視して次に進む",
            ],
            answer: 1,
            explanation: "軽いチェックを先に配置することで、問題があれば早い段階でパイプラインを止め、待ち時間を節約できます。",
          },
          {
            question: "本番デプロイのステージに設けるとよい仕組みとして適切なものはどれか？",
            options: [
              "テスト結果に関わらず必ず自動でデプロイする",
              "手動承認や自動ロールバックなど、安全に戻せる仕組みを用意する",
              "本番デプロイのステージはパイプラインから除外する",
              "デプロイ前の全ステージを削除して高速化する",
            ],
            answer: 1,
            explanation: "本番への影響が大きい段階では、承認フローやロールバックの仕組みを用意してリスクに備えます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cicd" lessonId="pipeline-design" color="teal" />
      <LessonNav lessons={lessons} currentId="pipeline-design" basePath="/learn/cicd" color="teal" />
    </div>
  );
}
