import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("cloud-containers");

export default function DockerComposeLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-indigo-500/20 text-indigo-400 text-xs font-semibold px-2 py-1 rounded">コンテナ・クラウド基礎 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">Docker Composeによる開発環境</h1>
        <p className="text-gray-400">アプリとDBなど複数コンテナを1つの設定で起動・連携するDocker Composeの実践を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜDocker Composeが必要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          実際のWebアプリケーションは単一のプロセスだけで動くことは少なく、
          「Webアプリ」「PostgreSQLなどのデータベース」「Redisなどのキャッシュ」「メール検証サーバー」など
          複数のコンポーネントが連携して動作します。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          これらを毎回長い <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">docker run</code> コマンドで個別に起動し、ネットワークやボリュームを手動でつなぐのはミスが起きやすく非効率です。
          <strong className="text-indigo-400">Docker Compose</strong>を使えば、複数コンテナの構成・環境変数・ネットワーク・ボリュームを
          1つの <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">compose.yaml</code> ファイルに定義し、
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">docker compose up</code> だけで一括起動できます。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">1コンテナ1プロセスの原則</p>
          <p className="text-sm text-gray-300">
            DockerではアプリとDBを1つのコンテナに詰め込むのではなく、役割ごとに別コンテナへ分けるのが原則です。
            そうすることで個別の再起動・バージョン更新・スケールが容易になり、Docker Composeでそれらを束ねて扱います。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">compose.yamlの基本構成とサービス間通信</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          WebアプリとPostgreSQLを連携させる典型的な <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">compose.yaml</code> の例を見てみましょう。
        </p>
        <pre className="p-4 rounded-lg bg-gray-950 border border-gray-800 text-sm text-gray-200 overflow-x-auto font-mono leading-relaxed">
{`services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://dev:devpass@db:5432/appdb
    volumes:
      - .:/app
      - /app/node_modules
    depends_on:
      db:
        condition: service_healthy

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: dev
      POSTGRES_PASSWORD: devpass
      POSTGRES_DB: appdb
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U dev -d appdb"]
      interval: 5s
      timeout: 5s
      retries: 5

volumes:
  pgdata:`}
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          注目すべきは <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">DATABASE_URL</code> のホスト名が
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">localhost</code> ではなく
          <strong className="text-indigo-400">サービス名の db</strong> になっている点です。
          Composeはプロジェクト専用の仮想ネットワークを自動生成し、内部DNSでサービス名をIPアドレスに解決してくれます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ボリュームによる永続化と開発体験の向上</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コンテナは削除すると内部のデータが消えますが、ローカル開発では「DBのデータを残したい」「コード編集をすぐ反映させたい」という要件があります。
          そこで使い分けるのが2種類のマウント方式です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-2">名前付きボリューム（Named Volume）</h3>
            <p className="text-gray-300 text-sm mb-2">例: <code className="text-indigo-400">pgdata:/var/lib/postgresql/data</code></p>
            <ul className="text-gray-300 text-sm space-y-1.5">
              <li>&#8226; Dockerが管理する領域にデータを保存する</li>
              <li>&#8226; コンテナを再作成してもDBデータが消えない</li>
              <li>&#8226; DBやキャッシュの永続データ保存に最適</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-2">バインドマウント（Bind Mount）</h3>
            <p className="text-gray-300 text-sm mb-2">例: <code className="text-indigo-400">.:/app</code></p>
            <ul className="text-gray-300 text-sm space-y-1.5">
              <li>&#8226; ホスト側の特定ディレクトリをコンテナ内へ直接共有する</li>
              <li>&#8226; エディタで保存した変更が即座にコンテナへ反映される</li>
              <li>&#8226; ホットリロード開発に便利（本番イメージでは使わない）</li>
            </ul>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          また、<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">depends_on</code> だけでは
          「コンテナが起動した直後（まだDBが接続を受け付ける前）」にアプリが起動して接続エラーになることがあります。
          上記のように <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">healthcheck</code> と
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">condition: service_healthy</code> を組み合わせるのが実務の定番です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">現場でよく使うComposeコマンドと注意点</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          日々の開発サイクルでは、以下のコマンドを使い分けます。
        </p>
        <pre className="p-4 rounded-lg bg-gray-950 border border-gray-800 text-sm text-gray-200 overflow-x-auto font-mono leading-relaxed">
{`# イメージをビルドしてバックグラウンド起動
docker compose up -d --build

# 特定サービスのログを追跡
docker compose logs -f app

# 稼働中のappコンテナでマイグレーションやテストを実行
docker compose exec app npm test

# コンテナとネットワークを停止・削除（DBボリュームは残る）
docker compose down

# DBデータも含めて完全に初期化したいとき（注意！）
docker compose down -v`}
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">docker compose down -v</code> は
          名前付きボリュームも削除するため、開発DBをまっさらにやり直したいときには便利ですが、
          残しておきたいデータまで消える点に注意しましょう。また、パスワードやAPIキーは
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">.env</code> ファイルに分離し、Gitには
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">.env.example</code> のみをコミットするのが安全です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
        <h2 className="text-xl font-bold text-indigo-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; Docker Composeはアプリ・DBなど<strong className="text-indigo-400">複数コンテナを1つのYAMLで宣言・一括起動</strong>する仕組み</li>
          <li>&#8226; 同一Compose内のサービス同士は <code className="text-indigo-400">localhost</code> ではなく<strong className="text-indigo-400">サービス名</strong>で通信する</li>
          <li>&#8226; DB永続化には名前付きボリューム、コードの即時反映にはバインドマウントを使い分ける</li>
          <li>&#8226; <code className="text-indigo-400">healthcheck</code> と <code className="text-indigo-400">condition: service_healthy</code> でDB準備完了を待ってからアプリを起動できる</li>
          <li>&#8226; <code className="text-indigo-400">docker compose down -v</code> はボリュームも削除されるため、初期化目的以外では慎重に使う</li>
        </ul>
      </section>

      <Quiz
        color="indigo"
        questions={[
          {
            question: "compose.yamlに app サービスと db サービスが定義されているとき、app コンテナ内から db コンテナへ接続するためのホスト名として正しいのはどれか？",
            options: [
              "localhost",
              "127.0.0.1",
              "db（compose.yamlで定義したサービス名）",
              "ホストOSのコンピュータ名",
            ],
            answer: 2,
            explanation: "Docker Composeの同一ネットワーク内では、内部DNSによってサービス名が対象コンテナのIPに解決されます。localhostは自分自身のコンテナを指します。",
          },
          {
            question: "DBコンテナを再作成してもデータを失わないようにするための設定として最も適切なのはどれか？",
            options: [
              "名前付きボリューム(volumes)をDBのデータディレクトリにマウントする",
              "毎回 docker compose down -v で停止する",
              "DBデータをDockerfileのCOPY命令でイメージに焼き込む",
              "portsに5432:5432を指定する",
            ],
            answer: 0,
            explanation: "名前付きボリュームをデータディレクトリへマウントすることで、コンテナを削除・再作成してもデータベースの内容を保持できます。",
          },
          {
            question: "depends_onに condition: service_healthy を指定する目的は何か？",
            options: [
              "依存サービスのCPU使用率を半分に制限するため",
              "依存サービスのコンテナが単に起動しただけでなく、接続可能な状態(healthy)になるまで待つため",
              "依存サービスのログ出力を無効化するため",
              "本番環境への自動デプロイを有効にするため",
            ],
            answer: 1,
            explanation: "通常のdepends_onはコンテナ起動順しか制御しません。healthcheckとservice_healthyを組み合わせることで、DBが実際にクエリを受け付けられる状態になるまでアプリの起動を待てます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cloud-containers" lessonId="docker-compose" color="indigo" />
      <LessonNav lessons={lessons} currentId="docker-compose" basePath="/learn/cloud-containers" color="indigo" />
    </div>
  );
}
