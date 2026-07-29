import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function OperationsLearnPage() {
  const lessons = getAllLessons("operations");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-red-400 mb-2">運用・監視</h1>
        <DifficultyBadge difficulty="advanced" />
        <p className="text-gray-400 mt-2">
          本番環境で動き続けるシステムを健全に保つための、可観測性・アラート設計・インシデント対応を学びましょう
        </p>
      </div>

      <ProgressBar categoryId="operations" totalLessons={lessons.length} color="red" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全{lessons.length}レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/operations" color="red" />
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜ運用・監視を学ぶのか？</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          どれほど丁寧に設計・実装したシステムでも、本番環境では想定外の障害が必ず発生します。
          <strong className="text-red-400">運用・監視</strong>のスキルは、障害をいち早く検知し、
          影響を最小限に抑え、そこから学んで次の障害に備えるための一連の能力です。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          このコースでは、システム内部を外から把握するオブザーバビリティの考え方から、
          ログ・アラート設計、SLO/SLIによるサービスレベル管理、インシデント対応の流れ、
          そして障害から学びを得るポストモーテムまでを段階的に学びます。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128270;</div>
            <h3 className="font-semibold text-white mb-1">未知の障害に備える</h3>
            <p className="text-sm text-gray-400">想定していなかった状況でも内部状態を問い合わせられる仕組みを作る</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128994;</div>
            <h3 className="font-semibold text-white mb-1">数値でサービスレベルを語る</h3>
            <p className="text-sm text-gray-400">SLI・SLOとエラーバジェットで「どれだけ壊れてよいか」を合意する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#129309;</div>
            <h3 className="font-semibold text-white mb-1">非難のない振り返り</h3>
            <p className="text-sm text-gray-400">個人を責めず、仕組みの改善につなげるポストモーテム文化を育てる</p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4">カテゴリ総合クイズ</h2>
        <Quiz
          color="red"
          questions={[
            {
              question: "オブザーバビリティ(可観測性)を構成する「3本柱」として正しい組み合わせはどれか？",
              options: [
                "ログ・メトリクス・トレース",
                "CPU・メモリ・ディスク",
                "テスト・レビュー・リリース",
                "要件定義・設計・実装",
              ],
              answer: 0,
              explanation: "オブザーバビリティは、ログ・メトリクス・トレースという3種類のテレメトリを組み合わせて、システム内部の状態を外部から把握できるようにする考え方です。",
            },
            {
              question: "構造化ログを使う主な利点はどれか？",
              options: [
                "本番環境でログを出力しなくてよくなる",
                "機械的に検索・集計・フィルタリングしやすくなる",
                "テストが不要になる",
                "ログの文字数を必ず減らせる",
              ],
              answer: 1,
              explanation: "JSON形式などの構造化ログは、ログ管理ツールでのフィルタリングや集計が容易になり、障害調査の効率が上がります。",
            },
            {
              question: "アラート設計における基本的な考え方として正しいものはどれか？",
              options: [
                "ユーザーに影響する症状(エラー率や遅延など)に対してアラートを張る",
                "アラートは多いほど安全なので上限を設けない",
                "アラートは深夜だけ止めればよい",
                "考えられる原因1つ1つに個別のアラートを張る",
              ],
              answer: 0,
              explanation: "アラートは「原因」ではなく「症状」に対して設定するのが基本です。原因ごとにアラートを増やすとアラート疲れを招き、本当に重要な通知が埋もれてしまいます。",
            },
            {
              question: "SLA・SLO・SLIの関係として正しい説明はどれか？",
              options: [
                "3つとも同じ意味で互換的に使ってよい",
                "SLOはユーザーとの契約であり、SLAは開発チーム内部の目標である",
                "SLAは実測値、SLOは契約、SLIは目標値である",
                "SLIは実測される指標、SLOはその指標に対する内部目標、SLAは違反時に補償を伴う対外的な契約である",
              ],
              answer: 3,
              explanation: "SLI(Indicator)は実測される指標、SLO(Objective)はその指標に対する内部目標、SLA(Agreement)は違反時にペナルティが発生しうる対外的な契約です。この3つを混同しないことが重要です。",
            },
            {
              question: "エラーバジェットの考え方として適切なものはどれか？",
              options: [
                "エラーは絶対に許されないため、バジェットという概念自体が誤り",
                "エラーバジェットはSLAの計算にのみ使い、開発判断には使わない",
                "SLOが100%を下回る分(許容できる失敗の量)を「使ってよい予算」として捉え、リリースの意思決定に使う",
                "エラーバジェットは一度使い切ったら二度と回復しない",
              ],
              answer: 2,
              explanation: "エラーバジェットは「100% - SLO」で表される許容可能な失敗の量です。バジェットが十分残っていれば新機能のリリースを進め、枯渇が近ければリリースを抑制するといった判断に使います。",
            },
            {
              question: "本番障害を検知した際、最初に優先すべき対応はどれか？",
              options: [
                "対応より先に担当者の責任を明確にする",
                "根本原因を完全に特定してから対応する",
                "ユーザーへの影響を止めるため、ロールバックやフィーチャーフラグ無効化など即応可能な手を打つ",
                "翌営業日まで対応を待つ",
              ],
              answer: 2,
              explanation: "インシデント対応では、根本原因の完全な特定より先に影響を止める即応を優先します。原因究明はその後で落ち着いて行います。",
            },
            {
              question: "ポストモーテムを「非難のない(blameless)」ものにする理由として最も適切なものはどれか？",
              options: [
                "法律で義務付けられているため",
                "非難がないと障害報告書を書かなくてよいから",
                "個人の責任を曖昧にして評価を下げないようにするため",
                "個人を責める文化では本当の原因や情報が共有されにくくなり、再発防止に必要な学びが得られなくなるため",
              ],
              answer: 3,
              explanation: "個人が責められる文化では、ミスや懸念を正直に共有しにくくなります。非難のない文化を作ることで、事実に基づいた根本原因の分析と、組織としての再発防止策の合意が可能になります。",
            },
            {
              question: "アラート疲れ(alert fatigue)を防ぐための設計上の工夫として適切なものはどれか？",
              options: [
                "重要度を分けず、すべてのアラートを最優先として扱う",
                "発火したアラートは棚卸しせず放置する",
                "考えられる原因の数だけ個別にアラートを増やす",
                "一定時間継続した異常だけを通知し、同じ根本原因から生じた重複アラートはまとめる",
              ],
              answer: 3,
              explanation: "アラート疲れは、通知に慣れた担当者が重要な異常を見逃してしまう状態です。継続時間による絞り込みや重複排除・グルーピング、重要度分け、定期的な棚卸しによって防ぎます。",
            },
          ]}
        />
      </section>
    </div>
  );
}
