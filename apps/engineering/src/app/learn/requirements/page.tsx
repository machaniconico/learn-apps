import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("requirements");

const quizQuestions: QuizQuestion[] = [
  {
    question: "要件定義の役割として最も適切な説明はどれか？",
    options: [
      "テストケースを網羅的に書き出すこと",
      "完成したコードに後から説明書を付けること",
      "ビジネス上の要求を、開発チームが実装できるシステム要件に落とし込むこと",
      "本番環境の監視ダッシュボードを作ること",
    ],
    answer: 2,
    explanation: "要件定義は、ステークホルダーが抱えるビジネス上の要求を整理し、開発チームが設計・実装できる粒度のシステム要件に変換する工程です。",
  },
  {
    question: "機能要件と非機能要件の違いを説明したものとして正しいのはどれか？",
    options: [
      "機能要件と非機能要件は同じ意味で使い分ける必要はない",
      "機能要件はテスト不要で、非機能要件だけテストすればよい",
      "非機能要件はUIデザインのことだけを指す",
      "機能要件は「何をするか」、非機能要件は性能・可用性など「どう動作すべきか」を表す",
    ],
    answer: 3,
    explanation: "機能要件はシステムが提供する振る舞い（何をするか）、非機能要件は性能・可用性・セキュリティなど品質特性（どう動作すべきか）を表します。",
  },
  {
    question: "非機能要件の書き方として適切なものはどれか？",
    options: [
      "非機能要件はレビュー対象にしない",
      "「できるだけ速く」のように将来の柔軟性を残す",
      "「95パーセンタイルで200ms以内に応答する」のように測定可能な数値で書く",
      "非機能要件は測定できないので言葉で雰囲気を伝えればよい",
    ],
    answer: 2,
    explanation: "非機能要件は「速い」「使いやすい」といった曖昧な表現を避け、測定・検証できる具体的な数値目標として記述することが重要です。",
  },
  {
    question: "ユーザーストーリーの良し悪しを判断するINVEST原則に含まれないものはどれか？",
    options: [
      "Testable（テスト可能である）",
      "Independent（独立している）",
      "Negotiable（交渉可能である）",
      "Timeless（期限がない）",
    ],
    answer: 3,
    explanation: "INVESTはIndependent・Negotiable・Valuable・Estimable・Small・Testableの頭文字です。「Timeless」は含まれません。",
  },
  {
    question: "受け入れ基準をGiven-When-Then形式で書く目的は何か？",
    options: [
      "コードのインデントを揃えるため",
      "見積もり工数を自動計算するため",
      "デザインカンプの色を指定するため",
      "「完了」とみなす条件を前提・操作・結果の形で明確にし、認識齟齬を防ぐため",
    ],
    answer: 3,
    explanation: "Given-When-Thenは前提条件・操作・期待結果を構造化して書く記法で、関係者間で「完了」の定義を明確に合意するために使われます。",
  },
  {
    question: "プランニングポーカーでストーリーポイントを使う主な理由は何か？",
    options: [
      "給与査定の参考にするため",
      "他のタスクとの相対的な大きさ・複雑さを見積もり、チームの認識をすり合わせるため",
      "工数を人日で正確に予測するため",
      "個人の作業速度を評価するため",
    ],
    answer: 1,
    explanation: "ストーリーポイントは絶対的な時間ではなく相対的な大きさを表す指標で、チーム全員で見積もりを出し合うことで認識のズレを可視化します。",
  },
  {
    question: "MVP（Minimum Viable Product）の考え方として正しいのはどれか？",
    options: [
      "検証したい仮説に対して、必要最小限の機能で価値を届け学びを得ること",
      "見た目が最も安っぽい製品を作ること",
      "テストを書かずにリリースすること",
      "将来使うかもしれない機能を先回りしてすべて実装すること",
    ],
    answer: 0,
    explanation: "MVPは「安く作る」ことが目的ではなく、最小限の実装で仮説を検証し、学びを得ながら次の意思決定につなげることが目的です。",
  },
  {
    question: "仕様書を書く際に避けるべき表現はどれか？",
    options: [
      "「入力値が空の場合はエラーメッセージを表示する」",
      "「レスポンスタイムは1秒以内とする」",
      "「状況に応じて適切に処理する」",
      "「在庫が0の場合は購入ボタンを非活性にする」",
    ],
    answer: 2,
    explanation: "「適切に」「など」といった曖昧な表現は、読み手によって解釈が分かれ認識齟齬の原因になります。仕様書では具体的な条件と振る舞いを明記します。",
  },
];

export default function RequirementsCategoryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-emerald-400 mb-2">要件定義</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="beginner" />
          <span className="text-gray-500 text-sm">6レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          ビジネス要求をシステム要件に変換する入り口を学びます。何のために作るのかを明確にし、
          機能要件・非機能要件の洗い出し、ユーザーストーリーと受け入れ基準、見積もり、スコープ管理、
          仕様書の書き方まで、プロジェクトの土台を固める考え方を身につけましょう。
        </p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId="requirements" totalLessons={6} color="emerald" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/requirements" color="emerald" />
      </section>

      <section className="mb-12 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このカテゴリで学ぶこと</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          要件定義は、プロジェクトの成否を左右する最初の関門です。ここで認識齟齬が生まれると、
          設計・実装・テストのすべての工程に手戻りが波及します。このカテゴリでは、
          <strong className="text-emerald-400">アジャイル開発を前提</strong>とした継続的な要件の磨き込みを軸に、
          現場で使われる具体的な技法を順番に学んでいきます。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128203;</div>
            <h3 className="font-semibold text-white mb-1">要求を要件に変換する</h3>
            <p className="text-sm text-gray-400">ビジネス要求・機能要件・非機能要件の関係を整理する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#127919;</div>
            <h3 className="font-semibold text-white mb-1">スコープを見極める</h3>
            <p className="text-sm text-gray-400">見積もり・優先順位付け・MVPで期限内に価値を届ける</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9997;&#65039;</div>
            <h3 className="font-semibold text-white mb-1">合意を仕様として残す</h3>
            <p className="text-sm text-gray-400">曖昧さのない仕様書で関係者の認識をそろえる</p>
          </div>
        </div>
      </section>

      <Quiz questions={quizQuestions} color="emerald" />
    </div>
  );
}
