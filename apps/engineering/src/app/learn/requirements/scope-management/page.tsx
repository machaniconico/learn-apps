import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("requirements");

export default function ScopeManagementLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2 py-1 rounded">要件定義 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">スコープ管理とMVP</h1>
        <p className="text-gray-400">やることとやらないことを線引きするスコープ管理と、最小限の価値を検証するMVPの考え方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">スコープクリープとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          プロジェクトが進むにつれて、当初の合意になかった要望が少しずつ追加され、
          気づけば期限内に収まらない量の作業を抱えてしまう現象を
          <strong className="text-emerald-400">スコープクリープ</strong>と呼びます。
          1つ1つの追加は小さく見えても、積み重なると計画全体を崩す原因になります。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            スコープの追加要望自体が悪いわけではありません。問題は、影響範囲やトレードオフを
            合意しないまま「なんとなく」取り込んでしまうことにあります。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">MVP（実用最小限の製品）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-emerald-400">MVP（Minimum Viable Product）</strong>は、
          検証したい仮説に対して、必要最小限の機能で価値を届け、実際のユーザーからの学びを得るための
          製品の作り方です。「安っぽく作る」ことが目的ではなく、
          「何を検証したいか」を明確にした上でスコープを絞り込むことが本質です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">よくある誤解</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#10060; MVP = 品質を落として速く作ること</li>
              <li>&#10060; MVP = 将来使わない機能を削っただけの縮小版</li>
              <li>&#10060; MVPをリリースしたら検証せずそのまま終わり</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">本来の考え方</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#9989; 検証したい仮説を明確にした上で必要最小限を定義する</li>
              <li>&#9989; リリース後に実際の利用データやフィードバックを集めて学ぶ</li>
              <li>&#9989; 学びをもとに次のイテレーションのスコープを決める</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">MoSCoWによる優先順位付け</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          限られた期限の中でスコープを決める際、要望を4段階に分類する
          <strong className="text-emerald-400">MoSCoW法</strong>がよく使われます。
        </p>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">Must have（必須）</p>
            <p className="text-gray-400 text-xs">これがないとリリースする意味がない、絶対に必要な要件</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">Should have（重要）</p>
            <p className="text-gray-400 text-xs">重要だが、なくてもリリース自体は可能な要件</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">Could have（あれば良い）</p>
            <p className="text-gray-400 text-xs">余裕があれば対応する、優先度の低い要件</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">Won&#39;t have（今回は対象外）</p>
            <p className="text-gray-400 text-xs">今回のスコープには含めないと明示的に合意した要件</p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          特に重要なのは<strong className="text-emerald-400">「Won&#39;t have」を明示すること</strong>です。
          「やらないこと」を関係者と合意しておくことで、後から「やるはずだった」という
          認識齟齬を防げます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">スコープ変更を管理するプロセス</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          スコープの変更要望自体を禁止するのではなく、変更を受け入れる際のプロセスを
          決めておくことで、計画への影響を可視化しながら合意形成できます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`変更要望を受け取ったときの確認事項:
1. この変更はどのビジネス価値・課題に紐づくか
2. 既存のMust have要件と比べた優先度はどうか
3. 追加することで、期限・予算・他の要件にどのような影響が出るか
4. 何かを取り除く（トレードオフ）か、期限を延ばすか、追加予算をとるか

→ 上記を関係者に共有し、合意を得てからスコープに反映する`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
        <h2 className="text-xl font-bold text-emerald-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; スコープクリープは、影響範囲を合意しないまま要望を積み重ねることで起きる</li>
          <li>&#8226; MVPは「安く作る」ことではなく「仮説検証に必要な最小限」を届けること</li>
          <li>&#8226; MoSCoW法（Must/Should/Could/Won&#39;t）で優先順位を関係者と合意する</li>
          <li>&#8226; 「やらないこと（Won&#39;t have）」を明示することが認識齟齬の予防になる</li>
          <li>&#8226; スコープ変更は禁止するのではなく、影響を可視化して合意するプロセスを整える</li>
        </ul>
      </section>

      <Quiz
        color="emerald"
        questions={[
          {
            question: "スコープクリープの説明として最も適切なものはどれか？",
            options: [
              "最初から計画されていた大規模な仕様変更のこと",
              "非機能要件を全く定義しないこと",
              "影響範囲を合意しないまま、小さな要望が少しずつ積み重なり計画を崩していく現象",
              "見積もりポイントを厳密に計算しすぎること",
            ],
            answer: 2,
            explanation: "スコープクリープは、1つ1つは小さく見える要望の追加が、合意なく積み重なることで計画全体を崩してしまう現象です。",
          },
          {
            question: "MVP（実用最小限の製品）の本質的な目的として正しいものはどれか？",
            options: [
              "リリース後は一切改善しないこと",
              "とにかく安く早く作ること自体が目的",
              "将来使うかもしれない機能を含めないことが唯一の目的",
              "検証したい仮説に対して必要最小限の機能で価値を届け、学びを得ること",
            ],
            answer: 3,
            explanation: "MVPは仮説検証のための最小限の製品であり、リリース後に得られる学びを次の意思決定に活かすことが本質的な目的です。",
          },
          {
            question: "MoSCoW法で「Won't have」を明示することの効果として適切なものはどれか？",
            options: [
              "非機能要件の検討が不要になる",
              "「やらないこと」を関係者と事前合意し、後からの認識齟齬を防ぐ",
              "見積もりポイントが自動的に下がる",
              "テストを書かなくてよくなる",
            ],
            answer: 1,
            explanation: "「やらないこと」を明示的に合意しておくことで、後になって「やってもらえると思っていた」という認識齟齬を防止できます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="requirements" lessonId="scope-management" color="emerald" />
      <LessonNav lessons={lessons} currentId="scope-management" basePath="/learn/requirements" color="emerald" />
    </div>
  );
}
