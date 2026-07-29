import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function EnvironmentManagementLesson() {
  const lessons = getAllLessons("cicd");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-teal-500/20 text-teal-400 text-xs font-semibold px-2 py-1 rounded">CI/CD レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">環境とシークレットの管理</h1>
        <p className="text-gray-400">開発・ステージング・本番など環境ごとの設定分離と、機密情報を安全に管理する方法を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">環境を分離する理由</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          一般的なプロジェクトは<strong className="text-teal-400">開発(development)・ステージング(staging)・本番(production)</strong>
          のように複数の環境を使い分けます。開発中の実験的な変更が本番のユーザーに影響しないよう、
          環境ごとにデータベースや外部サービスの接続先を分離するのが基本です。
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-700 text-left text-gray-400">
                <th className="py-2 pr-4">環境</th>
                <th className="py-2 pr-4">目的</th>
                <th className="py-2">データ</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-4 font-semibold text-teal-400">development</td>
                <td className="py-2 pr-4">個々の開発者の手元での動作確認</td>
                <td className="py-2">ダミーデータ</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-4 font-semibold text-teal-400">staging</td>
                <td className="py-2 pr-4">本番同等環境での最終検証</td>
                <td className="py-2">本番に近いテストデータ</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold text-teal-400">production</td>
                <td className="py-2 pr-4">実際のユーザーへの提供</td>
                <td className="py-2">実データ</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">環境変数による設定分離</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          データベース接続先やAPIのURLなど、環境ごとに異なる値は
          <strong className="text-teal-400">環境変数</strong>として外部化し、コードそのものは環境間で変えないようにします。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// ① config.ts: 環境変数から設定を読み込む
export const config = {
  apiBaseUrl: process.env.API_BASE_URL,
  databaseUrl: process.env.DATABASE_URL,
  environment: process.env.NODE_ENV ?? "development",
};

// ② .env.example: リポジトリにコミットするテンプレート(値は空/ダミー)
API_BASE_URL=
DATABASE_URL=
NODE_ENV=development`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          実際の値が入った<code className="text-teal-400">.env</code>ファイルは
          <code className="text-teal-400">.gitignore</code>に含め、絶対にコミットしないようにします。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">シークレットの安全な管理</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          APIキーやデータベースのパスワードなどの機密情報(シークレット)は、
          ソースコードに直接書かず、CI/CDプラットフォームが提供するシークレット管理機能を使います。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# ① .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to production
        env:
          API_KEY: \${{ secrets.PRODUCTION_API_KEY }}
          DATABASE_URL: \${{ secrets.PRODUCTION_DATABASE_URL }}
        run: npm run deploy`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          <code className="text-teal-400">secrets.PRODUCTION_API_KEY</code>のような値はGitHubのリポジトリ設定で暗号化されて保管され、
          ログにも実際の値がそのまま出力されないよう保護されます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">よくある事故とその防止策</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; <code className="text-teal-400">.env</code>ファイルを誤ってコミットしてしまう → <code className="text-teal-400">.gitignore</code>への登録とpre-commitフックでの検査</li>
          <li>&#8226; ステージング用のキーを本番のコードに書いたまま忘れる → 環境ごとにシークレットを完全に分ける</li>
          <li>&#8226; アクセス権限を必要以上に広く付与してしまう → 最小権限の原則で必要な範囲だけに絞る</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-teal-500/10 border border-teal-500/30">
        <h2 className="text-lg font-bold text-teal-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 環境ごと(development/staging/production)に接続先やデータを分離する</li>
          <li>&#8226; 環境差のある値は環境変数として外部化し、コード自体は変えない</li>
          <li>&#8226; シークレットはCI/CDのシークレット管理機能で暗号化して保管する</li>
          <li>&#8226; .envファイルのコミット事故防止と最小権限の原則を徹底する</li>
        </ul>
      </section>

      <Quiz
        color="teal"
        questions={[
          {
            question: "開発・ステージング・本番の環境を分離する主な目的として適切なものはどれか？",
            options: [
              "コストを増やすため",
              "デプロイの手順を複雑にするため",
              "コードを環境ごとに完全に書き分けるため",
              "開発中の実験的な変更が本番のユーザーに影響しないようにするため",
            ],
            answer: 3,
            explanation: "環境を分離することで、開発中の変更やテストが実際のユーザーに影響を与えないようにできます。",
          },
          {
            question: "APIキーなどのシークレットを扱う上で避けるべきことはどれか？",
            options: [
              "ソースコードに直接ハードコーディングしてリポジトリにコミットする",
              "CI/CDプラットフォームのシークレット管理機能を使う",
              "環境ごとに異なるシークレットを使う",
              ".envファイルを.gitignoreに登録する",
            ],
            answer: 0,
            explanation: "シークレットをソースコードに直接書いてコミットすると、リポジトリの履歴に残り漏洩のリスクが非常に高くなります。",
          },
          {
            question: "環境ごとに異なる設定値(APIのURL等)を管理する適切な方法はどれか？",
            options: [
              "環境ごとにソースコードそのものを書き換えてコミットする",
              "設定値をすべて1つの環境に固定してしまう",
              "環境変数として外部化し、コードは環境間で共通のまま値だけを切り替える",
              "設定値は口頭でチームに伝えるだけにする",
            ],
            answer: 2,
            explanation: "環境変数として外部化することで、コードを変えずに環境ごとの値だけを切り替えられます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cicd" lessonId="environment-management" color="teal" />
      <LessonNav lessons={lessons} currentId="environment-management" basePath="/learn/cicd" color="teal" />
    </div>
  );
}
