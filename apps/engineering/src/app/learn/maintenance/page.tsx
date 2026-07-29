import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function MaintenanceLearnPage() {
  const lessons = getAllLessons("maintenance");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-yellow-400 mb-2">保守</h1>
        <DifficultyBadge difficulty="intermediate" />
        <p className="text-gray-400 mt-2">
          リリースして終わりではないシステムを長く健全に保つための、技術的負債・依存管理・レガシーコード改善を学びましょう
        </p>
      </div>

      <ProgressBar categoryId="maintenance" totalLessons={lessons.length} color="yellow" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全{lessons.length}レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/maintenance" color="yellow" />
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜ保守を学ぶのか？</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ソフトウェアの多くの時間は、新規開発ではなく<strong className="text-yellow-400">保守</strong>に費やされます。
          技術的負債と付き合い、依存関係を安全に更新し、レガシーコードを少しずつ改善し、
          後方互換性を壊さずにシステムを進化させ続ける能力は、長く使われるシステムほど重要になります。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          このコースでは、技術的負債の優先順位付けから、依存関係の更新、レガシーコードの改善手法、
          データベースマイグレーション、後方互換性の維持、そして属人化を防ぐナレッジ共有までを学びます。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9878;&#65039;</div>
            <h3 className="font-semibold text-white mb-1">負債は戦略的に返す</h3>
            <p className="text-sm text-gray-400">すべてを一度に返すのではなく、利子の高いものから優先順位をつける</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128737;&#65039;</div>
            <h3 className="font-semibold text-white mb-1">安全網を先に作る</h3>
            <p className="text-sm text-gray-400">テストや段階的な移行で、変更のリスクを抑えながら改善を進める</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#129309;</div>
            <h3 className="font-semibold text-white mb-1">属人化を防ぐ</h3>
            <p className="text-sm text-gray-400">特定の人だけが知っている状態をなくし、チーム全体で知識を共有する</p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4">カテゴリ総合クイズ</h2>
        <Quiz
          color="yellow"
          questions={[
            {
              question: "技術的負債への向き合い方として最も現実的なものはどれか？",
              options: [
                "すべての負債を一度に解消するまで新機能開発を止める",
                "ビジネスへの影響度や発生頻度をもとに、利子の高い負債から優先順位をつけて計画的に返済する",
                "負債の可視化はコストがかかるので行わない",
                "負債は放置しても自然に減っていくので何もしなくてよい",
              ],
              answer: 1,
              explanation: "技術的負債はゼロにすることを目指すのではなく、影響度や頻度から優先順位をつけ、開発と並行しながら戦略的に返済していくのが現実的です。",
            },
            {
              question: "セマンティックバージョニングにおいて、後方互換性のない変更が含まれるのはどのバージョン更新か？",
              options: ["パッチバージョン(x.y.Z)", "マイナーバージョン(x.Y.z)", "メジャーバージョン(X.y.z)", "どのバージョンでも起こりうる"],
              answer: 2,
              explanation: "セマンティックバージョニングでは、後方互換性のない変更はメジャーバージョンの更新で行うのが慣習です。パッチはバグ修正、マイナーは後方互換性のある機能追加を表します。",
            },
            {
              question: "レガシーコードの定義として、Michael Feathersが提示した有名な考え方はどれか？",
              options: [
                "5年以上前に書かれたコード",
                "特定の言語で書かれたコード",
                "コメントが少ないコード",
                "テストが書かれていないコード",
              ],
              answer: 3,
              explanation: "Michael Feathersは著書の中で「レガシーコードとはテストのないコードである」と定義しました。変更の安全性を保証する仕組みがないことが本質的な問題とされています。",
            },
            {
              question: "レガシーコードに手を入れる前に、まず行うべきことはどれか？",
              options: [
                "現状の振る舞いを保証する特性テスト(characterization test)を追加し、安全網を作る",
                "内部構造をいきなり全面的に書き直す",
                "コメントだけを整理してコードは変更しない",
                "テストは省略し、動作確認は目視だけで済ませる",
              ],
              answer: 0,
              explanation: "既存の振る舞いを保証するテストを先に追加することで、安全にリファクタリングや改善を進められるようになります。",
            },
            {
              question: "データベースマイグレーションでダウンタイムを避けるための代表的な手法はどれか？",
              options: [
                "スキーマ変更は一切行わず、アプリケーション側だけで吸収する",
                "新旧のスキーマが一定期間共存できるよう、追加→移行→削除の順で段階的に変更するexpand-contractパターンを使う",
                "マイグレーションにはロールバック手段を用意しない",
                "常に本番環境を停止してからスキーマを変更する",
              ],
              answer: 1,
              explanation: "expand-contractパターンでは、まず新しいカラムやテーブルを追加し(expand)、アプリケーションを段階的に移行してから、不要になった旧構造を削除する(contract)ことで、ダウンタイムを避けられます。",
            },
            {
              question: "APIの後方互換性を保つ変更として一般的に安全とされるものはどれか？",
              options: [
                "既存エンドポイントのパスを予告なく変更する",
                "既存の必須フィールドを削除する",
                "既存フィールドの型を変更する",
                "レスポンスに新しい任意のフィールドを追加する",
              ],
              answer: 3,
              explanation: "既存クライアントが認識しない新しい任意フィールドの追加は、多くの場合既存の動作に影響を与えないため後方互換性を保ちやすい変更です。フィールドの削除や型変更、パス変更は破壊的変更になりやすいです。",
            },
            {
              question: "属人化(特定の人しか把握していない状態)のリスクを表す考え方として知られる用語はどれか？",
              options: ["バス係数(Bus Factor)", "スパン", "エラーバジェット", "カバレッジ率"],
              answer: 0,
              explanation: "バス係数は「その人が急にいなくなったらプロジェクトが立ち行かなくなる人数」を表す考え方で、属人化のリスクを測る指標としてよく使われます。",
            },
            {
              question: "依存関係のバージョンアップを自動化するツール(DependabotやRenovateなど)が主に担う役割はどれか？",
              options: [
                "本番環境への自動デプロイを人手を介さず行う",
                "アプリケーションのビジネスロジックを自動生成する",
                "新しいバージョンの検出とプルリクエストの作成を自動化し、CIでの検証と組み合わせて安全な更新を支援する",
                "ソースコードのライセンスを自動的に書き換える",
              ],
              answer: 2,
              explanation: "これらのツールは新バージョンを検出してプルリクエストを自動作成する役割を担い、実際の安全性確認はCIでのテストやレビューと組み合わせて行います。",
            },
          ]}
        />
      </section>
    </div>
  );
}
