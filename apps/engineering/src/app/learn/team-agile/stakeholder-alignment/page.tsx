import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("team-agile");

export default function StakeholderAlignmentLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">チーム開発・アジャイル レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">非エンジニア・関係者との合意形成</h1>
        <p className="text-gray-400">技術的な制約やトレードオフを事業価値の言葉に翻訳し、期待値をすり合わせる進め方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜエンジニアと非エンジニアの間でズレが起きるのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          プロダクト開発には、プロダクトマネージャー（PdM）・デザイナー・営業・カスタマーサポート・経営層など、
          さまざまな立場の人（ステークホルダー）が関わります。
          それぞれが見ている景色や優先したい指標が異なるため、同じ要望でも受け止め方にズレが生じます。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          たとえば事業側が「このボタンを1つ足すだけですよね？」と軽く相談した内容でも、
          裏側では権限管理・DB移行・監査ログ・既存顧客への影響など大きな設計変更が必要なことがあります。
          ここで専門用語のまま「技術的に厳しいです」と断るだけでは、相手には理由が伝わらず信頼関係が損なわれてしまいます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">技術の話を「事業価値の言葉」に翻訳する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          合意形成のコツは、技術的な制約や課題を
          <strong className="text-orange-400">「ユーザー体験」「納期」「コスト」「リスク」</strong>という
          事業側が判断できる言葉に翻訳することです。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-400 mb-2">技術用語のまま伝える例</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 「技術的負債が溜まっているので2週間リファクタリングしたいです」</li>
              <li>&#8226; 「N+1クエリが発生するのでこの検索仕様は無理です」</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-orange-500/30">
            <h3 className="font-semibold text-orange-400 mb-2">事業価値に翻訳して伝える例</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 「今の構造のままだと決済周りの修正に毎回2倍の工数と障害リスクがかかります。先に2週間整備すると来月以降の新機能開発が安定して速くなります」</li>
              <li>&#8226; 「全件リアルタイム検索にすると表示が5秒以上かかり離脱が増えます。条件を2つに絞れば0.5秒以内で出せますがいかがでしょうか」</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">「できない」ではなく「選択肢とトレードオフ」を提示する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ソフトウェア開発では多くの場合、<strong className="text-orange-400">スコープ（機能範囲）・品質・納期</strong>の間で
          トレードオフが発生します。良いエンジニアは単に「無理です」と壁を作るのではなく、
          意思決定者が選びやすいように複数の選択肢とそれぞれのメリット・デメリットを並べ、
          さらに<strong className="text-orange-400">自分なりの推奨案</strong>を添えて提案します。
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold mb-1">案A：最小スコープで予定通りリリース（推奨）</p>
            <p className="text-sm text-gray-400">必須機能に絞って来週リリースし、CSV出力は翌スプリントで追加。早期に顧客価値を届けつつ品質も維持できる。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold mb-1">案B：全機能を含めてリリース日を1週間後ろ倒し</p>
            <p className="text-sm text-gray-400">営業資料と合わせた一括公開が可能だが、キャンペーン開始日との調整が必要。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold mb-1">案C：他タスクを一時停止して今スプリントに集中</p>
            <p className="text-sm text-gray-400">予定日かつ全機能で出せるが、予定していた問い合わせ改善タスクが1週間遅れる。</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">期待値調整と「Bad News First」</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          関係者との信頼関係で最も大切なのが<strong className="text-orange-400">期待値コントロール</strong>です。
          進捗の遅れ、想定外の技術リスク、仕様の抜け漏れなど「悪いニュース」ほど、
          分かった瞬間に共有する<strong className="text-orange-400">Bad News First（悪い知らせほど先に）</strong>を徹底します。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          リリース前日に「実は間に合いません」と伝えるのと、1週間前に「このままだと2日遅れる見込みです。A案なら期日通り出せます」と伝えるのとでは、
          関係者が取れる選択肢の数がまったく違います。また、合意した内容は必ず
          「決まったこと・やらないこと・前提条件」をドキュメントやチケットに残し、後日の認識違いを防ぎます。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">「やらないこと」も明文化する</p>
          <p className="text-sm text-gray-300">
            合意の場では「今回やること」だけでなく「今回やらないこと（対象外・次フェーズ回し）」もセットで確認しておくと、
            リリース後の「あれも入っていると思っていた」というすれ違いを防げます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 技術的な課題は<strong className="text-orange-400">ユーザー体験・納期・コスト・リスク</strong>の言葉に翻訳して伝える</li>
          <li>&#8226; 「無理です」と断るのではなく、複数の選択肢・トレードオフ・推奨案を提示する</li>
          <li>&#8226; 遅延やリスクなどの悪い知らせほど早く共有する（Bad News First）</li>
          <li>&#8226; 合意内容は「やること」だけでなく「今回やらないこと」もテキストで残す</li>
          <li>&#8226; 対立ではなく「同じプロダクトを成功させるパートナー」として目的（Why）からすり合わせる</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "リファクタリングの必要性をプロダクトマネージャーに説明する際、最も伝わりやすい表現はどれか？",
            options: [
              "「コードが汚くて読むのがつらいので2週間ください」",
              "「現在の構造だと新機能追加のたびに修正箇所が広がりバグが増えやすいため、先に整備することで今後の開発速度と品質を安定させられます」",
              "「技術的な話なので詳しくは説明できませんが、とにかく必要です」",
              "「他の会社もやっているのでうちもやるべきです」",
            ],
            answer: 1,
            explanation: "今後の開発速度・品質・障害リスクといった事業価値への影響に翻訳することで、優先順位の判断がしやすくなります。",
          },
          {
            question: "希望納期に対してすべての要件を盛り込むのが難しいと分かったとき、エンジニアとして取るべき最善の行動はどれか？",
            options: [
              "無理をして残業し、テストを省いて期日に間に合わせる",
              "納期直前まで様子を見て、間に合わなかったら謝罪する",
              "分かった時点で早めに共有し、スコープ分割や納期調整など複数の選択肢と推奨案を提示して合意を取る",
              "「仕様が大きすぎるので無理です」とだけ伝えて差し戻す",
            ],
            answer: 2,
            explanation: "Bad News Firstで早期に共有し、選択肢とトレードオフを提示することで、事業として最もダメージの少ない意思決定が可能になります。",
          },
          {
            question: "関係者との合意形成の場で「今回やらないこと」まで明文化する理由は何か？",
            options: [
              "エンジニアの責任をすべて放棄するため",
              "暗黙の期待による「入っていると思っていた」というリリース後の認識齟齬を防ぐため",
              "ドキュメントの文字数を増やすため",
              "今後の機能追加を一切受け付けないため",
            ],
            answer: 1,
            explanation: "スコープの境界線を「やること／やらないこと」の両面から合意しておくことで、期待値のズレを未然に防げます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="team-agile" lessonId="stakeholder-alignment" color="orange" />
      <LessonNav lessons={lessons} currentId="stakeholder-alignment" basePath="/learn/team-agile" color="orange" />
    </div>
  );
}
