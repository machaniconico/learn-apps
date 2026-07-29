import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("requirements");

export default function SpecWritingLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2 py-1 rounded">要件定義 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">仕様書の書き方</h1>
        <p className="text-gray-400">読み手に伝わる仕様書の構成と、曖昧さを排除して認識齟齬を防ぐ書き方のコツを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">良い仕様書の条件</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          仕様書は、書いた本人だけでなく、初めてその機能に触れるメンバーや、
          数ヶ月後の自分自身が読んでも同じ理解にたどり着けることを目指して書きます。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-1">明確であること</h3>
            <p className="text-sm text-gray-400">読み手によって解釈が分かれる余地がない</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-1">一貫性があること</h3>
            <p className="text-sm text-gray-400">用語や表記が文書全体で統一されている</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-1">検証可能であること</h3>
            <p className="text-sm text-gray-400">実装がその仕様を満たしたかどうかテストで確認できる</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">仕様書の基本構成</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          機能ごとに構成が多少変わっても、次のような要素をそろえておくと
          読み手が必要な情報にたどり着きやすくなります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 機能名: 注文履歴の確認

## 背景・目的
- 顧客からの「過去の注文を見返したい」という要望に対応する
- 関連する要求: サポート問い合わせ件数の削減（再購入時の商品検索）

## 対象範囲（スコープ）
- ログイン済みユーザーの注文履歴一覧表示
- 注文詳細（商品名・数量・金額・配送状況）の表示

## 対象外（このリリースでは扱わないこと）
- 注文のキャンセル・返品申請機能
- 注文履歴のCSVエクスポート

## 詳細仕様
- 表示順序: 注文日時の新しい順
- 1ページあたりの表示件数: 20件、ページネーションあり
- 未ログインユーザーがアクセスした場合: ログインページへリダイレクト

## 非機能要件
- 一覧表示の応答時間: 95パーセンタイルで500ms以内

## 未確定事項・検討中の論点
- 退会済みユーザーの注文履歴表示可否は別途デザインチームと調整中`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            「対象外」のセクションを明記することは、スコープ管理の合意内容を仕様書に反映する
            重要な役割を持ちます。書かないままだと「対応してもらえる」と誤解されがちです。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">曖昧な表現を避ける</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          仕様書に潜みやすい曖昧な表現は、読み手ごとに異なる解釈を生みます。
          具体的な条件や振る舞いに言い換える習慣をつけましょう。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">避けたい表現</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#10060; 「エラーの場合は適切に処理する」</li>
              <li>&#10060; 「大量のデータなど、必要に応じて対応する」</li>
              <li>&#10060; 「基本的にはこの動作にする」</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">言い換えた表現</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#9989; 「在庫が0件の場合はエラーメッセージ『在庫切れです』を表示する」</li>
              <li>&#9989; 「1回のリクエストで10,000件を超えるデータは分割してレスポンスを返す」</li>
              <li>&#9989; 「入力値が空欄の場合は送信ボタンを非活性にする。それ以外の場合は活性にする」</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">仕様のレビューと合意形成</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          仕様書は書いて終わりではなく、関係者にレビューしてもらい、合意を得ることで
          初めて「共通認識」として機能します。
        </p>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">対象読者を意識してレビュー依頼する</p>
              <p className="text-gray-400">PO・エンジニア・QAなど、異なる視点からのフィードバックを集める</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">未確定事項を隠さず明記する</p>
              <p className="text-gray-400">決まっていないことを「決まっているふり」で書かない</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">変更履歴を残す</p>
              <p className="text-gray-400">後から「いつ・なぜ」変わったのかを追跡できるようにする</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
        <h2 className="text-xl font-bold text-emerald-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 良い仕様書は明確・一貫性・検証可能という3条件を満たす</li>
          <li>&#8226; 背景・目的、対象範囲、<strong className="text-emerald-400">対象外</strong>、詳細仕様、非機能要件を構成要素として揃える</li>
          <li>&#8226; 「適切に」「など」といった曖昧な表現を、具体的な条件と振る舞いに言い換える</li>
          <li>&#8226; 未確定事項は隠さず明記し、決まっているふりをしない</li>
          <li>&#8226; 仕様書はレビューを経て関係者の合意を得ることで共通認識として機能する</li>
        </ul>
      </section>

      <Quiz
        color="emerald"
        questions={[
          {
            question: "仕様書に「対象外（このリリースでは扱わないこと）」を書く目的として最も適切なものはどれか？",
            options: [
              "エンジニアの作業を減らすための言い訳を用意するため",
              "文書のページ数を増やすため",
              "テストの対象を減らすため",
              "スコープ管理で合意した「やらないこと」を明文化し、認識齟齬を防ぐため",
            ],
            answer: 3,
            explanation: "「対象外」を明記することで、対応してもらえると誤解されることを防ぎ、スコープの合意内容を仕様書に反映できます。",
          },
          {
            question: "次のうち仕様書として最も適切な表現はどれか？",
            options: [
              "「基本的にはこの動作にする」",
              "「エラーの場合は適切に処理する」",
              "「在庫が0件の場合はエラーメッセージ『在庫切れです』を表示する」",
              "「大量のデータなど、必要に応じて対応する」",
            ],
            answer: 2,
            explanation: "具体的な条件（在庫が0件）と具体的な振る舞い（表示するメッセージ）が明記されており、解釈のブレが生まれません。",
          },
          {
            question: "仕様書に未確定事項がある場合の望ましい対応はどれか？",
            options: [
              "未確定事項はレビュー対象から外す",
              "未確定であることを明記し、検討中の論点として残す",
              "決まっているふりをして仮の仕様を断定的に書く",
              "未確定な部分は仕様書ごと削除する",
            ],
            answer: 1,
            explanation: "決まっていないことを断定的に書いてしまうと、後で実態と食い違い混乱を招きます。未確定事項は明記して共有するのが望ましい対応です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="requirements" lessonId="spec-writing" color="emerald" />
      <LessonNav lessons={lessons} currentId="spec-writing" basePath="/learn/requirements" color="emerald" />
    </div>
  );
}
