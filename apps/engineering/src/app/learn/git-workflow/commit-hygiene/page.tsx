import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("git-workflow");

export default function CommitHygieneLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">Git運用 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">コミットの作法</h1>
        <p className="text-gray-400">意味のある単位でコミットを分割し、読み手に伝わるコミットメッセージを書く作法を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">意味のある単位でコミットする（Atomic Commit）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          1つのコミットには、<strong className="text-orange-400">1つの論理的な変更</strong>だけを
          含めるようにします。これを「アトミックなコミット」と呼びます。
          複数の目的が混ざったコミットは、後から特定の変更だけを取り消したり、
          原因を特定したりする作業を難しくします。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">避けたいコミット</h3>
            <p className="text-gray-300 text-sm">
              「ログイン機能を追加 + 無関係なタイポ修正 + フォーマッターの一括適用」を
              1つのコミットにまとめてしまう
            </p>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">望ましいコミット</h3>
            <p className="text-gray-300 text-sm">
              「ログイン機能を追加」「タイポを修正」「フォーマッターを適用」を
              それぞれ独立したコミットに分ける
            </p>
          </div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            コミットを分けておくと、<code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">git bisect</code>で
            バグ混入コミットを特定しやすくなり、<code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">git revert</code>で
            特定の変更だけをピンポイントに取り消せるようになります。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">良いコミットメッセージの構造</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コミットメッセージは、将来の自分やチームメンバーが履歴を読んだときに、
          「何を・なぜ変更したか」が伝わるように書きます。
          多くのチームでConventional Commitsに似た接頭辞（prefix）を使う運用が採用されています。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`<type>: <要約（何をしたか、命令形で簡潔に）>

<本文（任意・なぜその変更が必要だったかの背景）>

<フッター（任意・関連Issue番号など）>

# 例:
feat: 注文履歴のページネーションを追加

一覧表示が1000件を超えると読み込みが遅くなっていたため、
20件ずつのページネーションに変更した。

Closes #482`}</code>
        </pre>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm mt-4">
          <div><code className="text-orange-400">feat:</code> <span className="text-gray-300">新機能</span></div>
          <div><code className="text-orange-400">fix:</code> <span className="text-gray-300">バグ修正</span></div>
          <div><code className="text-orange-400">refactor:</code> <span className="text-gray-300">リファクタリング</span></div>
          <div><code className="text-orange-400">docs:</code> <span className="text-gray-300">ドキュメント</span></div>
          <div><code className="text-orange-400">test:</code> <span className="text-gray-300">テスト追加・修正</span></div>
          <div><code className="text-orange-400">chore:</code> <span className="text-gray-300">雑務・設定変更</span></div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コミットメッセージのアンチパターン</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">避けたい例</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li><code className="text-red-400">修正</code> <span className="text-gray-500">- 何を？</span></li>
              <li><code className="text-red-400">wip</code> <span className="text-gray-500">- 作業中の内容が不明</span></li>
              <li><code className="text-red-400">fix bug</code> <span className="text-gray-500">- どのバグ？</span></li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">言い換えた例</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li><code className="text-green-400">fix: カート合計金額が税込で計算されない問題を修正</code></li>
              <li><code className="text-green-400">feat: 検索結果のページネーションを追加</code></li>
              <li><code className="text-green-400">refactor: UserRepositoryをインターフェースベースに変更</code></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">インタラクティブrebaseでコミットを整理する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          作業中は「wip」「typo修正」のような細かいコミットを積み重ねてしまうこともあります。
          プルリクエストとして提出する前に、
          <code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">git rebase -i</code>で
          コミットを整理し、意味のある単位にまとめ直すことができます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 直近5コミットをインタラクティブrebaseで整理する
git rebase -i HEAD~5

# エディタが開き、各コミットに対して操作を選べる
pick a1b2c3d feat: ログインフォームを追加
squash e4f5g6h wip
squash h7i8j9k typo修正
pick k0l1m2n test: ログインフォームのテストを追加

# squash を指定したコミットは直前のコミットに統合される`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            rebaseによる履歴の書き換えは、<strong className="text-orange-400">まだ他の人と共有していない自分専用のブランチ</strong>で
            行うのが原則です。すでにpushして他の人が使っている履歴を書き換えると、
            チームメンバーの作業と食い違いが生じます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 1コミットには1つの論理的な変更だけを含める（Atomic Commit）</li>
          <li>&#8226; コミットメッセージは「何を・なぜ」変更したかが伝わるように書く</li>
          <li>&#8226; type接頭辞（feat/fix/refactor等）を使うとコミットの種類が一目で分かる</li>
          <li>&#8226; プルリクエスト提出前にインタラクティブrebaseでコミットを整理できる</li>
          <li>&#8226; 履歴の書き換え（rebase）は、まだ共有していない自分専用のブランチで行う</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "アトミックなコミットの利点として正しいものはどれか？",
            options: [
              "コミット数が減りリポジトリの容量が節約できる",
              "git bisectでのバグ混入コミットの特定や、git revertでの特定変更の取り消しがしやすくなる",
              "コミットメッセージを書く必要がなくなる",
              "レビューを省略できるようになる",
            ],
            answer: 1,
            explanation: "1コミットが1つの論理的変更にまとまっていると、原因特定や取り消し対象の特定がしやすくなります。",
          },
          {
            question: "次のうち良いコミットメッセージの例はどれか？",
            options: [
              "修正",
              "wip",
              "fix: カート合計金額が税込で計算されない問題を修正",
              "fix bug",
            ],
            answer: 2,
            explanation: "「何を修正したか」が具体的に分かるメッセージが良いコミットメッセージです。他の選択肢は変更内容が読み取れません。",
          },
          {
            question: "インタラクティブrebaseで履歴を書き換える際に注意すべき点はどれか？",
            options: [
              "常にmainブランチに対して直接rebaseを行うべきである",
              "すでにpushして他の人と共有済みの履歴を書き換えると、チームメンバーの作業と食い違いが生じる",
              "rebaseは絶対に使ってはいけない操作である",
              "rebaseを行うとコミットメッセージが自動生成される",
            ],
            answer: 1,
            explanation: "rebaseは履歴そのものを書き換えるため、他の人がすでに取得している共有済みの履歴に対して行うと矛盾が生じます。自分専用のブランチで行うのが原則です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="git-workflow" lessonId="commit-hygiene" color="orange" />
      <LessonNav lessons={lessons} currentId="commit-hygiene" basePath="/learn/git-workflow" color="orange" />
    </div>
  );
}
