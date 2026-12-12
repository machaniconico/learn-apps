import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("linux-cli");

export default function ShellBasicsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-1 rounded">Linux・CLI・開発環境 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">シェルと基本コマンド</h1>
        <p className="text-gray-400">ターミナルでのディレクトリ移動・ファイル操作・標準入力/出力/エラー出力の基本を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜエンジニアはターミナル（CLI）を使うのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          マウスでアイコンをクリックして操作する画面を<strong className="text-green-400">GUI</strong>（Graphical User Interface）、
          キーボードからコマンドを入力して操作する画面を<strong className="text-green-400">CLI</strong>（Command Line Interface）と呼びます。
          そして、CLI上で入力されたコマンドを解釈してOSに実行を依頼するプログラムが<strong className="text-green-400">シェル</strong>（bash や zsh など）です。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">再現性と自動化</h3>
            <p className="text-sm text-gray-400">操作をテキストのコマンドとして記録・共有でき、スクリプトにすれば何度でも同じ手順を自動実行できる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">リモートサーバー対応</h3>
            <p className="text-sm text-gray-400">本番サーバーやDockerコンテナの多くはGUIを持たず、CLI経由でしか操作できない</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">組み合わせの柔軟さ</h3>
            <p className="text-sm text-gray-400">検索・抽出・変換など小さなコマンドを組み合わせて、大量のファイルやログを一瞬で処理できる</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ディレクトリ移動とファイル操作の基本</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Linuxのファイルシステムは、頂点であるルートディレクトリ（<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">/</code>）から枝分かれする木構造になっています。
          ルートから書く場所の指定を<strong className="text-green-400">絶対パス</strong>（例: <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">/var/log/app.log</code>）、
          今いるディレクトリ（カレントディレクトリ）を起点に書く指定を<strong className="text-green-400">相対パス</strong>（例: <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">./src/index.ts</code>）と呼びます。
        </p>
        <div className="grid md:grid-cols-2 gap-3 mb-4">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-green-400">pwd</code> / <code className="text-green-400">ls -la</code> / <code className="text-green-400">cd</code></p>
            <p className="text-gray-400 text-xs mt-1">現在地の確認、隠しファイルを含む一覧表示、ディレクトリ移動（<code className="text-green-400">..</code> は親、<code className="text-green-400">~</code> はホーム）</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-green-400">mkdir -p</code> / <code className="text-green-400">touch</code></p>
            <p className="text-gray-400 text-xs mt-1">親ディレクトリもまとめて作成（-p）、空ファイルの作成や更新日時の更新</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-green-400">cp -r</code> / <code className="text-green-400">mv</code></p>
            <p className="text-gray-400 text-xs mt-1">ファイルやディレクトリのコピー（-rは再帰）、移動およびリネーム</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-green-400">rm</code> / <code className="text-green-400">cat</code> / <code className="text-green-400">less</code></p>
            <p className="text-gray-400 text-xs mt-1">削除（ゴミ箱に入らず即消去）、内容の全出力、長いファイルのページ閲覧</p>
          </div>
        </div>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 現在のディレクトリを確認し、プロジェクト配下へ移動
pwd
cd ~/projects/my-app

# 隠しファイル（.env や .git など）も含めて詳細表示
ls -la

# 階層ディレクトリを一括作成してファイルをコピー
mkdir -p logs/archive
cp app.log logs/archive/app-2026.log

# 1つ前のディレクトリに戻る
cd -`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            <code className="text-green-400">rm -rf</code> は確認なしでディレクトリごと完全に削除します。
            実行前に <code className="text-green-400">pwd</code> で現在地を確かめ、まずは <code className="text-green-400">ls</code> で対象ファイルを確認する習慣をつけましょう。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">標準入力・標準出力・標準エラー出力と終了ステータス</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Linuxのコマンドは、データの入口と出口として3つの標準的な通り道（ストリーム）を持っています。
          それぞれの番号（ファイルディスクリプタ）を理解しておくと、後のレッスンで学ぶリダイレクトやパイプが一気に分かりやすくなります。
        </p>
        <div className="space-y-3 mb-4">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold shrink-0">0</span>
            <div>
              <p className="text-white font-semibold">標準入力（stdin）</p>
              <p className="text-gray-400 text-sm">コマンドが受け取るデータ。通常はキーボード入力だが、ファイルや別コマンドの出力に差し替えられる</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">標準出力（stdout）</p>
              <p className="text-gray-400 text-sm">コマンドの正常な実行結果が出力される先。通常はターミナル画面に表示される</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">標準エラー出力（stderr）</p>
              <p className="text-gray-400 text-sm">エラーメッセージや警告が出力される先。正常出力と分離されているため、ログとエラーを分けて扱える</p>
            </div>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mb-4">
          さらに、すべてのコマンドは終了時に<strong className="text-green-400">終了ステータス</strong>（整数値）を返します。
          <strong className="text-green-400">0が成功、0以外が失敗</strong>というルールになっており、直前の結果は <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">$?</code> で確認できます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 成功するコマンド
ls /tmp
echo $?   # 0（正常終了）

# 存在しないファイルを参照（エラー出力が出る）
ls /no-such-file
echo $?   # 2（異常終了：0以外の値）

# 成功したときだけ次のコマンドを実行する（&&）
npm test && npm run build`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">現場で作業を速く安全にする基本操作</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コマンドをすべて暗記する必要はありません。補完・履歴検索・ヘルプ参照を使いこなすことで、入力ミスを防ぎつつ作業スピードを大きく上げられます。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1"><code className="text-green-400">Tab</code> キー補完</h3>
            <p className="text-sm text-gray-400">ファイル名やコマンド名を途中まで打ってTabを押すと自動補完され、タイプミスを防げる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1"><code className="text-green-400">Ctrl + R</code>（履歴検索）</h3>
            <p className="text-sm text-gray-400">過去に実行したコマンドをキーワードで逆順検索して再利用できる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1"><code className="text-green-400">Ctrl + C</code>（実行中断）</h3>
            <p className="text-sm text-gray-400">終わらない処理や誤って実行したコマンドをその場で中断する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1"><code className="text-green-400">--help</code> / <code className="text-green-400">man</code></h3>
            <p className="text-sm text-gray-400">オプションが分からないときは <code className="text-green-400">ls --help</code> や <code className="text-green-400">man grep</code> で公式マニュアルを引く</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-green-500/10 border border-green-500/30">
        <h2 className="text-xl font-bold text-green-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; シェルはCLIの入力を解釈してOSに実行を依頼する窓口であり、自動化やリモート操作に欠かせない</li>
          <li>&#8226; 絶対パス（<code className="text-green-400">/</code> 始まり）と相対パス（<code className="text-green-400">.</code> や <code className="text-green-400">..</code>）を意識し、<code className="text-green-400">pwd</code> と <code className="text-green-400">ls -la</code> で現在地を把握する</li>
          <li>&#8226; コマンドには標準入力（0）・標準出力（1）・標準エラー出力（2）の3つの通り道がある</li>
          <li>&#8226; 終了ステータス <code className="text-green-400">$?</code> は 0 が成功・0以外が失敗を表し、<code className="text-green-400">&amp;&amp;</code> などの制御にも使われる</li>
          <li>&#8226; <code className="text-green-400">rm</code> はゴミ箱を経由せず即座に削除されるため、対象と現在地の確認を徹底する</li>
        </ul>
      </section>

      <Quiz
        color="green"
        questions={[
          {
            question: "標準出力と標準エラー出力が別のストリームに分かれている主な利点は何か？",
            options: [
              "画面の文字色を自動で変えるため",
              "正常な処理結果とエラーメッセージを別々に保存・処理できるため",
              "実行速度を2倍にするため",
              "ファイルを自動でバックアップするため",
            ],
            answer: 1,
            explanation: "正常な結果（stdout）とエラー情報（stderr）が分離されているため、結果をパイプで次のコマンドに渡してもエラーメッセージが混ざらず、別ファイルに記録することもできます。",
          },
          {
            question: "コマンド「npm test && npm run build」の挙動として正しいものはどれか？",
            options: [
              "npm test の成否に関係なく npm run build を実行する",
              "npm test と npm run build を同時に並列実行する",
              "npm test が正常終了（終了ステータス0）したときだけ npm run build を実行する",
              "npm test が失敗したときだけ npm run build を実行する",
            ],
            answer: 2,
            explanation: "&& は左側のコマンドの終了ステータスが0（成功）だった場合のみ右側のコマンドを実行します。CIやデプロイ手順でよく使われます。",
          },
          {
            question: "隠しファイル（.env など）も含めてカレントディレクトリの詳細情報を表示するコマンドはどれか？",
            options: [
              "pwd -a",
              "ls -la",
              "cd -la",
              "cat -a",
            ],
            answer: 1,
            explanation: "ls の -a オプションはドットで始まる隠しファイルも表示し、-l オプションは権限・所有者・サイズなどの詳細情報を表示します。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="linux-cli" lessonId="shell-basics" color="green" />
      <LessonNav lessons={lessons} currentId="shell-basics" basePath="/learn/linux-cli" color="green" />
    </div>
  );
}
