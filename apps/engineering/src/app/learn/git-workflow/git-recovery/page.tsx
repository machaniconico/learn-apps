import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("git-workflow");

export default function GitRecoveryLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">Git運用 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">履歴の修復</h1>
        <p className="text-gray-400">reset・revert・reflogなどを使って誤った変更を取り消し、Gitの履歴を安全に修復する方法を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">git resetの3つのモード</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">git reset</code>は、
          ブランチの指すコミットを別のコミットに移動させるコマンドです。
          モードによって、作業ディレクトリとステージ（インデックス）への影響が変わります。
        </p>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-orange-400">--soft</code></p>
            <p className="text-gray-400 text-xs">コミットだけ取り消し、変更内容はステージ済みの状態として残す</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-orange-400">--mixed</code>（デフォルト）</p>
            <p className="text-gray-400 text-xs">コミットとステージを取り消し、変更内容は作業ディレクトリに残す</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm"><code className="text-orange-400">--hard</code></p>
            <p className="text-gray-400 text-xs">コミット・ステージ・作業ディレクトリの変更内容をすべて破棄する</p>
          </div>
        </div>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm mt-4">
          <code className="text-gray-300">{`# 直前のコミットを取り消すが、変更内容はステージ済みで残しておきたい
git reset --soft HEAD~1

# 直前のコミットを取り消し、変更をすべて完全に破棄する（注意して使う）
git reset --hard HEAD~1`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            <code className="text-orange-400">--hard</code>は変更内容を完全に破棄するため、
            未保存の作業を失うリスクがあります。実行前に本当に破棄してよい内容か確認しましょう。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">git revert: 公開済みの履歴を安全に取り消す</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">git reset</code>は
          履歴そのものを書き換えるため、すでに他の人がpullした共有済みの履歴に対して使うと、
          自分と相手の履歴が食い違ってしまいます。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          公開済みの変更を打ち消したい場合は、
          <code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">git revert</code>を使います。
          revertは過去のコミットを削除するのではなく、
          <strong className="text-orange-400">その変更内容を打ち消す新しいコミットを追加</strong>します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 問題のあったコミットを打ち消す新しいコミットを作成する
git revert a1b2c3d

# 履歴には元のコミットも残ったまま、打ち消しのコミットが追加される
# a1b2c3d  feat: 割引ロジックを変更
# f9e8d7c  Revert "feat: 割引ロジックを変更"`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">git reflogで失ったコミットを復旧する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          誤って<code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">git reset --hard</code>を
          実行してしまったり、ブランチを削除してしまった場合でも、
          <code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">git reflog</code>を使えば
          復旧できることがあります。reflogは、HEADやブランチ参照がどう移動してきたかの履歴を記録しています。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# HEADの移動履歴を確認する
git reflog

# 出力例:
# f9e8d7c HEAD@{0}: reset: moving to HEAD~1
# a1b2c3d HEAD@{1}: commit: feat: 割引ロジックを変更

# 失われたコミット a1b2c3d を指すブランチを作って復旧する
git branch recovered-work a1b2c3d`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            reflogに記録が残っている限り、コミット自体が完全に消えることは基本的にありません。
            誤操作に気づいたら、慌てず新しい変更を加える前にreflogを確認しましょう。
          </p>
          <p className="text-sm text-gray-300 mt-2">
            ただしreflogには限界があります。reflogはローカルのリポジトリだけに記録され、pushやcloneでは共有されません。
            また記録には期限があり、到達可能なコミットは既定で90日、到達不能になったコミットは既定で30日で
            ガベージコレクションの対象になります。さらに、一度もコミットしていない変更(未コミットの作業内容やステージだけの変更)は
            そもそもreflogに記録されないため、reflogでは救えません。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">誤ってpushしてしまった場合の対処</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          共有ブランチに対してforce-pushで履歴を上書きすると、
          他の人が同じブランチをベースに進めていた作業が失われる恐れがあります。
          どうしても必要な場合は、通常の<code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">--force</code>より
          安全な<code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">--force-with-lease</code>を使います。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# リモートの状態が自分の把握しているものと違う場合はpushを拒否してくれる
git push --force-with-lease origin feature/my-branch`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          <code className="text-orange-400">--force-with-lease</code>は、
          自分が最後に取得したリモートの状態から誰かが変更を加えていた場合にpushを中断するため、
          他の人の作業を気づかずに上書きしてしまう事故を防げます。
          それでもmain・developなど共有度の高いブランチへのforce-pushは避けるべきです。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; resetは--soft/--mixed/--hardでステージ・作業ディレクトリへの影響が異なる</li>
          <li>&#8226; 公開済みの履歴を安全に取り消すには、新しい打ち消しコミットを追加するrevertを使う</li>
          <li>&#8226; reflogはHEADの移動履歴を記録しており、誤操作からの復旧に使える</li>
          <li>&#8226; 共有ブランチへのforce-pushは避け、必要な場合は--force-with-leaseを使う</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "すでに他の人がpull済みの公開済みコミットを安全に取り消す方法はどれか？",
            options: [
              "何もせず放置する",
              "git revertで打ち消しの新しいコミットを追加する",
              "git reset --hardで履歴自体を書き換える",
              "該当のコミットをリモートリポジトリから直接削除する",
            ],
            answer: 1,
            explanation: "revertは履歴を書き換えず、変更内容を打ち消す新しいコミットを追加するため、共有済みの履歴に対して安全に使えます。",
          },
          {
            question: "誤ってgit reset --hardを実行し、必要なコミットを消してしまった場合に有効な手段はどれか？",
            options: [
              "リポジトリを削除して再クローンする",
              "git commit --amendを実行する",
              "諦めて最初から作業をやり直す",
              "git reflogでHEADの移動履歴を確認し、失われたコミットを指すブランチを作って復旧する",
            ],
            answer: 3,
            explanation: "reflogにはHEADの移動履歴が残っているため、そこから失われたコミットのハッシュを見つけて復旧できます。",
          },
          {
            question: "共有ブランチへのforce-pushで--force-with-leaseを使う利点はどれか？",
            options: [
              "自分が把握しているリモートの状態から他の人が変更を加えていた場合にpushを中断し、他人の作業の上書き事故を防げる",
              "pushの速度が向上する",
              "コミットメッセージを自動生成できる",
              "コンフリクトが二度と発生しなくなる",
            ],
            answer: 0,
            explanation: "--force-with-leaseは、リモートの状態が自分の想定と異なる（＝他の人が変更を加えた）場合にpushを拒否するため、通常のforceより安全です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="git-workflow" lessonId="git-recovery" color="orange" />
      <LessonNav lessons={lessons} currentId="git-recovery" basePath="/learn/git-workflow" color="orange" />
    </div>
  );
}
