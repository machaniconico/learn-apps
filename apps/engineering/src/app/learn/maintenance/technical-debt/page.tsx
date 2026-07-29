import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function TechnicalDebtLesson() {
  const lessons = getAllLessons("maintenance");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-yellow-500/20 text-yellow-400 text-xs font-semibold px-2 py-1 rounded">保守 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">技術的負債との付き合い方</h1>
        <p className="text-gray-400">
          短期的な近道が将来のコストになる技術的負債の性質と、返済の優先順位をつける考え方を学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">技術的負債とは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-yellow-400">技術的負債</strong>は、期限内のリリースを優先して選んだ
          近道や妥協が、将来の開発速度を遅くする形で「利子」を伴って返ってくることを、
          金融の負債にたとえた考え方です。負債そのものが常に悪いわけではなく、
          意図的に選ぶ場合と、無意識に生まれる場合があります。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          Martin Fowlerは技術的負債を「意図的か無意識か」「思慮深いか無謀か」の2軸で整理しています。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-yellow-400 mb-1">思慮深く・意図的な負債</h3>
            <p className="text-sm text-gray-400">
              「今回は期限を優先してこの設計で進め、後で見直す」と自覚した上で選ぶ近道。
              チームで合意し、返済計画を残しておくことが重要。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-yellow-400 mb-1">無謀・意図的な負債</h3>
            <p className="text-sm text-gray-400">
              「設計を考えている時間はない、とにかく今は動かす」とリスクを承知の上で近道を選ぶ。
              その場では速く見えても、後で必ず利子として跳ね返ってくる。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-yellow-400 mb-1">思慮深く・無意識の負債</h3>
            <p className="text-sm text-gray-400">
              実装を終えて初めて「本当はこう設計すべきだった」と分かる負債。
              設計時点では最善だと思えた判断が、経験の蓄積によって後から見直される。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-yellow-400 mb-1">無謀・無意識な負債</h3>
            <p className="text-sm text-gray-400">
              設計を知らない、あるいは考慮せずに書かれたコードによって、後から気づく負債。
              コードレビューや設計知識の共有で減らしていくべきもの。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">「利子」が意味するもの</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          技術的負債を放置すると、その部分に関わる変更のたびに理解や修正のコストが積み重なります。
          この積み重なるコストを、金融の利子にたとえています。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`負債を放置した場合の典型的な進行

1回目の変更: 複雑な条件分岐を読み解くのに30分余分にかかる
2回目の変更: さらに条件分岐が増え、読み解きに1時間かかる
3回目の変更: 誰も全体を把握できず、変更のたびに新しいバグが混入する
  → 「利子」が積み重なり、最終的な開発速度が大きく低下する`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">優先順位のつけ方: 全部返すのではなく戦略的に</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          技術的負債をすべて解消しようとして開発を長期間止めるのは現実的ではありません。
          <strong className="text-yellow-400">利子の高い負債から優先的に返済する</strong>戦略が有効です。
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4">
          <li><strong className="text-yellow-400">変更頻度の高い箇所</strong>: よく手を入れる部分の負債は利子が積み重なりやすい</li>
          <li><strong className="text-yellow-400">障害の発生源になりやすい箇所</strong>: バグの温床になっている負債は優先度が高い</li>
          <li><strong className="text-yellow-400">新機能開発を妨げている箇所</strong>: そこを直さないと次の開発が進まない負債</li>
          <li><strong className="text-yellow-400">滅多に触らない箇所</strong>: 多少の負債があっても影響が小さく、後回しでよい</li>
        </ul>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">現実的な進め方</p>
          <p className="text-sm text-gray-300">
            新機能開発を止めて負債返済に専念するのではなく、「触るついでに直す(ボーイスカウトルール)」や
            スプリントの一定割合を負債返済にあてるなど、開発と並行して継続的に返していくのが実務的です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">負債を可視化・追跡する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          負債は「なんとなく気になっている」状態のままにせず、記録して可視化することで、
          チーム全体で優先順位を議論できるようになります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`// TODOコメントによる記録の例
// TODO(tech-debt): この関数は注文種別ごとの分岐が複雑化している。
// 新しい注文種別を追加する際は、まずポリモーフィズムでの整理を検討すること。
// 関連issue: #482

// 負債レジストリ(バックログ)の項目例
- [ ] 決済モジュールのテストカバレッジ不足(利子: 高, 変更頻度: 高)
- [ ] 通知バッチの重複コード整理(利子: 中, 変更頻度: 低)`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-yellow-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>技術的負債には意図的なものと無意識なものがあり、意図的な負債は合意と返済計画が重要</li>
          <li>負債を放置すると変更コストが「利子」として積み重なっていく</li>
          <li>すべてを一度に返すのではなく、変更頻度や影響度が高い箇所から戦略的に返済する</li>
          <li>TODOコメントや負債レジストリで可視化し、開発と並行して継続的に返していく</li>
        </ul>
      </section>

      <Quiz
        color="yellow"
        questions={[
          {
            question: "技術的負債における「利子」が意味するものとして正しいものはどれか？",
            options: [
              "契約上のペナルティ金額",
              "金融機関に実際に支払う金銭的な費用",
              "テストにかかる実行時間",
              "負債を放置した結果、その部分に手を入れるたびに積み重なっていく理解・修正のコスト",
            ],
            answer: 3,
            explanation: "利子は、負債を放置することでその周辺の変更コストが徐々に(複利的に)増えていくことをたとえたものです。",
          },
          {
            question: "技術的負債への現実的な向き合い方として適切なものはどれか？",
            options: [
              "負債は記録せず、気づいた人が個別に判断すればよい",
              "変更頻度や影響度が高い負債から優先順位をつけ、開発と並行して継続的に返済する",
              "負債は放置しても自然に消えるので対応不要",
              "すべての負債を一度に解消するまで新機能開発を停止する",
            ],
            answer: 1,
            explanation: "負債をゼロにすることを目指すのではなく、影響度や頻度に基づいて優先順位をつけ、開発と並行して戦略的に返済していくのが現実的なアプローチです。",
          },
          {
            question: "意図的で思慮深い技術的負債を選ぶ際に重要なことは何か？",
            options: [
              "チームで合意し、後で返済する計画を残しておく",
              "負債という言葉を使わずに済ませる",
              "二度と見直さないと決めて進める",
              "誰にも知らせず個人の判断だけで進める",
            ],
            answer: 0,
            explanation: "意図的な負債は、チームでの合意と「後で見直す」という返済計画を残しておくことで、無意識の負債と違い将来コントロールしやすくなります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="maintenance" lessonId="technical-debt" color="yellow" />
      <LessonNav lessons={lessons} currentId="technical-debt" basePath="/learn/maintenance" color="yellow" />
    </div>
  );
}
