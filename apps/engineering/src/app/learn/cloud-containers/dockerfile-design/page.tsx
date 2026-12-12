import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("cloud-containers");

export default function DockerfileDesignLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-indigo-500/20 text-indigo-400 text-xs font-semibold px-2 py-1 rounded">コンテナ・クラウド基礎 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">Dockerfileとイメージ設計</h1>
        <p className="text-gray-400">レイヤーキャッシュを活かす書き方、マルチステージビルド、軽量で安全なイメージ設計を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Dockerfileの基本構造とレイヤーの仕組み</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-indigo-400">Dockerfile</strong>は、Dockerイメージを自動構築するためのレシピ（設計書）です。
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">FROM</code> でベースイメージを指定し、
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">WORKDIR</code>・
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">COPY</code>・
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">RUN</code>・
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">CMD</code> などの命令を上から順に記述します。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          イメージは命令ごとに作られる<strong className="text-indigo-400">レイヤー（層）</strong>の積み重ねで構成されます。
          各レイヤーは読み取り専用でキャッシュされるため、同じ内容のレイヤーは再ビルド時に再利用されます。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">よく使う基本命令</h3>
            <ul className="text-gray-300 text-sm space-y-1.5">
              <li>&#8226; <strong className="text-indigo-400">FROM</strong>: 土台となるベースイメージを指定</li>
              <li>&#8226; <strong className="text-indigo-400">WORKDIR</strong>: 以降の命令を実行する作業ディレクトリ</li>
              <li>&#8226; <strong className="text-indigo-400">COPY</strong>: ホストからイメージ内へファイルをコピー</li>
              <li>&#8226; <strong className="text-indigo-400">RUN</strong>: ビルド時にコマンドを実行（依存インストール等）</li>
              <li>&#8226; <strong className="text-indigo-400">CMD / ENTRYPOINT</strong>: コンテナ起動時に実行するコマンド</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">.dockerignore の重要性</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              <code className="text-indigo-400">.git</code> や <code className="text-indigo-400">node_modules</code>、
              <code className="text-indigo-400">.env</code> などの不要・機密ファイルをビルドコンテキストから除外するために
              <strong className="text-indigo-400">.dockerignore</strong> を必ず用意します。
              ビルド高速化だけでなく、秘密鍵や環境変数ファイルの誤混入防止にも不可欠です。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">レイヤーキャッシュを活かす書き方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Dockerのキャッシュには「<strong className="text-indigo-400">あるレイヤーに変更が入ると、それより下のすべてのレイヤーのキャッシュが無効になる</strong>」というルールがあります。
          そのため、<strong className="text-indigo-400">変更頻度の低い命令を上に、変更頻度の高い命令を下に配置する</strong>のが鉄則です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-rose-400 mb-2">キャッシュが効きにくい例</h3>
            <pre className="p-3 rounded bg-gray-950 text-xs text-gray-300 overflow-x-auto font-mono leading-relaxed">
{`FROM node:22-slim
WORKDIR /app
# ソース変更のたびに毎回ここが変わり…
COPY . .
# 依存関係も毎回フル再インストールになる
RUN npm ci
CMD ["node", "dist/server.js"]`}
            </pre>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-2">キャッシュを活かす例</h3>
            <pre className="p-3 rounded bg-gray-950 text-xs text-gray-300 overflow-x-auto font-mono leading-relaxed">
{`FROM node:22-slim
WORKDIR /app
# まず依存定義だけをコピーしてインストール
COPY package.json package-lock.json ./
RUN npm ci
# 変更頻度が高いソースは後にコピー
COPY . .
CMD ["node", "dist/server.js"]`}
            </pre>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          右の例なら、ソースコードを修正して再ビルドしても <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">package.json</code> が変わっていなければ
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">npm ci</code> のレイヤーがキャッシュから再利用され、CIやローカルでのビルド時間を数分から数秒へ短縮できます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">マルチステージビルドで軽量化する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          TypeScript・Go・Rust・Javaなどのアプリケーションでは、ビルド時にコンパイラや開発用ライブラリ（devDependencies）が必要ですが、
          本番実行時には不要です。これらが最終イメージに残ると、サイズ肥大化によるデプロイ遅延や脆弱性増加の原因になります。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-indigo-400">マルチステージビルド</strong>では、1つのDockerfile内に複数の <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">FROM</code> を書き、
          ビルド専用ステージで生成した成果物だけを本番用ステージへコピーします。
        </p>
        <pre className="p-4 rounded-lg bg-gray-950 border border-gray-800 text-sm text-gray-200 overflow-x-auto font-mono leading-relaxed">
{`# --- Stage 1: ビルド専用ステージ ---
FROM node:22-slim AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# --- Stage 2: 本番実行用ステージ ---
FROM node:22-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]`}
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          このように分離することで、ビルドツールやソースコード本体、開発用依存パッケージを最終イメージから除外でき、
          軽量でデプロイが速く、攻撃面も小さい本番イメージを作れます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">安全で運用しやすいイメージ設計の原則</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          本番環境で安心してコンテナを動かすために、実務では次の4点を必ずチェックします。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">1. ベースイメージのタグを固定する</h3>
            <p className="text-sm text-gray-400">
              <code className="text-indigo-400">latest</code> タグは時期によって中身が変わり再現性が壊れます。
              <code className="text-indigo-400">node:22.12-slim</code> のようにバージョンを明示します。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">2. 非rootユーザーで実行する</h3>
            <p className="text-sm text-gray-400">
              デフォルトではコンテナ内プロセスがroot権限で動きます。
              <code className="text-indigo-400">USER node</code> のように一般ユーザーを指定し、万が一侵害されても被害を最小化します。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">3. 機密情報をイメージに焼き込まない</h3>
            <p className="text-sm text-gray-400">
              APIキーやDBパスワードを <code className="text-indigo-400">ENV</code> や <code className="text-indigo-400">COPY</code> で含めると履歴に残ります。
              実行時に環境変数やシークレット管理サービスから注入します。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">4. 軽量ベースと脆弱性スキャン</h3>
            <p className="text-sm text-gray-400">
              <code className="text-indigo-400">slim</code> や <code className="text-indigo-400">distroless</code> など不要パッケージの少ないベースを選び、
              CIでTrivy等による脆弱性スキャンを回すのが標準です。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
        <h2 className="text-xl font-bold text-indigo-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; Dockerfileはレイヤーの積み重ね。<strong className="text-indigo-400">変更頻度の低い命令を上、高い命令を下</strong>に書いてキャッシュを活かす</li>
          <li>&#8226; <code className="text-indigo-400">.dockerignore</code> で不要ファイルや <code className="text-indigo-400">.env</code> の混入を防ぐ</li>
          <li>&#8226; <strong className="text-indigo-400">マルチステージビルド</strong>でビルド用ツールを最終イメージから取り除き軽量化する</li>
          <li>&#8226; タグ固定・非root実行（USER指定）・シークレット非混入が安全なイメージ設計の基本</li>
        </ul>
      </section>

      <Quiz
        color="indigo"
        questions={[
          {
            question: "Node.jsアプリのDockerfileでビルドキャッシュを最も効率よく使える命令の順序はどれか？",
            options: [
              "COPY . . の後に COPY package.json ./ と RUN npm ci を書く",
              "COPY package.json package-lock.json ./ → RUN npm ci → COPY . . の順に書く",
              "RUN npm ci を最初に書き、その後に FROM を書く",
              "順序はビルドキャッシュに一切影響しない",
            ],
            answer: 1,
            explanation: "変更頻度の低い依存定義ファイルだけを先にコピーして npm ci を実行することで、ソースコード変更時に依存インストール層のキャッシュが効くようになります。",
          },
          {
            question: "マルチステージビルドを採用する主な利点として正しいのはどれか？",
            options: [
              "ビルド時のみ必要なコンパイラや開発用依存を本番イメージから除外でき、軽量で安全になる",
              "1つのイメージで複数のデータベースを同時に管理できるようになる",
              "Dockerfileを書かずにイメージを生成できる",
              "ベースイメージのバージョン指定が不要になる",
            ],
            answer: 0,
            explanation: "ビルドステージと実行ステージを分離することで、最終イメージに不要なツールやファイルを含めず、サイズ削減と攻撃面の縮小を実現できます。",
          },
          {
            question: "本番用Dockerイメージのセキュリティ対策として最も不適切なものはどれか？",
            options: [
              "USER命令で非rootユーザーに切り替えてアプリを実行する",
              ".dockerignoreに .env や秘密鍵ファイルを追加する",
              "DBパスワードを Dockerfile 内の ENV 命令に直接記述してビルドする",
              "ベースイメージのタグを latest ではなく具体的なバージョンに固定する",
            ],
            answer: 2,
            explanation: "DockerfileのENVやCOPYで機密情報を含めると、イメージのレイヤー履歴から誰でも読み取れる状態になってしまいます。機密情報は実行時に注入すべきです。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cloud-containers" lessonId="dockerfile-design" color="indigo" />
      <LessonNav lessons={lessons} currentId="dockerfile-design" basePath="/learn/cloud-containers" color="indigo" />
    </div>
  );
}
