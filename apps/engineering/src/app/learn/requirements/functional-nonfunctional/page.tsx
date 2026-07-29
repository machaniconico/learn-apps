import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("requirements");

export default function FunctionalNonfunctionalLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2 py-1 rounded">要件定義 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">機能要件と非機能要件</h1>
        <p className="text-gray-400">システムが「何をするか」を示す機能要件と、性能・可用性などの非機能要件の違いと洗い出し方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">機能要件とは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-emerald-400">機能要件</strong>は、システムが提供すべき
          「振る舞い」や「機能」を表します。「利用者は何ができるべきか」という問いに答えるものです。
        </p>
        <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
          <h3 className="font-semibold text-emerald-400 mb-2">機能要件の例</h3>
          <ul className="text-gray-300 text-sm space-y-1">
            <li>&#8226; ユーザーはメールアドレスとパスワードでログインできる</li>
            <li>&#8226; ユーザーは商品をカートに追加できる</li>
            <li>&#8226; 管理者は注文一覧をCSVでエクスポートできる</li>
            <li>&#8226; システムは注文完了時に確認メールを送信する</li>
          </ul>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">非機能要件とは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-emerald-400">非機能要件</strong>は、機能そのものではなく
          「その機能がどのような品質で提供されるべきか」を表します。
          見落とされがちですが、ユーザー体験やシステムの信頼性に直結する重要な要件です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">性能（パフォーマンス）</h3>
            <p className="text-sm text-gray-400">応答時間、スループット、同時接続数など</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">可用性</h3>
            <p className="text-sm text-gray-400">稼働率、障害時の復旧時間目標など</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">セキュリティ</h3>
            <p className="text-sm text-gray-400">認証・認可、暗号化、脆弱性対策など</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">保守性・拡張性</h3>
            <p className="text-sm text-gray-400">将来の機能追加のしやすさ、テストのしやすさなど</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">監査性</h3>
            <p className="text-sm text-gray-400">操作ログの保存、変更履歴の追跡可能性など</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">アクセシビリティ・国際化</h3>
            <p className="text-sm text-gray-400">支援技術への対応、多言語・多通貨対応など</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">非機能要件の書き方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          非機能要件は抽象的な言葉になりがちですが、
          <strong className="text-emerald-400">測定・検証できる数値</strong>で書くことで、
          実装後に「達成できたかどうか」を客観的に判断できるようになります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">避けたい書き方</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#10060; 「できるだけ速く応答する」</li>
              <li>&#10060; 「高い可用性を確保する」</li>
              <li>&#10060; 「多くのユーザーに耐えられる設計にする」</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">望ましい書き方</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#9989; 「95パーセンタイルの応答時間を200ms以内にする」</li>
              <li>&#9989; 「月間稼働率99.9%以上を維持する」</li>
              <li>&#9989; 「同時接続1,000ユーザーまで性能劣化なく動作する」</li>
            </ul>
          </div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            数値目標は、事業要求（例: 想定ユーザー数、ピーク時のアクセス集中）から逆算して設定します。
            根拠のない数値目標は、過剰な設計や無駄なコストにつながることもあるため注意が必要です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">1つの要望に潜む2つの側面</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「多言語対応してほしい」のような1つの要望の中にも、機能要件と非機能要件の両方の側面が
          隠れていることがあります。要望を分解して整理する習慣をつけましょう。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`要望: 「サイトを多言語対応してほしい」

機能要件としての側面:
- ユーザーは言語切り替えUIから表示言語を選択できる
- 商品名・説明文は選択した言語で表示される

非機能要件としての側面:
- 言語切り替えによる応答速度の劣化は許容範囲内に収める
- 翻訳データの追加が既存の言語表示に影響を与えない（保守性）
- 右から左に書く言語（アラビア語等）のレイアウト崩れがない（アクセシビリティ）`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
        <h2 className="text-xl font-bold text-emerald-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 機能要件は「何をするか」、非機能要件は「どう動作すべきか」を表す</li>
          <li>&#8226; 非機能要件は性能・可用性・セキュリティ・保守性・監査性・アクセシビリティなど多岐にわたる</li>
          <li>&#8226; 非機能要件は<strong className="text-emerald-400">測定可能な数値</strong>で書くことで検証可能になる</li>
          <li>&#8226; 数値目標には事業要求に基づいた根拠が必要</li>
          <li>&#8226; 1つの要望に機能・非機能の両方の側面が含まれることがあるため分解して整理する</li>
        </ul>
      </section>

      <Quiz
        color="emerald"
        questions={[
          {
            question: "次のうち機能要件に分類されるものはどれか？",
            options: [
              "月間稼働率99.9%以上を維持する",
              "ユーザーは商品をカートに追加できる",
              "95パーセンタイルの応答時間を200ms以内にする",
              "同時接続1,000ユーザーまで性能劣化なく動作する",
            ],
            answer: 1,
            explanation: "「カートに追加できる」はシステムが提供する振る舞いそのものなので機能要件です。他の3つは性能・可用性に関する非機能要件です。",
          },
          {
            question: "非機能要件の書き方として最も適切なものはどれか？",
            options: [
              "「できるだけ速く応答する」と書き、詳細は実装時に決める",
              "「95パーセンタイルの応答時間を200ms以内にする」のように測定可能な数値で書く",
              "非機能要件は口頭でのみ伝え、ドキュメントには残さない",
              "非機能要件はテストしなくてよい項目として扱う",
            ],
            answer: 1,
            explanation: "非機能要件は曖昧な表現を避け、達成できたかどうかを客観的に検証できる数値目標として書くべきです。",
          },
          {
            question: "「サイトを多言語対応してほしい」という要望を整理する際の考え方として適切なものはどれか？",
            options: [
              "多言語対応は機能要件にしかならないので、非機能要件の観点は不要",
              "言語切り替えUIの提供という機能要件の側面と、応答速度や保守性への影響という非機能要件の側面の両方を洗い出す",
              "曖昧な要望なので、要件定義の対象外として扱う",
              "多言語対応は非機能要件にしかならないので、機能要件の観点は不要",
            ],
            answer: 1,
            explanation: "1つの要望には機能要件・非機能要件の両方の側面が含まれることが多く、分解して整理することで抜け漏れを防げます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="requirements" lessonId="functional-nonfunctional" color="emerald" />
      <LessonNav lessons={lessons} currentId="functional-nonfunctional" basePath="/learn/requirements" color="emerald" />
    </div>
  );
}
