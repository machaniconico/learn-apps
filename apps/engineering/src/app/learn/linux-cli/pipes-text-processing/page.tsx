import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("linux-cli");

export default function PipesTextProcessingLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-1 rounded">Linux・CLI・開発環境 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">パイプ・リダイレクトとログ検索</h1>
        <p className="text-gray-400">パイプ(|)とリダイレクトでコマンドを組み合わせ、grep・tail・sortでログを素早く調査する方法を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">リダイレクトで入出力先を切り替える</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コマンドの標準出力や標準エラー出力はデフォルトでターミナル画面に表示されますが、
          <strong className="text-green-400">リダイレクト</strong>を使うと出力先をファイルに切り替えたり、ファイルから標準入力を読み込んだりできます。
        </p>
        <div className="grid md:grid-cols-2 gap-3 mb-4">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-green-400">&gt;</code>（上書き出力） / <code className="text-green-400">&gt;&gt;</code>（追記出力）</p>
            <p className="text-gray-400 text-xs mt-1">標準出力をファイルへ書き出す。<code className="text-green-400">&gt;</code> は既存内容を消して上書き、<code className="text-green-400">&gt;&gt;</code> は末尾に追記する</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-green-400">2&gt;</code> / <code className="text-green-400">2&gt;&amp;1</code></p>
            <p className="text-gray-400 text-xs mt-1">標準エラー出力（2）をファイルへ保存、または標準出力（1）と同じ先へ合流させる</p>
          </div>
        </div>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# コマンドの出力をファイルに保存（上書き）
ls -la > files.txt

# ログファイルに追記する
date >> run.log

# 標準出力と標準エラー出力の両方を1つのログファイルに保存する
npm run build > build.log 2>&1

# 不要なエラー出力だけを捨てる（/dev/null はゴミ箱デバイス）
find / -name "nginx.conf" 2>/dev/null`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">パイプ（|）で小さなコマンドを組み合わせる</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Unix/Linuxには「1つのツールは1つの仕事だけをうまくこなす」という設計思想があります。
          <strong className="text-green-400">パイプ（<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">|</code>）</strong>を使うと、
          左側のコマンドの標準出力をそのまま右側のコマンドの標準入力へ流し込み、複数の単機能コマンドを連結して高度な処理を作れます。
        </p>
        <div className="p-4 rounded-lg bg-gray-800 border border-gray-700 text-sm text-gray-300 mb-4">
          <p className="font-mono text-green-400">ログを読む &#8594; | &#8594; ERROR行だけ抽出 &#8594; | &#8594; 並び替え &#8594; | &#8594; 重複を集計</p>
          <p className="text-gray-400 text-xs mt-2">途中ファイルを作らず、データの流れ（ストリーム）のまま高速に加工できます。</p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">grep・tail・head による素早いログ調査</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          障害調査やバグ確認の現場では、数万行に及ぶログファイルから目的の行を素早く見つけ出す力が求められます。
          巨大なファイルをエディタで開くのではなく、<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">grep</code> や <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">tail</code> を使って必要な部分だけを抜き出します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 特定の文字列を含む行を行番号付きで検索（-n: 行番号, -i: 大文字小文字無視）
grep -ni "timeout" app.log

# マッチした行の前後3行も合わせて表示（エラー前後の文脈を見るのに便利）
grep -C 3 "ERROR" app.log

# ディレクトリ配下の全ファイルから再帰的に検索（-r: 再帰）
grep -rn "API_BASE_URL" src/

# ログの末尾100行を表示
tail -n 100 app.log

# ログの追記をリアルタイムに監視し、ERROR行だけ表示
tail -f app.log | grep --line-buffered "ERROR"`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">sort・uniq・wc でログを集計する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「どのエラーが一番多く発生しているか」「500エラーは何件出たか」を調べるには、
          抽出・並び替え・重複集計・行数カウントをパイプでつなぎます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# ERROR を含む行の件数を数える（wc -l は行数カウント）
grep "ERROR" app.log | wc -l

# アクセスログからHTTPステータスコード（9列目）を取り出し、出現回数が多い順に並べる
awk '{print $9}' access.log | sort | uniq -c | sort -nr

# 出力例:
#  1420 200
#    85 404
#    12 500`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            <code className="text-green-400">uniq</code> は<strong className="text-green-400">連続して並んだ重複行だけ</strong>をまとめるコマンドです。
            そのため、必ず事前に <code className="text-green-400">sort</code> で同じ値を隣同士に並べてから <code className="text-green-400">uniq -c</code> に渡すのが定石です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-green-500/10 border border-green-500/30">
        <h2 className="text-xl font-bold text-green-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; リダイレクトは <code className="text-green-400">&gt;</code> が上書き、<code className="text-green-400">&gt;&gt;</code> が追記、<code className="text-green-400">2&gt;&amp;1</code> でエラー出力も標準出力へ合流できる</li>
          <li>&#8226; パイプ（<code className="text-green-400">|</code>）は左コマンドの標準出力を右コマンドの標準入力へ渡す仕組み</li>
          <li>&#8226; <code className="text-green-400">grep -C</code> でエラー前後の文脈を確認し、<code className="text-green-400">tail -f</code> でリアルタイムにログを追跡する</li>
          <li>&#8226; <code className="text-green-400">sort | uniq -c | sort -nr</code> は現場で頻出する「出現頻度ランキング」の定番パターン</li>
        </ul>
      </section>

      <Quiz
        color="green"
        questions={[
          {
            question: "既存のログファイルの内容を消さずに、コマンドの実行結果を末尾へ追加したいときに使う記号はどれか？",
            options: [
              ">",
              ">>",
              "|",
              "<",
            ],
            answer: 1,
            explanation: "> は既存ファイルを上書きして消してしまいますが、>> は既存の内容を残したまま末尾に追記します。",
          },
          {
            question: "uniq -c で重複行の件数を正しく集計するために、直前に組み合わせる必要があるコマンドはどれか？",
            options: [
              "sort",
              "head",
              "tail",
              "touch",
            ],
            answer: 0,
            explanation: "uniq は隣接する同じ行だけを集約するため、あらかじめ sort で同じ行が連続するように並び替えておく必要があります。",
          },
          {
            question: "「npm run build > build.log 2>&1」は何を行うコマンドか？",
            options: [
              "標準出力だけを画面に表示し、エラーを捨てる",
              "標準出力と標準エラー出力の両方を build.log に保存する",
              "build.log の内容を読み込んでビルドする",
              "ビルドを2回連続で実行する",
            ],
            answer: 1,
            explanation: "> build.log で標準出力（1）の行き先をファイルにし、2>&1 で標準エラー出力（2）も同じ行き先（1）へ合流させています。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="linux-cli" lessonId="pipes-text-processing" color="green" />
      <LessonNav lessons={lessons} currentId="pipes-text-processing" basePath="/learn/linux-cli" color="green" />
    </div>
  );
}
