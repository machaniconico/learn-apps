import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("linux-cli");

export default function PermissionsProcessesLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-1 rounded">Linux・CLI・開発環境 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">ファイル権限とプロセス管理</h1>
        <p className="text-gray-400">rwx権限(chmod/chown)の読み方と、プロセス確認・終了(ps/kill)・シグナルの基礎を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ファイル権限（パーミッション）の読み方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Linuxは複数のユーザーやサービスが同じマシン上で動く前提で作られているため、
          すべてのファイルとディレクトリに「誰が何をできるか」を制御する<strong className="text-green-400">権限（パーミッション）</strong>が設定されています。
          「Permission denied」というエラーに出会ったとき、この読み方を知っていれば即座に原因が分かります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm mb-4">
          <code className="text-gray-300">{`$ ls -l deploy.sh
-rwxr-xr-- 1 alice dev 1024 Dec  3 10:00 deploy.sh
│├──┼──┼──┘
│ │  │  └── その他（other）: r-- (4) 読み取りのみ
│ │  └───── グループ（group）: r-x (5) 読み取り＋実行
│ └──────── 所有者（user）  : rwx (7) 読み取り＋書き込み＋実行
└────────── 種別（- は通常ファイル、d はディレクトリ、l はシンボリックリンク）`}</code>
        </pre>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1"><code className="text-green-400">r</code>（Read = 4）</h3>
            <p className="text-sm text-gray-400">ファイルの内容を読む権限。ディレクトリでは中身の一覧（ls）を見る権限</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1"><code className="text-green-400">w</code>（Write = 2）</h3>
            <p className="text-sm text-gray-400">ファイルを編集する権限。ディレクトリでは配下のファイルを作成・削除する権限</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1"><code className="text-green-400">x</code>（Execute = 1）</h3>
            <p className="text-sm text-gray-400">スクリプトやバイナリを実行する権限。ディレクトリでは <code className="text-green-400">cd</code> で中に入る権限</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">chmod と chown による権限・所有者の変更</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          権限の変更には <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">chmod</code>、
          所有者や所有グループの変更には <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">chown</code> を使います。
          現場でよく登場する代表的な数値パターンを覚えておくと便利です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# スクリプトに実行権限を付与する（よく使う）
chmod +x deploy.sh

# 数値指定で権限を設定する
chmod 755 deploy.sh       # 所有者rwx、他r-x（実行ファイルやディレクトリ）
chmod 644 config.yaml     # 所有者rw-、他r--（通常の設定ファイル）
chmod 600 ~/.ssh/id_ed25519  # 所有者のみrw-（秘密鍵や機密ファイル）

# 所有者とグループを変更する（管理者権限が必要な場合は sudo）
sudo chown www-data:www-data /var/www/app`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            エラーが出たからといって安易に <code className="text-green-400">chmod 777</code>（全員に全権限）にするのは厳禁です。
            セキュリティ事故の原因になるため、常に<strong className="text-green-400">必要最小限の権限（最小権限の原則）</strong>を設定しましょう。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">プロセスの確認とポート占有の調査</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          実行中のプログラムの単位を<strong className="text-green-400">プロセス</strong>と呼び、
          各プロセスには一意の番号である<strong className="text-green-400">PID</strong>（Process ID）が割り当てられます。
          開発中に「サーバーがすでに起動していてポート3000が使えない（EADDRINUSE）」といった場面では、プロセスとポートを確認して原因を特定します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 実行中の全プロセスを詳細表示し、node関連だけ絞り込む
ps aux | grep node

# CPUやメモリ使用率をリアルタイムで監視する（終了は q）
top

# ポート3000を使用しているプロセス（PID）を調べる
lsof -i :3000
# または Linux でよく使われる ss コマンド
ss -ltnp | grep 3000`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">プロセスの終了とシグナルの基礎</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          プロセスに「終了してほしい」「設定を再読み込みしてほしい」といった通知を送る仕組みを<strong className="text-green-400">シグナル</strong>と呼びます。
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">kill</code> コマンドは名前こそ「殺す」ですが、実際には指定したPIDにシグナルを送るコマンドです。
        </p>
        <div className="space-y-3 mb-4">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-green-400">SIGINT (2)</code></p>
            <p className="text-gray-400 text-xs mt-1">キーボードの Ctrl+C で送られる割り込みシグナル。フォアグラウンドのプロセスを中断する</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-green-400">SIGTERM (15)</code>（kill のデフォルト）</p>
            <p className="text-gray-400 text-xs mt-1">「安全に終了してください」という丁寧な終了要求。アプリがDB接続のクローズやファイル保存をしてから終了できる（グレースフルシャットダウン）</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-green-400">SIGKILL (9)</code>（<code className="text-green-400">kill -9</code>）</p>
            <p className="text-gray-400 text-xs mt-1">OSがプロセスを即座に強制終了する。後片付けができないためデータ破損のリスクがあり、SIGTERMで止まらないときの最終手段として使う</p>
          </div>
        </div>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# まずは丁寧な終了（SIGTERM）を送る
kill 12345

# しばらく待っても応答しない場合のみ強制終了（SIGKILL）
kill -9 12345`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-green-500/10 border border-green-500/30">
        <h2 className="text-xl font-bold text-green-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 権限は「所有者・グループ・その他」の3組に対し、<code className="text-green-400">r(4)・w(2)・x(1)</code> の合計で表す</li>
          <li>&#8226; よく使う権限パターンは <code className="text-green-400">755</code>（実行ファイル）・<code className="text-green-400">644</code>（通常ファイル）・<code className="text-green-400">600</code>（秘密鍵）。<code className="text-green-400">777</code> は避ける</li>
          <li>&#8226; 実行中のプロセス確認には <code className="text-green-400">ps aux</code> や <code className="text-green-400">top</code>、ポート占有の確認には <code className="text-green-400">lsof -i</code> を使う</li>
          <li>&#8226; プロセスを止めるときはまず <code className="text-green-400">kill PID</code>（SIGTERM）を送り、止まらないときだけ <code className="text-green-400">kill -9</code>（SIGKILL）を使う</li>
        </ul>
      </section>

      <Quiz
        color="green"
        questions={[
          {
            question: "SSHの秘密鍵ファイルに推奨される権限「600」の意味として正しいものはどれか？",
            options: [
              "全員が読み書きできる",
              "所有者のみ読み書きでき、グループとその他には一切の権限がない",
              "所有者のみ実行でき、読み書きはできない",
              "所有者とグループが読み書きできる",
            ],
            answer: 1,
            explanation: "6はr(4)+w(2)で読み書き可能、0は権限なしを意味します。600（rw-------）は所有者本人だけが読み書きできる安全な設定です。",
          },
          {
            question: "開発サーバーを起動したら「Port 3000 is already in use」と出た。原因のプロセスを調べるのに適したコマンドはどれか？",
            options: [
              "chmod 3000",
              "lsof -i :3000",
              "mkdir 3000",
              "chown :3000",
            ],
            answer: 1,
            explanation: "lsof -i :3000 はポート3000を開いているプロセスとそのPIDを一覧表示するため、不要なプロセスを特定して停止できます。",
          },
          {
            question: "最初から「kill -9」を使わず、まず通常の「kill（SIGTERM）」を使うべき理由は何か？",
            options: [
              "kill -9 はLinuxでは使えないから",
              "SIGTERMの方がプロセスに後片付け（ファイル保存や接続の安全な切断）の機会を与えられるから",
              "kill -9 は実行に数分かかるから",
              "SIGTERMはログを自動で消去してくれるから",
            ],
            answer: 1,
            explanation: "SIGTERMはプロセス側で捕捉してグレースフルシャットダウンを行えますが、SIGKILL（-9）は即座に強制終了するため書き込み中のデータが壊れる可能性があります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="linux-cli" lessonId="permissions-processes" color="green" />
      <LessonNav lessons={lessons} currentId="permissions-processes" basePath="/learn/linux-cli" color="green" />
    </div>
  );
}
