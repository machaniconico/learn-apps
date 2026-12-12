import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("team-agile");

export default function RetrospectiveLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">チーム開発・アジャイル レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">振り返り(レトロスペクティブ)</h1>
        <p className="text-gray-400">KPTなどでチームの課題を安全に振り返り、次のスプリントで実行できる改善アクションにつなげる方法を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜ振り返り（レトロスペクティブ）が必要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          どんなに優秀なメンバーが集まっても、最初から完璧な開発プロセスで動けるチームはありません。
          日々の開発に追われていると、「レビューが遅れがち」「仕様の確認漏れが何度も起きる」といった
          小さな摩擦が積み重なり、気づかないうちにチームの生産性やモチベーションが低下してしまいます。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-orange-400">レトロスペクティブ（振り返り）</strong>は、
          スプリントの終わりに立ち止まり、「うまくいったこと」と「改善したいこと」をチーム全員で言語化して、
          次のスプリントから少しずつ働き方を良くしていくための仕組みです。
          アジャイル開発が継続的に強くなるエンジンそのものと言えます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">心理的安全性と「プライムディレクティブ」</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          振り返りが失敗する最大の原因は、<strong className="text-orange-400">「誰が悪いか」を責める場（反省会）になってしまうこと</strong>です。
          個人を責めると、メンバーはミスや課題を隠すようになり、本質的な問題が見えなくなります。
        </p>
        <div className="p-4 rounded-lg bg-gray-800 border border-orange-500/30 mb-4">
          <p className="text-sm text-orange-400 font-semibold mb-1">レトロスペクティブの最重要原則（Prime Directive）</p>
          <p className="text-sm text-gray-300 leading-relaxed">
            「何が見つかったとしても、当時の状況・持っている知識・スキル・リソースの中で、
            全員が最善を尽くしていたと理解し、本当に信じること。」
          </p>
        </div>
        <p className="text-gray-300 leading-relaxed">
          「Aさんの確認不足」と人に原因を求めるのではなく、
          「チェックリストや自動テストがなく、人為的ミスを防げない仕組みになっていた」と
          <strong className="text-orange-400">プロセス・仕組みに焦点を当てる</strong>ことで、誰もが安心して課題を共有できます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">代表的なフレームワーク：KPT法</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          現場で最もよく使われる振り返り手法が<strong className="text-orange-400">KPT（ケプト）</strong>です。
          付箋やオンラインホワイトボードを使い、次の3つの観点で意見を出し合います。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">Keep（良かったこと・続けること）</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              うまく機能した取り組みや、これからも続けたい習慣。「PRを小さくしたらレビューが半日で終わった」など。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">Problem（課題・困ったこと）</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              うまくいかなかったことや違和感。「仕様の前提が開発途中で変わり手戻りが起きた」など。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">Try（次に試すこと）</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Keepをさらに伸ばす、またはProblemを解消するために次のスプリントで試す具体的な実験。
            </p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed text-sm">
          ほかにも、感情を共有しやすい「Fun / Done / Learn」や、時系列で出来事を並べる「タイムライン振り返り」など、
          チームの雰囲気に合わせて手法を変えるとマンネリを防げます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">「やりっぱなし」を防ぐTryの設計コツ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          振り返りでよくある失敗が、「気をつける」「コミュニケーションを増やす」といった抽象的なTryを大量に出して、
          次のスプリントでは誰も覚えていない状態です。改善を定着させるには次の3点が有効です。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">数は1〜2個に絞る</p>
              <p className="text-gray-400 text-sm">投票などで最も効果が高そうな1〜2個だけを選び、確実に実行する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">行動レベルまで具体化し、推進者（オーナー）を決める</p>
              <p className="text-gray-400 text-sm">「レビューを早くする」ではなく「毎日13時にPR確認タイムを15分取る（声かけ：〇〇）」のように書く</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">次回の振り返り冒頭で前回のTryを検証する</p>
              <p className="text-gray-400 text-sm">効果があればKeepへ昇格し、合わなければやめる。Tryは「永続ルール」ではなく「1スプリント限定の実験」と捉える</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; レトロスペクティブは個人を責める反省会ではなく、<strong className="text-orange-400">仕組みとプロセスを改善する場</strong></li>
          <li>&#8226; 心理的安全性を保つため「全員が当時の最善を尽くしていた」という前提を共有する</li>
          <li>&#8226; KPTでは Keep（続ける）・Problem（課題）・Try（次に試す）の3軸で整理する</li>
          <li>&#8226; Tryは<strong className="text-orange-400">1〜2個に絞り、具体的な行動とオーナーを決める</strong>ことで形骸化を防ぐ</li>
          <li>&#8226; 次の振り返り冒頭で前回のTryの効果を検証し、良ければKeepへ定着させる</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "レトロスペクティブで課題（Problem）を議論する際の適切な姿勢はどれか？",
            options: [
              "ミスをした担当者を特定して次から気をつけるよう厳しく注意する",
              "個人の能力ではなく、作業プロセスやツール・仕組みのどこに改善余地があるかに焦点を当てる",
              "雰囲気が悪くなるので課題は一切出さずKeepだけ話す",
              "マネージャだけで改善策を決めて開発者に通達する",
            ],
            answer: 1,
            explanation: "個人ではなくプロセスや仕組みに原因を求めることで、心理的安全性を保ちながら再発防止につながる改善策を生み出せます。",
          },
          {
            question: "KPTの「Try（次に試すこと）」の書き方として最も実行されやすいものはどれか？",
            options: [
              "「コミュニケーションを密にして認識齟齬をなくす」",
              "「バグを出さないように各自しっかり確認する」",
              "「新規機能の着手前に5分間、POと受け入れ基準を声に出して確認する（進行：担当エンジニア）」",
              "「すべての課題を解決するために10個の新しいルールを明日から導入する」",
            ],
            answer: 2,
            explanation: "いつ・誰が・何をするかが明確で、小さく試せる行動レベルのTryにすることで、次のスプリントで確実に実行・検証できます。",
          },
          {
            question: "前回のスプリントで決めたTryがうまく機能しなかった場合、次回の振り返りで取るべき対応はどれか？",
            options: [
              "一度決めたルールなので無理にでも永遠に続ける",
              "Tryは実験として捉え、なぜ合わなかったかを学んだうえで修正または中止する",
              "Tryを提案したメンバーを批判する",
              "今後は振り返り自体を開催しないようにする",
            ],
            answer: 1,
            explanation: "Tryは「次のスプリントで試す実験」です。効果がなければ潔くやめるか別の形に調整する柔軟さが、継続的改善の鍵になります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="team-agile" lessonId="retrospective" color="orange" />
      <LessonNav lessons={lessons} currentId="retrospective" basePath="/learn/team-agile" color="orange" />
    </div>
  );
}
