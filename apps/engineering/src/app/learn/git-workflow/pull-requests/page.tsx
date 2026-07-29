import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("git-workflow");

export default function PullRequestsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">Git運用 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">プルリクエストとレビュー</h1>
        <p className="text-gray-400">変更をレビューしてもらうためのプルリクエストの作り方と、レビューを受ける・行う際のポイントを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">レビューしやすいプルリクエストを作る</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          プルリクエスト（PR）は、レビュアーが素早くコンテキストを理解できるように作ることが重要です。
          タイトルには変更内容を、説明文には背景と確認方法を書きます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`## What（何を変更したか）
注文履歴ページにページネーションを追加しました。

## Why（なぜこの変更が必要か）
Issue #482 の対応。注文件数が多いユーザーで一覧表示が遅延していた。

## How（どのように実装したか）
- 1ページ20件のオフセットベースのページネーションを実装
- APIレスポンスにtotalCountを追加

## Testing（確認方法）
- [ ] 注文が21件以上のアカウントで2ページ目に遷移できることを確認
- [ ] 注文が0件のアカウントで空表示になることを確認
- [ ] 既存のユニットテストが通ることを確認

Closes #482`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          PRのサイズも重要です。目安として<strong className="text-orange-400">変更行数200行程度まで</strong>に
          収まるよう分割すると、レビューの質が保たれやすくなります。
          巨大なPRは「LGTM」と流し読みされるリスクが高まります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">レビューを受ける側の心構え</h2>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">指摘はコードへのフィードバックとして受け取る</p>
              <p className="text-gray-400">「このコードは」という指摘を、自分自身への否定と捉えすぎない</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">意図が伝わっていない場合は説明を加える</p>
              <p className="text-gray-400">指摘に対してただ従うだけでなく、意図があれば対話する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">レビュー待ちの時間を減らす工夫をする</p>
              <p className="text-gray-400">PRを小さく保ち、レビュアーが確認しやすい状態にする</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">レビューを行う側の心構え</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">建設的なフィードバック</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 「コードを批判し、人を批判しない」ことを意識する</li>
              <li>&#8226; 指摘には理由を添える（「こうすべき」だけでなく「なぜなら」）</li>
              <li>&#8226; 良い点も具体的に伝える</li>
              <li>&#8226; タイムリーにレビューする（目安: 24時間以内）</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">レビューの3つのステータス</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li><strong className="text-green-400">Approve</strong>: マージして良い状態</li>
              <li><strong className="text-red-400">Request Changes</strong>: マージ前に修正が必要</li>
              <li><strong className="text-gray-300">Comment</strong>: 判断は著者に委ねる質問・提案</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Draft PRとCIゲート</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          実装途中でも<strong className="text-orange-400">Draft PR</strong>として公開することで、
          設計方針を早い段階で確認してもらい、大きな手戻りを防ぐことができます。
          また、多くのチームではCI（自動テスト・静的解析）がすべて緑になることを
          マージの必須条件として設定し、レビュアーがロジックの妥当性に集中できるようにしています。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            CIが落ちている状態でレビューを依頼すると、レビュアーの手間が増え、
            フィードバックのサイクルも遅くなります。まずCIを通してからレビューを依頼しましょう。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; PRの説明文にはWhat/Why/How/Testingを書き、レビュアーの理解を助ける</li>
          <li>&#8226; PRは小さく（目安200行程度）保つことでレビューの質が向上する</li>
          <li>&#8226; レビューは「コードへの指摘」であり、著者個人への否定ではない</li>
          <li>&#8226; Approve / Request Changes / Commentを適切に使い分ける</li>
          <li>&#8226; Draft PRで早期にフィードバックを得て、大きな手戻りを防ぐ</li>
          <li>&#8226; CIが通ってからレビューを依頼するとフィードバックサイクルが速くなる</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "小さなプルリクエストが推奨される理由として最も適切なものはどれか？",
            options: [
              "GitHubの仕様上、大きなPRはエラーになるため",
              "CIの実行が不要になるため",
              "コミットメッセージを省略できるようになるため",
              "レビューの質が保たれやすく、フィードバックが具体的になりやすいため",
            ],
            answer: 3,
            explanation: "大きなPRはレビューが雑になりがちで、小さなPRのほうがレビューの質・具体性が保たれやすくなります。",
          },
          {
            question: "コードレビューにおける健全な姿勢として適切なものはどれか？",
            options: [
              "指摘には理由を添えず結論だけを伝える",
              "「あなたはなぜこう書いたのか」と著者個人を主語に指摘する",
              "「このコードは」を主語にし、理由を添えて指摘する",
              "良い点は指摘せず改善点だけを伝える",
            ],
            answer: 2,
            explanation: "コードを主語にし、理由を添えて伝えることが、建設的で健全なレビュー文化につながります。",
          },
          {
            question: "Draft PRを活用する目的として正しいものはどれか？",
            options: [
              "レビューを完全に省略してマージするため",
              "実装途中の段階で早期に方向性を確認し、大きな手戻りを防ぐため",
              "コミット履歴を非表示にするため",
              "CIのテストを無効化するため",
            ],
            answer: 1,
            explanation: "Draft PRは実装途中でも進捗や方向性を共有できるようにし、後になってからの大きな手戻りを防ぐために使われます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="git-workflow" lessonId="pull-requests" color="orange" />
      <LessonNav lessons={lessons} currentId="pull-requests" basePath="/learn/git-workflow" color="orange" />
    </div>
  );
}
