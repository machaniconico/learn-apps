import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function SloSliLesson() {
  const lessons = getAllLessons("operations");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-400 mb-4">運用・監視 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">SLO・SLI・エラーバジェット</h1>
        <p className="text-gray-400">
          サービスレベルを数値で管理するSLI・SLOと、リリースの許容リスクを表すエラーバジェットの考え方を学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">SLA・SLO・SLIの違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          この3つの略語は混同されがちですが、それぞれ役割が異なります。
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">SLI (Service Level Indicator, 実測指標)</h3>
            <p className="text-sm text-gray-400">実際に計測される数値そのもの。例: 成功したリクエストの割合、p99レイテンシ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">SLO (Service Level Objective, 内部目標)</h3>
            <p className="text-sm text-gray-400">SLIに対してチームが定める内部の目標値。例: 「成功率を30日間で99.9%以上に保つ」</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-1">SLA (Service Level Agreement, 対外的な契約)</h3>
            <p className="text-sm text-gray-400">顧客との契約であり、違反すると返金などのペナルティを伴うことが多い。通常SLOより緩い基準を設定する</p>
          </div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30">
          <p className="text-sm text-red-400 font-semibold mb-1">混同しないための整理</p>
          <p className="text-sm text-gray-300">
            SLIは「測るもの」、SLOは「チームの目標」、SLAは「顧客との約束」です。
            SLAはSLOより緩めに設定し、SLO違反がSLA違反に直結しないよう余裕を持たせるのが一般的です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">良いSLIの選び方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          SLIは「ユーザー体験を代表する指標」であることが重要です。代表的な定義方法は
          <strong className="text-red-400">有効なイベントのうち、良いイベントが占める割合</strong>として表す方法です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`SLI = 良いイベント数 / 有効なイベント数

例: 可用性のSLI
  良いイベント = ステータスコードが5xx以外のレスポンス
  有効なイベント = クライアントのネットワーク切断など計測対象外を除いた全リクエスト

例: レイテンシのSLI
  良いイベント = 300ms以内に応答できたリクエスト
  有効なイベント = タイムアウト設定内で処理された全リクエスト`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">エラーバジェットという考え方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          SLOを99.9%と定めた場合、残りの0.1%は<strong className="text-red-400">エラーバジェット</strong>
          (許容できる失敗の予算)として扱えます。100%を目指さず、あえて許容範囲を明示することで、
          「信頼性を上げすぎて開発速度を犠牲にする」ことと「機能追加を優先して信頼性を犠牲にする」ことの
          バランスを、数値に基づいて意思決定できるようになります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`エラーバジェット = 100% - SLO

例: SLO = 99.9%(30日間) の場合
  エラーバジェット = 0.1%
  30日 = 43,200分 なので、許容ダウンタイムは約43.2分`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30">
          <p className="text-sm text-red-400 font-semibold mb-1">意思決定への活用</p>
          <p className="text-sm text-gray-300">
            バジェットが十分残っていれば、多少リスクのある新機能のリリースやインフラの変更を積極的に進めます。
            バジェットの消費が速い、あるいは枯渇が近い場合は、新機能のリリースを一時的に抑制し、
            信頼性向上のための作業を優先するといった判断ができます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">バジェット枯渇時の運用(バーンレート)</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          エラーバジェットが「どれくらいの速さで消費されているか」を
          <strong className="text-red-400">バーンレート(消費速度)</strong>と呼びます。
          通常より速いペースで消費されている場合は、月末を待たずに早期にアラートを出すことで、
          バジェットを使い切ってしまう前に対応できます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`# バーンレートアラートの考え方(概念)
alert: ErrorBudgetBurnRateHigh
  condition: 直近1時間のエラー率が、30日バジェットを
             6時間以内に使い切るペースで消費されている
  action: オンコール担当に即時通知し、リリースを一時凍結`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-red-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>SLIは実測値、SLOは内部目標、SLAは対外的な契約と役割を区別する</li>
          <li>SLIはユーザー体験を代表する「良いイベント÷有効なイベント」で定義するのが基本</li>
          <li>エラーバジェットは「100% - SLO」で、リリース可否などの意思決定に使う予算</li>
          <li>バーンレートを監視し、消費が速い時は早期にリリースを抑制する判断につなげる</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "SLI・SLO・SLAの関係として正しい説明はどれか？",
            options: [
              "SLIは対外的な契約、SLOは実測値、SLAは内部目標である",
              "SLIは実測される指標、SLOはその指標への内部目標、SLAは違反時にペナルティを伴う対外的な契約である",
              "3つはすべて同じ意味で使ってよい",
              "SLAが最も厳しく、SLOはSLAより緩く設定するのが一般的である",
            ],
            answer: 1,
            explanation: "SLIは実測値、SLOは内部目標、SLAは対外的な契約です。通常SLAはSLOより緩めに設定し、余裕を持たせます。",
          },
          {
            question: "エラーバジェットの説明として正しいものはどれか？",
            options: [
              "エラーバジェットは0%固定であり、いかなる失敗も許されない",
              "「100% - SLO」で表される許容可能な失敗量であり、リリース可否などの意思決定に活用できる",
              "エラーバジェットは一度計算したら二度と変動しない固定値である",
              "エラーバジェットはSLAの計算にのみ使われ、日々の運用判断には使わない",
            ],
            answer: 1,
            explanation: "エラーバジェットはSLOの余裕分であり、消費状況を見ながらリリースの速度やリスクの取り方を判断する材料として使われます。",
          },
          {
            question: "バーンレート(消費速度)を監視する目的として最も適切なものはどれか？",
            options: [
              "月末になってからバジェットの残量を確認するため",
              "通常より速いペースでバジェットが消費されている異常を早期に検知し、枯渇前に対応するため",
              "SLAの契約書を自動生成するため",
              "ログの保存容量を計算するため",
            ],
            answer: 1,
            explanation: "バーンレートを監視することで、月次の集計を待たずに異常な消費ペースを早期に検知し、リリース凍結などの対応を取れるようになります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="operations" lessonId="slo-sli" color="red" />
      <LessonNav lessons={lessons} currentId="slo-sli" basePath="/learn/operations" color="red" />
    </div>
  );
}
