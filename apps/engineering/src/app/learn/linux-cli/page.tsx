import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("linux-cli");

const quizQuestions: QuizQuestion[] = [
  {
    question: "コマンドの実行結果が正常終了したことを示す終了ステータス（$?）の値はどれか？",
    options: [
      "1",
      "0",
      "200",
      "-1",
    ],
    answer: 1,
    explanation: "Unix/Linuxでは、終了ステータス0が正常終了、0以外（1〜255）が何らかのエラーや異常終了を意味します。",
  },
  {
    question: "ファイル権限「-rwxr-xr--」を8進数の数値表記で表したものはどれか？",
    options: [
      "754",
      "644",
      "755",
      "764",
    ],
    answer: 0,
    explanation: "r=4, w=2, x=1で計算します。所有者rwx=7、グループr-x=5、その他r--=4なので754になります。",
  },
  {
    question: "応答しなくなったプロセスを終了させるとき、最初に送るべきシグナルはどれか？",
    options: [
      "SIGKILL（-9）を最初から送る",
      "SIGSTOPを送って停止させる",
      "SIGTERM（デフォルト・15）を送り、安全な終了処理の機会を与える",
      "SIGHUPを送って再起動させる",
    ],
    answer: 2,
    explanation: "まずはSIGTERM（15）を送り、プロセスがファイル保存や接続クローズなどの後片付けをして終了できるようにします。それでも止まらない場合の最終手段がSIGKILL（-9）です。",
  },
  {
    question: "パイプ（|）の役割として正しい説明はどれか？",
    options: [
      "コマンドの出力をファイルに上書き保存する",
      "前のコマンドの標準出力を、次のコマンドの標準入力として渡す",
      "2つのコマンドを同時に並列実行し、出力を混ぜて表示する",
      "コマンドの標準エラー出力だけを削除する",
    ],
    answer: 1,
    explanation: "パイプ（|）は左側のコマンドの標準出力（stdout）を右側のコマンドの標準入力（stdin）につなぎ、小さなコマンドを組み合わせて処理する仕組みです。",
  },
  {
    question: "リアルタイムで追記され続けるアプリケーションログを監視するのに適したコマンドはどれか？",
    options: [
      "cat app.log",
      "head -n 10 app.log",
      "tail -f app.log",
      "wc -l app.log",
    ],
    answer: 2,
    explanation: "tail -f はファイルの末尾を表示し続け、新しい行が追記されるたびにリアルタイムで画面へ出力します。",
  },
  {
    question: "ツールをインストールしたのに「command not found」と表示されるとき、最初に確認すべきものはどれか？",
    options: [
      "ディスクの空き容量",
      "環境変数PATHにその実行ファイルのディレクトリが含まれているか",
      "SSHの公開鍵が登録されているか",
      "ファイルの文字コードがUTF-8かどうか",
    ],
    answer: 1,
    explanation: "シェルは環境変数PATHに列挙されたディレクトリを先頭から順に探してコマンドを実行します。インストール先がPATHに含まれていないと command not found になります。",
  },
  {
    question: "SSHの公開鍵認証において、接続先のリモートサーバー側に配置するのはどちらか？",
    options: [
      "秘密鍵（~/.ssh/id_ed25519 など）",
      "公開鍵（~/.ssh/id_ed25519.pub の中身）",
      "秘密鍵と公開鍵の両方",
      "ローカルPCのパスワードファイル",
    ],
    answer: 1,
    explanation: "公開鍵をリモートサーバーの ~/.ssh/authorized_keys に登録し、秘密鍵は絶対に外部へ出さず自分の手元（ローカルPC）で厳重に保管します。",
  },
  {
    question: "バグの原因調査（デバッグ）で最初に取り組むべきこととして最も適切なのはどれか？",
    options: [
      "思いつく箇所のコードを片っ端から書き換えてみる",
      "エラーメッセージを無視してサーバーを再起動する",
      "現象を正確に観察し、最小限の再現手順を確立する",
      "最初からコードをすべて書き直す",
    ],
    answer: 2,
    explanation: "確実に再現できる最小手順を作れれば、仮説の検証や修正後の確認が素早く正確に行えるようになります。闇雲な修正は原因を見失うもとです。",
  },
];

export default function LinuxCliCategoryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-green-400 mb-2">Linux・CLI・開発環境</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="beginner" />
          <span className="text-gray-500 text-sm">6レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          日々の開発・調査・サーバー操作を支えるターミナルとLinuxの基礎を学びます。
          基本コマンドや標準入出力から、ファイル権限とプロセス管理、パイプを使ったログ検索、
          環境変数とPATH、SSHによるリモート操作、体系的なデバッグの進め方まで、
          実務の現場で毎日使う土台を身につけましょう。
        </p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId="linux-cli" totalLessons={6} color="green" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/linux-cli" color="green" />
      </section>

      <section className="mb-12 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このカテゴリで学ぶこと</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Webアプリの本番サーバーやCI環境、Dockerコンテナの多くはLinuxで動いています。
          またローカル開発でも、ビルド・テスト・Git・パッケージ管理など大半の作業はCLIで行います。
          このカテゴリでは、<strong className="text-green-400">「なんとなくコピペして実行する」状態から卒業</strong>し、
          仕組みを理解して安全・高速に開発環境を操れる力を養います。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128187;</div>
            <h3 className="font-semibold text-white mb-1">CLIで自在に操作する</h3>
            <p className="text-sm text-gray-400">ファイル操作・権限・プロセス・パイプを組み合わせて作業を効率化する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9881;&#65039;</div>
            <h3 className="font-semibold text-white mb-1">開発環境とリモートを扱う</h3>
            <p className="text-sm text-gray-400">環境変数・PATH・パッケージ管理・SSH接続を安全に構築・運用する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128269;</div>
            <h3 className="font-semibold text-white mb-1">ログと手順で原因を突き止める</h3>
            <p className="text-sm text-gray-400">再現手順の最小化と仮説検証で、バグや環境トラブルを体系的に解決する</p>
          </div>
        </div>
      </section>

      <Quiz questions={quizQuestions} color="green" />
    </div>
  );
}
