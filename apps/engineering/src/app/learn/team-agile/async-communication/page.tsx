import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("team-agile");

export default function AsyncCommunicationLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">チーム開発・アジャイル レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">非同期コミュニケーションと質問の仕方</h1>
        <p className="text-gray-400">結論先出し・背景と再現情報の共有など、リモート・チーム開発で信頼されるテキスト術を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">非同期コミュニケーションが基本になる理由</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          エンジニアの仕事は深い集中（フロー状態）を必要とします。
          リモートワークやフレックスタイムが普及した現在、Slack・GitHub Issue・ドキュメントなどを使った
          <strong className="text-orange-400">非同期コミュニケーション</strong>（相手が自分のタイミングで読んで返信できるやり取り）が
          チーム開発の基盤になっています。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          非同期の最大の利点は、お互いの集中時間を守りつつ、やり取りの履歴がテキストとして残り、
          後からチーム全員が検索・参照できる点です。一方で、情報が不足していると
          「どういう状況ですか？」「何を試しましたか？」と何往復も発生し、かえって時間を奪ってしまいます。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">「No Hello」の原則</p>
          <p className="text-sm text-gray-300">
            チャットで「お疲れ様です！少し質問よろしいでしょうか？」とだけ送って返事を待つのは避けましょう。
            挨拶と一緒に用件・背景・質問内容を1回のメッセージにまとめるだけで、お互いの待ち時間が劇的に減ります。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">一発で伝わる質問テンプレート</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          技術的な質問や相談をするときは、次の5要素を箇条書きで整理すると、
          回答者が状況を一瞬で把握でき、的確なアドバイスをもらいやすくなります。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">結論・お願いしたいこと（先出し）</p>
              <p className="text-gray-400 text-sm">「〇〇のエラー原因の切り分けについて相談したいです」「A案とB案どちらがよいか意見をください」</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">背景・目的（何を達成したいか）</p>
              <p className="text-gray-400 text-sm">最終目的を添えることで、より良い別解を教えてもらえることがある（XY問題の回避）</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">期待する結果と実際の結果（事実）</p>
              <p className="text-gray-400 text-sm">エラーメッセージ全文、実行コマンド、環境（OS・バージョン）、関連PRやコードへのリンク</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">4</span>
            <div>
              <p className="text-white font-semibold">自分で調べたこと・試したこと</p>
              <p className="text-gray-400 text-sm">すでに試した手順を書くことで、同じ提案の重複を防ぎ、原因の絞り込みが進む</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">5</span>
            <div>
              <p className="text-white font-semibold">自分の仮説・期限</p>
              <p className="text-gray-400 text-sm">「〇〇の設定が怪しいと見ています」「急ぎではないので明日中にお時間あるときに」など優先度も添える</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">オープンなチャンネルを使う意味</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「初歩的な質問だから恥ずかしい」と感じて、特定の先輩にDM（ダイレクトメッセージ）で質問したくなることがあります。
          しかしチーム開発では、機密情報や個人的な相談を除き<strong className="text-orange-400">公開チャンネルで質問すること</strong>が強く推奨されます。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">回答が早くなる</h3>
            <p className="text-sm text-gray-400">特定の人が忙しくても、手の空いている別のメンバーがすぐ答えられる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">チームの資産になる</h3>
            <p className="text-sm text-gray-400">同じ疑問を持つ他のメンバーや将来の新メンバーが検索して解決できる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">認識のズレに気づける</h3>
            <p className="text-sm text-gray-400">「実はその仕様が変わっています」と第三者が補足してくれることがある</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">非同期と同期（通話・対面）の使い分け</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          すべてをテキストだけで解決しようとすると、かえって時間がかかる場面もあります。
          「テキストで3往復しても噛み合わない」「感情やニュアンスが重要な相談」「複雑な設計のホワイトボード議論」は、
          <strong className="text-orange-400">5〜15分の短い通話（ハドル）に切り替える</strong>のが賢い判断です。
        </p>
        <p className="text-gray-300 leading-relaxed">
          通話で決まったことは、最後に必ず元のスレッドやIssueに<strong className="text-orange-400">「決定事項と理由」を3行で書き残す</strong>と、
          参加していなかったメンバーにも共有され、後から見返せる記録になります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 非同期では<strong className="text-orange-400">結論先出し</strong>と「1回の投稿で必要な情報をそろえる」意識が重要</li>
          <li>&#8226; 質問時は「目的・期待と実際の結果・エラー全文・試したこと・仮説」を整理して伝える</li>
          <li>&#8226; 質問はDMではなく原則<strong className="text-orange-400">公開チャンネル</strong>で行い、チームのナレッジにする</li>
          <li>&#8226; テキストで3往復しても解決しない複雑な議論は短い通話に切り替え、結論をテキストで残す</li>
          <li>&#8226; 質問を書き出すプロセス自体が頭を整理し、自己解決につながることも多い</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "質問するときに「本来の目的（背景）」もあわせて伝えるべき理由は何か？",
            options: [
              "文章を長くして丁寧な印象を与えるため",
              "質問者が想定している手段より、本来の目的に対してより適切な解決策を提案してもらえることがあるため",
              "背景を書かないとチャットツールがエラーになるため",
              "回答者に作業をすべて代行してもらうため",
            ],
            answer: 1,
            explanation: "手段だけを聞くと遠回りな解決策になりがちです（XY問題）。背景と目的を伝えることで、より本質的でシンプルな別解を得られることがあります。",
          },
          {
            question: "チーム開発で技術的な質問をDMではなく公開チャンネルで行うべき主な理由はどれか？",
            options: [
              "公開チャンネルの方が文字数制限が大きいから",
              "誰でも回答でき、やり取りが検索可能なチーム全体のナレッジとして残るから",
              "DMは送信から24時間で自動削除されるから",
              "質問した回数を人事評価にカウントしてもらうため",
            ],
            answer: 1,
            explanation: "公開チャンネルでの質問は回答速度が上がるだけでなく、同じ問題にぶつかる他のメンバーの助けにもなり、属人化を防ぎます。",
          },
          {
            question: "非同期テキストから短い通話（同期コミュニケーション）に切り替えた後に行うべき大切な習慣はどれか？",
            options: [
              "通話した内容はその場限りにして記録を残さない",
              "通話で決まった結論と理由を元のスレッドやIssueに簡潔に書き残す",
              "通話の録音データを全員にDMで送る",
              "次回からはすべて電話で連絡するようにルールを変える",
            ],
            answer: 1,
            explanation: "同期で素早く合意した内容をテキストで残しておくことで、不参加者への共有と将来の振り返りが可能になります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="team-agile" lessonId="async-communication" color="orange" />
      <LessonNav lessons={lessons} currentId="async-communication" basePath="/learn/team-agile" color="orange" />
    </div>
  );
}
