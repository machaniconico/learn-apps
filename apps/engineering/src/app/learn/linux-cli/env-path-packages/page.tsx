import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("linux-cli");

export default function EnvPathPackagesLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-1 rounded">Linux・CLI・開発環境 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">環境変数・PATHとパッケージ管理</h1>
        <p className="text-gray-400">環境変数とPATHの解決順序、言語ランタイムやパッケージ管理ツールの安全な運用を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">環境変数の仕組みと用途</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-green-400">環境変数</strong>とは、OSやシェル上で動作するプログラム全体（子プロセス）に共有される「名前と値のペア」です。
          開発環境・ステージング・本番環境で異なる設定（データベースの接続先URL、APIキー、動作モードなど）を、
          ソースコードを書き換えずに外から差し替えるために使います。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 現在の環境変数を一覧表示する
env

# 特定の環境変数の値を表示する
echo "$NODE_ENV"

# 子プロセスにも引き継がれる環境変数を設定する
export API_URL="https://api.example.com"

# 1回のコマンド実行だけ一時的に環境変数を渡す
NODE_ENV=production PORT=8080 node server.js`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            <code className="text-green-400">export</code> を付けずに <code className="text-green-400">FOO=bar</code> と書いた場合は
            そのシェルの中だけで有効な「シェル変数」になり、起動したアプリ（子プロセス）には渡りません。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">PATHの解決順序と「command not found」の直し方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          私たちが <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">git</code> や <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">node</code> のように
          フルパスを書かずにコマンドを実行できるのは、環境変数 <strong className="text-green-400">PATH</strong> のおかげです。
          PATHにはコロン（<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">:</code>）区切りで複数のディレクトリが並んでおり、
          シェルは<strong className="text-green-400">左（先頭）から順番に</strong>実行ファイルを探し、最初に見つかったものを実行します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# PATH の中身を1行ずつ見やすく確認する
echo "$PATH" | tr ':' '\\n'

# 実際にどのパスのコマンドが実行されているか調べる
which node
# 例: /home/user/.local/share/mise/shims/node

# ~/.bashrc や ~/.zshrc に追記して新しいパスを先頭に追加する
export PATH="$HOME/.local/bin:$PATH"

# 設定ファイルを現在のシェルに反映する
source ~/.zshrc`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          「新しいバージョンを入れたのに古いバージョンが使われる」というトラブルの多くは、
          PATHの前の方に古いバイナリのディレクトリが並んでいることが原因です。<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">which</code> と <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">echo &quot;$PATH&quot;</code> で即座に確認できます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">OSパッケージ管理と言語ランタイム管理の使い分け</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          開発環境で使うツールには「OS全体で使うツール」と「プロジェクトごとにバージョンを切り替えたい言語・ライブラリ」があります。
          これらを役割ごとに分けて管理すると、環境が壊れにくくなります。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">OSパッケージマネージャ</h3>
            <p className="text-sm text-gray-400"><code className="text-green-400">apt</code>（Ubuntu/Debian）や <code className="text-green-400">brew</code>（macOS）。git・curl・jq などOS共通のCLIツールを管理</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">言語バージョンマネージャ</h3>
            <p className="text-sm text-gray-400"><code className="text-green-400">mise</code>・<code className="text-green-400">nvm</code>・<code className="text-green-400">pyenv</code> 等。プロジェクトごとに Node.js や Python のバージョンを安全に切り替え</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">プロジェクト依存マネージャ</h3>
            <p className="text-sm text-gray-400"><code className="text-green-400">npm</code>・<code className="text-green-400">uv</code>・<code className="text-green-400">bundler</code> 等。アプリが使うライブラリをプロジェクト単位で管理</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ロックファイルと安全な開発環境運用</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          チーム開発で「自分のPCでは動くのに他の人の環境では壊れる」という問題を防ぐには、
          バージョンと設定の再現性を保つ仕組みが重要です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">ロックファイルをGit管理する</h3>
            <p className="text-sm text-gray-400">
              <code className="text-green-400">package-lock.json</code> や <code className="text-green-400">uv.lock</code> には依存ライブラリの正確なバージョンが記録されます。
              CIや本番ビルドでは <code className="text-green-400">npm ci</code> のようにロックファイル通りに入れるコマンドを使います。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">.env と .env.example の分離</h3>
            <p className="text-sm text-gray-400">
              APIキーなどの機密値を含む <code className="text-green-400">.env</code> は <code className="text-green-400">.gitignore</code> に入れて絶対にコミットせず、
              キー名だけを並べた <code className="text-green-400">.env.example</code> を共有します。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-green-500/10 border border-green-500/30">
        <h2 className="text-xl font-bold text-green-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 環境変数はコードを変更せずに環境ごとの設定や機密情報を渡す仕組み。<code className="text-green-400">export</code> で子プロセスへ引き継ぐ</li>
          <li>&#8226; <code className="text-green-400">PATH</code> は先頭から順に探索される。<code className="text-green-400">which</code> と <code className="text-green-400">echo &quot;$PATH&quot;</code> で実行ファイルの解決先を確認できる</li>
          <li>&#8226; OSツール（apt/brew）、言語バージョン（mise/nvm等）、プロジェクト依存（npm等）を分けて管理する</li>
          <li>&#8226; ロックファイルはGit管理して再現性を保ち、機密値入りの <code className="text-green-400">.env</code> はGit管理から除外する</li>
        </ul>
      </section>

      <Quiz
        color="green"
        questions={[
          {
            question: "PATHに「/usr/local/bin:/usr/bin」が設定され、両方に同名のコマンドが存在するとき、どちらが実行されるか？",
            options: [
              "後ろにある /usr/bin の方が実行される",
              "先頭にある /usr/local/bin の方が実行される",
              "バージョン番号が大きい方が自動選択される",
              "エラーになってどちらも実行されない",
            ],
            answer: 1,
            explanation: "シェルはPATHに列挙されたディレクトリを先頭（左側）から順に探索し、最初に見つかった実行ファイルを起動します。",
          },
          {
            question: "Node.js 20をインストールしたはずなのに「node -v」が古いバージョンのままのとき、原因調査として最初に実行すべきコマンドはどれか？",
            options: [
              "rm -rf /usr/bin/node",
              "which node と echo \"$PATH\"",
              "chmod 777 node",
              "ls -la /tmp",
            ],
            answer: 1,
            explanation: "which node で実際に参照されているバイナリの場所を特定し、echo \"$PATH\" で探索順序を確認するのが最も安全で確実です。",
          },
          {
            question: "チーム開発における .env ファイルとロックファイル（package-lock.json等）の扱いとして正しい組み合わせはどれか？",
            options: [
              "両方ともGitにコミットする",
              "両方とも .gitignore に入れて除外する",
              ".env は .gitignore で除外し、ロックファイルはGitにコミットする",
              ".env はGitにコミットし、ロックファイルは除外する",
            ],
            answer: 2,
            explanation: ".env にはパスワードやAPIキーなど機密情報が含まれるためコミット禁止です。一方ロックファイルは全員の依存バージョンを揃えるためにGit管理します。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="linux-cli" lessonId="env-path-packages" color="green" />
      <LessonNav lessons={lessons} currentId="env-path-packages" basePath="/learn/linux-cli" color="green" />
    </div>
  );
}
