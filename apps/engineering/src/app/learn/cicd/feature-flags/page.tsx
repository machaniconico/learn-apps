import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function FeatureFlagsLesson() {
  const lessons = getAllLessons("cicd");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-teal-500/20 text-teal-400 text-xs font-semibold px-2 py-1 rounded">CI/CD レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">フィーチャーフラグ</h1>
        <p className="text-gray-400">コードのデプロイと機能の公開を切り離すフィーチャーフラグの仕組みと活用パターンを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">デプロイと公開を分離する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「コードを本番環境に配置すること(デプロイ)」と「ユーザーがその機能を使えるようになること(公開/リリース)」は、
          本来別の概念です。<strong className="text-teal-400">フィーチャーフラグ</strong>は、
          この2つを切り離し、コードはデプロイ済みでも、フラグをオンにするまで機能を隠しておける仕組みです。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">基本的な使い方</h2>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// ① feature-flags.ts: フラグの状態を取得する
function isFeatureEnabled(flagName: string, userId: string): boolean {
  const flags = getFlagsFromConfig(); // 設定サービスやDBから取得
  return flags[flagName]?.enabledForUser(userId) ?? false;
}

// ② checkout.ts: 新しい決済フローをフラグで制御する
function renderCheckoutPage(user) {
  if (isFeatureEnabled("new-checkout-flow", user.id)) {
    return renderNewCheckoutFlow(user);
  }
  return renderLegacyCheckoutFlow(user);
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          新しい決済フローのコードは既に本番にデプロイされていますが、
          フラグがオフのユーザーには旧フローが表示され続けます。
          問題があれば<strong className="text-teal-400">フラグをオフに戻すだけ</strong>で、再デプロイなしに即座に切り戻せます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">代表的な活用パターン</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">段階的ロールアウト</h3>
            <p className="text-gray-300 text-sm">カナリアリリースと組み合わせ、対象ユーザーの割合を少しずつ増やしていく。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">A/Bテスト</h3>
            <p className="text-gray-300 text-sm">ユーザーを2グループに分け、それぞれ異なる実装を見せて指標を比較する。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">キルスイッチ</h3>
            <p className="text-gray-300 text-sm">負荷が高い機能や外部APIとの連携を、障害時に即座に無効化できるようにしておく。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">未完成機能の先行マージ</h3>
            <p className="text-gray-300 text-sm">長期ブランチを避け、未完成の機能もフラグで隠しつつmainへ統合し続けられる。</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">運用上の注意点</h2>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 mb-4">
          <p className="text-sm text-yellow-400 font-semibold mb-1">フラグの負債化に注意</p>
          <p className="text-sm text-gray-300">
            フィーチャーフラグは便利な反面、条件分岐が増えるとコードの複雑度が上がります。
            機能が完全に定着し不要になったフラグは、放置せず<strong className="text-teal-400">コードから削除する</strong>ことが重要です。
          </p>
        </div>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; フラグには有効期限や担当者を紐づけ、棚卸しの仕組みを作る</li>
          <li>&#8226; フラグの組み合わせ数が増えすぎるとテストパターンが爆発するため、数を絞る</li>
          <li>&#8226; フラグの状態変更自体もログに残し、いつ誰が切り替えたか追跡できるようにする</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-teal-500/10 border border-teal-500/30">
        <h2 className="text-lg font-bold text-teal-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; フィーチャーフラグはデプロイと機能公開のタイミングを切り離す仕組み</li>
          <li>&#8226; 問題発生時はフラグをオフにするだけで再デプロイなしに切り戻せる</li>
          <li>&#8226; 段階的ロールアウト・A/Bテスト・キルスイッチなど多様な活用ができる</li>
          <li>&#8226; 不要になったフラグは削除し、複雑度の負債を残さない</li>
        </ul>
      </section>

      <Quiz
        color="teal"
        questions={[
          {
            question: "フィーチャーフラグが実現する本質的な仕組みはどれか？",
            options: [
              "CIのビルド時間を自動で短縮する仕組み",
              "本番環境のシークレットを安全に暗号化する仕組み",
              "テストの実行を完全に省略できるようにする仕組み",
              "コードのデプロイと機能の公開タイミングを切り離す仕組み",
            ],
            answer: 3,
            explanation: "フィーチャーフラグはコードをデプロイ済みの状態のまま、機能の有効化タイミングを別途制御できるようにします。",
          },
          {
            question: "フィーチャーフラグで問題のある新機能に気づいた場合の対応として適切なものはどれか？",
            options: [
              "フラグをオフに切り替えるだけで、再デプロイなしに機能を隠せる",
              "サーバーを再起動しない限り切り戻せない",
              "ソースコードを直接本番サーバー上で書き換える",
              "再度ビルドしてデプロイし直す必要がある",
            ],
            answer: 0,
            explanation: "フラグをオフにするだけで機能を隠せるため、再デプロイなしに素早く問題を切り戻せます。",
          },
          {
            question: "フィーチャーフラグを運用する上で注意すべき点はどれか？",
            options: [
              "フラグは一度作ったら永久に残し続けるべきである",
              "不要になったフラグは条件分岐の複雑度を上げる負債になるため、削除する運用が必要",
              "フラグの数は多ければ多いほど良い",
              "フラグの切り替えはログに残す必要がない",
            ],
            answer: 1,
            explanation: "使われなくなったフラグを放置すると条件分岐が増え続け、コードの複雑度が上がる負債になります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cicd" lessonId="feature-flags" color="teal" />
      <LessonNav lessons={lessons} currentId="feature-flags" basePath="/learn/cicd" color="teal" />
    </div>
  );
}
