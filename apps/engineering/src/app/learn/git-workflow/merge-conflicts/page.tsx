import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("git-workflow");

export default function MergeConflictsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">Git運用 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">コンフリクトの解消</h1>
        <p className="text-gray-400">複数人での変更が衝突するマージコンフリクトが起きる仕組みと、安全に解消する手順を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コンフリクトが起きる仕組み</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Gitは通常、共通の祖先コミットを基準に2つの変更を自動で統合する
          <strong className="text-orange-400">3-way merge</strong>という方式を使います。
          しかし、2つのブランチが<strong className="text-orange-400">同じファイルの同じ箇所</strong>を
          異なる内容に変更していた場合、どちらを採用すべきかGitには判断できません。
          このときにマージコンフリクトが発生します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`共通の祖先:
  const TAX_RATE = 0.08

自分のブランチでの変更:
  const TAX_RATE = 0.10

相手のブランチでの変更:
  const TAX_RATE = 0.10 // ただし端数処理のコメント付き

→ 同じ行に対する変更内容が異なるため、Gitは自動統合できずコンフリクトになる`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コンフリクトマーカーの読み方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コンフリクトが起きると、該当ファイルに次のようなマーカーが挿入されます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`<<<<<<< HEAD
const TAX_RATE = 0.10 // 自分のブランチの変更内容
=======
const TAX_RATE = 0.10 // 相手のブランチの変更内容（端数処理のコメント付き）
>>>>>>> feature/update-tax-comment`}</code>
        </pre>
        <ul className="text-gray-300 text-sm space-y-2 mt-4">
          <li>&#8226; <code className="text-orange-400">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> から <code className="text-orange-400">=======</code> まで: 自分側（現在のブランチ）の内容</li>
          <li>&#8226; <code className="text-orange-400">=======</code> から <code className="text-orange-400">&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> まで: 取り込もうとしている相手側の内容</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">安全な解消手順</h2>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">両方の変更内容を理解する</p>
              <p className="text-gray-400">単純にどちらかを消すのではなく、それぞれの変更の意図を確認する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">マーカーを削除し、統合後のコードを書く</p>
              <p className="text-gray-400">&lt;&lt;&lt;&lt;&lt;&lt;&lt; ・=======・&gt;&gt;&gt;&gt;&gt;&gt;&gt; の記号自体も必ず削除する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">解消後に必ずテストを再実行する</p>
              <p className="text-gray-400">見た目上マーカーが消えていても、統合結果が意図通り動くとは限らない</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">4</span>
            <div>
              <p className="text-white font-semibold">解消した変更をコミットする</p>
              <p className="text-gray-400">マージコミットまたはrebase継続によって、解消結果を記録する</p>
            </div>
          </div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            コンフリクト解消はコードを書き換える作業そのものです。
            解消後にテストを実行せずコミットしてしまうと、マーカーの消し忘れや意図しないロジックの混在に
            気づけないまま統合されてしまうことがあります。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">rebaseとmerge、コンフリクトの起きやすさ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">git merge</code>と
          <code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">git rebase</code>は
          どちらもブランチを統合する手段ですが、コンフリクトへの向き合い方が異なります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">merge</h3>
            <p className="text-gray-300 text-sm">複数のコミット分の差分をまとめて1回のコンフリクト解消で統合できる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">rebase</h3>
            <p className="text-gray-300 text-sm">コミットを1つずつ積み直すため、コンフリクトがコミットごとに複数回発生することがある</p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          そもそもコンフリクトを減らす最善の予防策は、
          <strong className="text-orange-400">ブランチの寿命を短くし、mainの変更をこまめに取り込む</strong>ことです。
          差分が小さいうちに統合するほど、コンフリクトの発生頻度も規模も小さくなります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; コンフリクトは、同じ箇所への異なる変更をGitが自動統合できない場合に発生する</li>
          <li>&#8226; コンフリクトマーカーは自分側と相手側の内容を区切って表示する</li>
          <li>&#8226; 両方の変更意図を理解した上で統合後のコードを書き、マーカーは必ず削除する</li>
          <li>&#8226; 解消後は必ずテストを再実行してから、統合結果をコミットする</li>
          <li>&#8226; ブランチの寿命を短くしこまめに同期することが、コンフリクトの最善の予防策</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "マージコンフリクトが発生する典型的な状況はどれか？",
            options: [
              "リモートリポジトリが存在しない場合",
              "2つのブランチが全く異なるファイルを変更した場合",
              "2つのブランチが同じファイルの同じ箇所を異なる内容に変更した場合",
              "コミットメッセージが空欄の場合",
            ],
            answer: 2,
            explanation: "同じ箇所への異なる変更は、Gitの3-way mergeアルゴリズムがどちらを採用すべきか判断できず、コンフリクトになります。",
          },
          {
            question: "コンフリクト解消後に必ず行うべきことはどれか？",
            options: [
              "コンフリクトマーカーが消えていることだけを確認し、すぐコミットする",
              "解消は行わずそのままpushする",
              "コンフリクトが起きたファイルはすべて削除する",
              "統合後のコードでテストを再実行し、意図通りに動作することを確認してからコミットする",
            ],
            answer: 3,
            explanation: "マーカーが消えていても統合結果が正しく動作するとは限らないため、テストを再実行して確認することが重要です。",
          },
          {
            question: "コンフリクトを予防するための最善の習慣として適切なものはどれか？",
            options: [
              "ブランチをできるだけ長期間維持し、まとめて一度に統合する",
              "ブランチの寿命を短く保ち、mainの変更をこまめに取り込む",
              "コミットメッセージを英語で統一する",
              "レビューを省略してマージを速める",
            ],
            answer: 1,
            explanation: "差分が小さいうちに統合するほどコンフリクトの発生頻度と規模を小さく抑えられるため、短命なブランチとこまめな同期が予防策になります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="git-workflow" lessonId="merge-conflicts" color="orange" />
      <LessonNav lessons={lessons} currentId="merge-conflicts" basePath="/learn/git-workflow" color="orange" />
    </div>
  );
}
