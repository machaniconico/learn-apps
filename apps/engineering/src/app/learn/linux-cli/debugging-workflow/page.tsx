import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("linux-cli");

export default function DebuggingWorkflowLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-1 rounded">Linux・CLI・開発環境 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">デバッグと問題切り分けの進め方</h1>
        <p className="text-gray-400">再現手順の最小化、仮説検証、二分探索・ログ・ブレークポイントを使った体系的な原因調査を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">勘に頼らないデバッグの基本サイクル</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          バグや環境トラブルが起きたとき、思いつきでコードを書き換えて試す「当てずっぽうデバッグ」は時間がかかるうえ、別の不具合を生みやすくなります。
          ベテランエンジニアほど、科学実験のように<strong className="text-green-400">観察 &#8594; 再現 &#8594; 仮説 &#8594; 検証</strong>のサイクルを小さく回します。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">事実と期待のギャップを正確に観察する</p>
              <p className="text-gray-400 text-sm">「動かない」ではなく、「〇〇を入力したら△△になるはずが、実際には□□というエラーになった」と事実を言語化する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">再現手順を最小化する</p>
              <p className="text-gray-400 text-sm">100%確実に再現する最短の手順（最小再現ケース）を作る。不要な条件を削るだけで原因が見えることも多い</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">仮説を立てて1つずつ検証する</p>
              <p className="text-gray-400 text-sm">「もし原因がAなら、Xを確認すればYになるはず」と予測してからログや実験で確かめる。一度に複数箇所を変えない</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold shrink-0">4</span>
            <div>
              <p className="text-white font-semibold">根本原因を修正し、再発防止テストを残す</p>
              <p className="text-gray-400 text-sm">表面的な回避ではなく原因を取り除き、同じバグが再発しないよう自動テストを追加する</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">エラーメッセージとスタックトレースの読み方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          エラーメッセージや<strong className="text-green-400">スタックトレース</strong>（関数の呼び出し履歴）は、システムがくれる最大のヒントです。
          長いエラーが出ても怯まず、次の3点に注目して読み解きます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm mb-4">
          <code className="text-gray-300">{`TypeError: Cannot read properties of undefined (reading 'email')
    at sendWelcomeMail (src/services/mail.ts:42:18)      # ← 自分のコードで最初に落ちた場所
    at registerUser (src/services/user.ts:19:5)          # ← その呼び出し元
    at processTicksAndRejections (node:internal/...)     # ← ライブラリ・ランタイム内部`}</code>
        </pre>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">1. エラー種別と本文</h3>
            <p className="text-sm text-gray-400">「何が起きたか」の要約。上記なら <code className="text-green-400">undefined</code> から <code className="text-green-400">email</code> を読もうとしている</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">2. 自分のコードの行番号</h3>
            <p className="text-sm text-gray-400">ライブラリ内部の行は一旦飛ばし、<code className="text-green-400">src/</code> など自分のプロジェクトのファイルと行番号を探す</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-1">3. 最初のエラー（Root Cause）</h3>
            <p className="text-sm text-gray-400">連鎖的に大量のエラーが出ている場合、一番最初に起きたエラー（または <code className="text-green-400">Caused by:</code> の奥）が本質であることが多い</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">二分探索で原因箇所を高速に絞り込む</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          処理の流れが長い場合、最初から1行ずつ調べるのではなく、全体の<strong className="text-green-400">ちょうど真ん中</strong>で「ここまでデータは正しいか？」を確認します。
          正しければ後半に、おかしければ前半に原因があると分かるため、調査範囲を毎回半分に絞り込めます（二分探索）。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          「以前は動いていたのに、いつの間にか壊れた（リグレッション）」というケースでは、Gitのコミット履歴を二分探索する
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">git bisect</code> が非常に強力です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 二分探索を開始する
git bisect start
git bisect bad                 # 現在のコミットはバグがある
git bisect good v1.2.0         # v1.2.0 時点では正常に動いていた

# Gitが真ん中のコミットをチェックアウトするので、動作確認して good / bad を伝える
# 100コミットあっても約7回の確認で原因コミットを1つに特定できる！
git bisect good   # または git bisect bad

# 調査が終わったら元のブランチに戻る
git bisect reset`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ログ出力・ブレークポイントと環境差の切り分け</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          状況に応じて「ログ出力（プリントデバッグ）」と「デバッガのブレークポイント」を使い分け、さらにコード以外の要因（環境差・キャッシュ）も疑う視点を持つと解決速度が上がります。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-2">ログ出力（プリントデバッグ）</h3>
            <ul className="text-gray-300 text-sm space-y-1.5">
              <li>&#8226; 非同期処理・並列処理・リモート環境の調査に強い</li>
              <li>&#8226; 時系列の流れを一覧で俯瞰できる</li>
              <li>&#8226; 調査後は不要なデバッグログを消し忘れないよう注意</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-green-400 mb-2">ブレークポイント（デバッガ）</h3>
            <ul className="text-gray-300 text-sm space-y-1.5">
              <li>&#8226; 実行を一時停止し、変数の値やコールスタックを丸ごと観察できる</li>
              <li>&#8226; コードを書き換えずに1行ずつステップ実行できる</li>
              <li>&#8226; 複雑な条件分岐や状態変化を追うときに特に有効</li>
            </ul>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            「コードは合っているはずなのに動かない」ときは、変更したファイルが保存・ビルドされているか、環境変数が読み込まれているか、
            ブラウザやビルドツールの古いキャッシュが残っていないかなど、<strong className="text-green-400">前提条件そのもの</strong>を疑ってみましょう。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-green-500/10 border border-green-500/30">
        <h2 className="text-xl font-bold text-green-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; デバッグは「観察 &#8594; 最小再現 &#8594; 仮説 &#8594; 検証」のサイクルで行い、一度に複数箇所を当てずっぽうで変えない</li>
          <li>&#8226; スタックトレースはエラー本文と「自分のコードのファイル名・行番号」、そして最初のエラーに注目して読む</li>
          <li>&#8226; 処理の中間地点で正しさを確認する<strong className="text-green-400">二分探索</strong>や <code className="text-green-400">git bisect</code> で原因範囲を高速に絞り込める</li>
          <li>&#8226; ログ出力とブレークポイントを使い分け、コードだけでなく環境変数・バージョン・キャッシュなど前提条件も確認する</li>
        </ul>
      </section>

      <Quiz
        color="green"
        questions={[
          {
            question: "バグ調査で「最小再現手順」を作る最大の理由は何か？",
            options: [
              "バグ報告書の文字数を増やすため",
              "無関係な要因を取り除き、仮説の検証と修正確認を素早く確実に行えるようにするため",
              "エラーメッセージを隠すため",
              "テストコードを書かなくて済むようにするため",
            ],
            answer: 1,
            explanation: "再現手順を最小化するとノイズが減って原因が見えやすくなり、修正後に本当に直ったかの検証も何度でも短時間で繰り返せます。",
          },
          {
            question: "「1週間前までは動いていたのに、最近のコミットのどれかで動かなくなった」という原因を高速に特定できるGitコマンドはどれか？",
            options: [
              "git stash",
              "git bisect",
              "git init",
              "git tag",
            ],
            answer: 1,
            explanation: "git bisect は正常だったコミットと壊れたコミットの間を二分探索し、最小限の確認回数で原因コミットを特定してくれます。",
          },
          {
            question: "仮説を検証するときに避けるべき行動はどれか？",
            options: [
              "変更する箇所を1つに絞り、期待する結果を予測してから実行する",
              "スタックトレースにある自分のコードの行番号を確認する",
              "関係ありそうな3箇所の設定とコードを同時に書き換えて動作確認する",
              "環境変数やキャッシュが最新かどうかを確認する",
            ],
            answer: 2,
            explanation: "複数箇所を同時に変えると、直ったとしても「どれが効いたのか」が分からず、別の不具合が混ざる原因にもなります。変更は1つずつ検証するのが鉄則です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="linux-cli" lessonId="debugging-workflow" color="green" />
      <LessonNav lessons={lessons} currentId="debugging-workflow" basePath="/learn/linux-cli" color="green" />
    </div>
  );
}
