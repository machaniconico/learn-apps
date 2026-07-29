import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function DeploymentStrategiesLesson() {
  const lessons = getAllLessons("cicd");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-teal-500/20 text-teal-400 text-xs font-semibold px-2 py-1 rounded">CI/CD レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">デプロイ戦略</h1>
        <p className="text-gray-400">ブルーグリーン・カナリアリリースなど、リスクを抑えて本番環境へデプロイする戦略を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜデプロイ戦略が必要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          テストをどれだけ充実させても、本番環境特有の問題（想定外のトラフィック、設定差異等）は
          リリースして初めて分かることがあります。デプロイ戦略は、
          <strong className="text-teal-400">問題が起きたときの影響範囲を最小化し、素早く元に戻せるようにする</strong>ための工夫です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ブルーグリーンデプロイ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          稼働中の環境（Blue）とは別に、新バージョンをまるごと展開した環境（Green）を用意し、
          準備が整ったらロードバランサーの向き先を一気に切り替える手法です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <h3 className="font-semibold text-blue-400 mb-1">Blue（現行）</h3>
            <p className="text-sm text-gray-300">現在ユーザーに向けて公開中の旧バージョン</p>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-1">Green（新環境）</h3>
            <p className="text-sm text-gray-300">新バージョンを事前に展開し、検証を済ませた環境</p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          問題が起きた場合、ロードバランサーの向き先をBlueへ戻すだけで即座にロールバックできるのが最大の利点です。
          一方で、2環境分のインフラコストがかかる点がトレードオフになります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">カナリアリリース</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          炭鉱で有毒ガスを検知するためにカナリアを連れて行った故事にちなんだ名前です。
          新バージョンをまず<strong className="text-teal-400">一部のユーザー（例: 5%）</strong>にだけ公開し、
          エラー率や指標に問題がなければ徐々に展開範囲を広げていきます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# ① カナリアリリースの進め方（概念的な流れ）
1. 新バージョンをデプロイし、トラフィックの5%だけ流す
2. エラー率・レイテンシなどの指標を監視する
3. 問題がなければ 25% → 50% → 100% と段階的に拡大する
4. 異常を検知したら即座にトラフィックを0%へ戻す(ロールバック)`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          ブルーグリーンが「一気に切り替える」のに対し、カナリアは
          <strong className="text-teal-400">段階的に切り替える</strong>点が特徴で、
          問題発生時の影響ユーザー数を最小限に抑えられます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ローリングデプロイとの比較</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ローリングデプロイは、稼働中のサーバー群を1台ずつ順番に新バージョンへ入れ替えていく手法です。
          追加インフラが不要な分コストは抑えられますが、切り替え中は新旧バージョンが混在するため、
          後方互換性のない変更には注意が必要です。
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-700 text-left text-gray-400">
                <th className="py-2 pr-4">戦略</th>
                <th className="py-2 pr-4">切り替え方</th>
                <th className="py-2">特徴</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-4 font-semibold text-teal-400">ブルーグリーン</td>
                <td className="py-2 pr-4">一気に切り替え</td>
                <td className="py-2">即時ロールバック可能・コスト高め</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-4 font-semibold text-teal-400">カナリア</td>
                <td className="py-2 pr-4">段階的に拡大</td>
                <td className="py-2">影響範囲を最小化・監視が前提</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold text-teal-400">ローリング</td>
                <td className="py-2 pr-4">1台ずつ順番に</td>
                <td className="py-2">追加インフラ不要・新旧混在に注意</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-teal-500/10 border border-teal-500/30">
        <h2 className="text-lg font-bold text-teal-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; デプロイ戦略の目的は問題発生時の影響範囲を抑え、素早く戻せるようにすること</li>
          <li>&#8226; ブルーグリーンは一気に切り替え、即時ロールバックできる</li>
          <li>&#8226; カナリアは段階的に展開し、影響ユーザー数を最小化する</li>
          <li>&#8226; ローリングは追加インフラ不要だが新旧バージョンの混在に注意する</li>
        </ul>
      </section>

      <Quiz
        color="teal"
        questions={[
          {
            question: "ブルーグリーンデプロイの特徴として適切なものはどれか？",
            options: [
              "新バージョンを1台ずつ順番に入れ替えていく手法",
              "新旧2つの環境を用意し、トラフィックの向き先を一気に切り替える手法で、即時ロールバックがしやすい",
              "テストを一切行わずに本番へ直接反映する手法",
              "常に全ユーザーの1%だけにしか公開しない手法",
            ],
            answer: 1,
            explanation: "ブルーグリーンは新旧2環境を用意し、ロードバランサーの向き先を切り替えることで即時にロールバックできるのが特徴です。",
          },
          {
            question: "カナリアリリースの進め方として適切なものはどれか？",
            options: [
              "最初から100%のユーザーに新バージョンを公開する",
              "一部のユーザーにだけ新バージョンを公開し、指標に問題がなければ段階的に展開範囲を広げる",
              "新バージョンは一切公開せず旧バージョンのみ運用し続ける",
              "本番環境ではなく開発環境にのみ適用する概念",
            ],
            answer: 1,
            explanation: "カナリアリリースは一部ユーザーへの限定公開から始め、問題がなければ段階的に対象を広げていく戦略です。",
          },
          {
            question: "ローリングデプロイを採用する際に注意すべき点として適切なものはどれか？",
            options: [
              "追加インフラのコストが非常に高くなる点",
              "切り替え中に新旧バージョンが混在するため、後方互換性のない変更に注意が必要な点",
              "ロールバックが一切不可能になる点",
              "テストを完全に省略できるようになる点",
            ],
            answer: 1,
            explanation: "ローリングデプロイは1台ずつ入れ替えるため、切り替え期間中は新旧バージョンが同時に稼働することになります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cicd" lessonId="deployment-strategies" color="teal" />
      <LessonNav lessons={lessons} currentId="deployment-strategies" basePath="/learn/cicd" color="teal" />
    </div>
  );
}
