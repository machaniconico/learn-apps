import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("requirements");

export default function UserStoriesLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2 py-1 rounded">要件定義 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">ユーザーストーリーと受け入れ基準</h1>
        <p className="text-gray-400">「誰が・何を・なぜ」で要求を表現するユーザーストーリーと、完了を判断する受け入れ基準の書き方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ユーザーストーリーの基本フォーマット</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-emerald-400">ユーザーストーリー</strong>は、要求を
          「誰が・何を・なぜ」の視点で簡潔に表現する記法です。仕様の詳細をすべて書くのではなく、
          対話のきっかけとなる短い文章として使われます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`As a <ユーザーの役割>
I want <実現したいこと>
So that <その理由・得られる価値>

例:
As a ネットショップの利用者
I want 過去の注文履歴を確認したい
So that 同じ商品を再注文する際に商品を探す手間を省きたい`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            「So that」の部分（なぜ欲しいのか）を省略しないことが重要です。理由が明確であれば、
            実装方法に迷ったときにチームが「その理由に立ち返って」最適な判断を下せます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">良いストーリーの条件（INVEST）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ユーザーストーリーの質を見極める指針として、INVESTという頭文字の原則がよく使われます。
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">I - Independent（独立している）</p>
            <p className="text-gray-400 text-xs">他のストーリーへの依存が少なく、単独で着手できる</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">N - Negotiable（交渉可能である）</p>
            <p className="text-gray-400 text-xs">実現方法は固定せず、対話を通じて詳細を詰められる</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">V - Valuable（価値がある）</p>
            <p className="text-gray-400 text-xs">利用者やビジネスにとって明確な価値がある</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">E - Estimable（見積もり可能である）</p>
            <p className="text-gray-400 text-xs">大きさや複雑さをチームが見積もれる程度に具体的</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">S - Small（小さい）</p>
            <p className="text-gray-400 text-xs">1〜数スプリント以内に完了できる大きさに分割されている</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-white font-semibold text-sm">T - Testable（テスト可能である）</p>
            <p className="text-gray-400 text-xs">完了したかどうかを検証する方法が存在する</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">受け入れ基準の書き方（Given-When-Then）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-emerald-400">受け入れ基準</strong>は、そのストーリーを
          「完了」とみなすための具体的な条件です。Given-When-Then形式で書くと、
          前提・操作・期待結果が明確になり、関係者間の認識齟齬を防げます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`ストーリー: 過去の注文履歴を確認したい

受け入れ基準1:
Given ログイン済みのユーザーが注文履歴ページを開いたとき
When 過去に1件以上の注文がある場合
Then 注文日・商品名・金額が新しい順に一覧表示される

受け入れ基準2:
Given ログイン済みのユーザーが注文履歴ページを開いたとき
When 過去の注文が0件の場合
Then 「注文履歴はありません」というメッセージが表示される

受け入れ基準3:
Given 未ログインのユーザーが注文履歴ページのURLに直接アクセスしたとき
When ページが読み込まれる
Then ログインページにリダイレクトされる`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          正常系だけでなく、データが0件の場合や未ログインの場合など、
          <strong className="text-emerald-400">境界値・異常系</strong>の受け入れ基準も書いておくことで、
          実装時の考慮漏れやテストの抜けを防ぐことができます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">大きすぎるストーリーの分割</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          1つのストーリーが大きすぎると、見積もりの精度が下がり、1スプリント内に完了しにくくなります。
          代表的な分割の切り口を紹介します。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">ワークフローの手順で分割</h3>
            <p className="text-gray-300 text-sm">「注文する」を「カートに入れる」「配送先を入力する」「決済する」に分割する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">パターン・ケースで分割</h3>
            <p className="text-gray-300 text-sm">「クレジットカード決済」と「コンビニ決済」を別ストーリーにする</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">CRUD操作で分割</h3>
            <p className="text-gray-300 text-sm">「一覧表示」「新規作成」「編集」「削除」を別ストーリーとして扱う</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">性能要件を切り出す</h3>
            <p className="text-gray-300 text-sm">まず動くものを作り、性能改善は別ストーリーとして後続で扱う</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
        <h2 className="text-xl font-bold text-emerald-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; ユーザーストーリーは「As a / I want / So that」で誰が・何を・なぜを表現する</li>
          <li>&#8226; 「So that」の理由を省略しないことで、実装判断の拠り所になる</li>
          <li>&#8226; 良いストーリーの条件はINVEST（独立・交渉可能・価値・見積もり可能・小さい・テスト可能）</li>
          <li>&#8226; 受け入れ基準はGiven-When-Thenで前提・操作・期待結果を明確にする</li>
          <li>&#8226; 正常系だけでなく境界値・異常系の受け入れ基準も書く</li>
          <li>&#8226; 大きすぎるストーリーはワークフロー・パターン・CRUD等の切り口で分割する</li>
        </ul>
      </section>

      <Quiz
        color="emerald"
        questions={[
          {
            question: "ユーザーストーリーで「So that（なぜ）」を書く目的として最も適切なものはどれか？",
            options: [
              "文章の長さを揃えるため",
              "実装方法に迷った際に立ち返る、理由・価値を明確にしておくため",
              "見積もりポイントを自動計算するため",
              "デザインの配色を決めるため",
            ],
            answer: 1,
            explanation: "「So that」で示す理由が明確であれば、実装の詳細で判断に迷ったときにチームがその目的に立ち返って最適な選択をしやすくなります。",
          },
          {
            question: "INVEST原則の「T」が表すものはどれか？",
            options: [
              "Timely（タイムリーである）",
              "Testable（テスト可能である）",
              "Trusted（信頼されている）",
              "Total（全体をカバーしている）",
            ],
            answer: 1,
            explanation: "INVESTの「T」はTestable（テスト可能である）を表し、完了を検証する方法が存在することを求めます。",
          },
          {
            question: "受け入れ基準に境界値・異常系のケースも含めるべき理由はどれか？",
            options: [
              "正常系だけでは実装者が退屈するから",
              "データが0件の場合や未ログイン時など、考慮漏れやテストの抜けを防ぐため",
              "受け入れ基準は多いほど見た目が良いから",
              "境界値のケースはINVEST原則には含まれないから省略してはいけないという規則があるから",
            ],
            answer: 1,
            explanation: "正常系のみの受け入れ基準では、データが0件の場合や未ログインの場合といった実務上よくあるケースの実装漏れ・テスト漏れが起きやすくなります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="requirements" lessonId="user-stories" color="emerald" />
      <LessonNav lessons={lessons} currentId="user-stories" basePath="/learn/requirements" color="emerald" />
    </div>
  );
}
