import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("linux-cli");

export default function SshRemoteLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-1 rounded">Linux・CLI・開発環境 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">SSHとリモートサーバー操作</h1>
        <p className="text-gray-400">公開鍵認証によるSSH接続、config管理、ポートフォワーディングやファイル転送の基本を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">SSHの仕組みと公開鍵認証</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-green-400">SSH</strong>（Secure Shell）は、ネットワーク越しに別のサーバー（クラウド上のLinuxマシンや踏み台サーバーなど）へ
          暗号化された安全な経路でログイン・操作するためのプロトコルです。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          実務では総当たり攻撃に弱いパスワード認証を無効にし、<strong className="text-green-400">公開鍵認証</strong>を使うのが基本です。
          手元で「秘密鍵」と「公開鍵」のペアを作り、公開鍵だけを接続先サーバーに登録します。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">秘密鍵（例: <code className="text-green-400">id_ed25519</code>）</h3>
            <p className="text-sm text-gray-400">自分のPCだけに保管する「本人の鍵」。絶対に他人に渡したりGitへ上げたりしない。権限は <code className="text-green-400">600</code> にする</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">公開鍵（例: <code className="text-green-400">id_ed25519.pub</code>）</h3>
            <p className="text-sm text-gray-400">接続先サーバーの <code className="text-green-400">~/.ssh/authorized_keys</code> やGitHubへ登録する「南京錠」</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">鍵の作成と ~/.ssh/config による接続管理</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          毎回IPアドレスやユーザー名、鍵ファイルのパスを打ち込むのは手間がかかりミスも起きやすくなります。
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">~/.ssh/config</code> に接続設定をまとめておくと、
          短い別名だけで安全に接続できます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm mb-4">
          <code className="text-gray-300">{`# 推奨アルゴリズム Ed25519 で鍵ペアを生成する
ssh-keygen -t ed25519 -C "alice@example.com"

# 秘密鍵と ~/.ssh ディレクトリの権限を適切に設定する
chmod 700 ~/.ssh
chmod 600 ~/.ssh/id_ed25519 ~/.ssh/config`}</code>
        </pre>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# ~/.ssh/config の記述例
Host bastion
  HostName 203.0.113.10
  User deploy
  IdentityFile ~/.ssh/id_ed25519

Host app-staging
  HostName 10.0.1.25
  User deploy
  IdentityFile ~/.ssh/id_ed25519
  ProxyJump bastion    # 踏み台サーバー経由でプライベートネットワークへ接続

# 設定後は短いコマンドだけで接続できる
# ssh app-staging`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ポートフォワーディングで内部サービスへ安全に接続する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          データベース（PostgreSQLやMySQL）や管理画面は、セキュリティ上インターネットへ直接公開せず、
          サーバー内部（プライベートネットワーク）からのみ接続可能にするのが一般的です。
          <strong className="text-green-400">ローカルポートフォワーディング（<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">ssh -L</code>）</strong>を使うと、
          SSHの暗号化トンネルを通じて自分のPCのローカルポートから安全に内部サービスへアクセスできます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 自分のPCの 15432 番ポートへのアクセスを、
# bastion 経由で内部DB (db.internal:5432) へ転送する
ssh -N -L 15432:db.internal:5432 bastion

# 別ターミナルからローカルDBのように接続できる
psql -h 127.0.0.1 -p 15432 -U appuser appdb`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ファイル転送（scp / rsync）とリモート作業の注意点</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ローカルとリモートサーバー間でログファイルや設定ファイルをやり取りする際は、SSHの仕組みをそのまま使う
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">scp</code> や <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">rsync</code> を利用します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# リモートサーバーからログをローカルにコピーする（scp）
scp app-staging:/var/log/app/error.log ./

# ディレクトリを差分だけ高速・安全に同期する（rsync）
# --dry-run (-n) で事前に対象ファイルを確認できる
rsync -avzn ./dist/ app-staging:/var/www/app/
rsync -avz  ./dist/ app-staging:/var/www/app/`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            本番サーバーにSSH接続しているときは、常に <code className="text-green-400">hostname</code> やプロンプトを見て「今どの環境にいるか」を意識しましょう。
            設定変更やデータ操作は原則コード（IaC・CI/CD）経由で行い、直接の手作業は必要最小限にとどめるのが安全です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-green-500/10 border border-green-500/30">
        <h2 className="text-xl font-bold text-green-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; SSH公開鍵認証では<strong className="text-green-400">公開鍵（.pub）をサーバーへ配置</strong>し、<strong className="text-green-400">秘密鍵はローカルで権限600にして厳重保管</strong>する</li>
          <li>&#8226; <code className="text-green-400">~/.ssh/config</code> に <code className="text-green-400">Host</code> や <code className="text-green-400">ProxyJump</code> を書くと接続ミスを防げる</li>
          <li>&#8226; <code className="text-green-400">ssh -L</code> のポートフォワーディングで、外部非公開のDBや管理画面へ安全にアクセスできる</li>
          <li>&#8226; 単発の転送は <code className="text-green-400">scp</code>、ディレクトリ単位の差分同期は <code className="text-green-400">rsync</code>（事前に <code className="text-green-400">-n</code> で確認）を使い分ける</li>
        </ul>
      </section>

      <Quiz
        color="green"
        questions={[
          {
            question: "SSHの秘密鍵ファイルの権限が「644」（他人も読み取り可能）になっていると、SSH接続時に何が起きるか？",
            options: [
              "接続速度が速くなる",
              "セキュリティ上の危険があるためSSHクライアントが鍵の利用を拒否する（UNPROTECTED PRIVATE KEY FILE）",
              "自動的に公開鍵へ変換される",
              "特に問題なく接続できる",
            ],
            answer: 1,
            explanation: "秘密鍵が他ユーザーから読める状態だと危険なため、OpenSSHはエラーを出して接続を拒否します。chmod 600 で所有者のみ読み書き可能にする必要があります。",
          },
          {
            question: "「ssh -N -L 15432:db.internal:5432 bastion」を実行したとき、ローカルPCのどの宛先に接続すれば内部DBへつながるか？",
            options: [
              "db.internal の 15432 番ポート",
              "127.0.0.1（localhost）の 15432 番ポート",
              "bastion の 5432 番ポート",
              "127.0.0.1 の 22 番ポート",
            ],
            answer: 1,
            explanation: "-L <ローカルポート>:<転送先ホスト>:<転送先ポート> の書式なので、自分のPC（127.0.0.1）の15432番に接続するとSSHトンネル経由で db.internal:5432 へ転送されます。",
          },
          {
            question: "rsync を本番やステージング向けに実行する前、実際に何が転送・削除されるかを予行演習で確認するオプションはどれか？",
            options: [
              "--force",
              "--dry-run（または -n）",
              "--delete-all",
              "--silent",
            ],
            answer: 1,
            explanation: "--dry-run（-n）を付けるとファイルを一切変更せずに処理予定の一覧だけを表示してくれるため、誤同期を防げます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="linux-cli" lessonId="ssh-remote" color="green" />
      <LessonNav lessons={lessons} currentId="ssh-remote" basePath="/learn/linux-cli" color="green" />
    </div>
  );
}
