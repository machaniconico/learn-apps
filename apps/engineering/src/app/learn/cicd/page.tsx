import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function CicdLearnPage() {
  const lessons = getAllLessons("cicd");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-teal-400 mb-2">CI/CD</h1>
        <DifficultyBadge difficulty="intermediate" />
        <p className="text-gray-400 mt-2">
          継続的インテグレーション・パイプライン設計・デプロイ戦略・フィーチャーフラグなど、
          安全かつ速くリリースし続けるための仕組みを学ぼう
        </p>
      </div>

      <ProgressBar categoryId="cicd" totalLessons={lessons.length} color="teal" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全{lessons.length}レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/cicd" color="teal" />
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜCI/CDが必要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          手作業でのビルド・テスト・デプロイは、人的ミスが起きやすく、時間もかかります。
          CI/CDは<strong className="text-teal-400">継続的インテグレーション(CI)</strong>と
          <strong className="text-teal-400">継続的デリバリー/デプロイ(CD)</strong>を通じて、
          変更を頻繁かつ安全に本番へ届けるための自動化された仕組みです。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9989;</div>
            <h3 className="font-semibold text-white mb-1">早期の問題発見</h3>
            <p className="text-sm text-gray-400">変更のたびに自動テストが走り、問題を早い段階で検出できる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128640;</div>
            <h3 className="font-semibold text-white mb-1">リリース頻度の向上</h3>
            <p className="text-sm text-gray-400">手作業のボトルネックがなくなり、小さな変更を頻繁にリリースできる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128737;</div>
            <h3 className="font-semibold text-white mb-1">リスクの分散</h3>
            <p className="text-sm text-gray-400">段階的なデプロイ戦略により、問題があっても影響範囲を限定できる</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このコースの学習の流れ</h2>
        <div className="space-y-3 text-sm">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="flex gap-3 items-start">
              <span className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center text-sm font-bold shrink-0">
                {lesson.order}
              </span>
              <div>
                <p className="text-white font-semibold">{lesson.title}</p>
                <p className="text-gray-400">{lesson.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4">総合確認クイズ</h2>
        <Quiz
          color="teal"
          questions={[
            {
              question: "継続的インテグレーション(CI)の目的として最も適切なものはどれか？",
              options: [
                "本番環境への手動デプロイ手順を複雑化すること",
                "変更を頻繁に統合し、ビルド・テストを自動化して問題を早期に検出すること",
                "手動テストの担当者を増やすこと",
                "リリースを可能な限り先延ばしにすること",
              ],
              answer: 1,
              explanation: "CIは変更を頻繁に統合し、自動化されたビルド・テストで問題を早期に検出することが目的です。",
            },
            {
              question: "CI/CDパイプラインの一般的なステージ構成として適切なものはどれか？",
              options: [
                "デプロイ → テスト → ビルド の順に実行する",
                "すべてのステージを並列で無関係に実行し、順序は考慮しない",
                "ビルド → テスト → デプロイ の順にステージを積み上げる",
                "テストは省略し、ビルドとデプロイのみで構成する",
              ],
              answer: 2,
              explanation: "一般的にビルド→テスト→デプロイの順にステージを積み上げ、前段階が失敗したら後段階に進まないようにします。",
            },
            {
              question: "カナリアリリースの説明として適切なものはどれか？",
              options: [
                "全ユーザーに同時に新バージョンを公開する手法",
                "旧バージョンと新バージョンを完全に別々のドメインで運用し続ける手法",
                "リリース作業を手動でのみ行う手法",
                "新バージョンを一部のユーザー・サーバーにだけ公開し、問題がなければ徐々に対象を広げる手法",
              ],
              answer: 3,
              explanation: "カナリアリリースは一部のユーザーに限定的に新バージョンを公開し、問題がなければ段階的に展開範囲を広げる戦略です。",
            },
            {
              question: "フィーチャーフラグが実現することとして適切なものはどれか？",
              options: [
                "CIのビルド時間を必ず短縮すること",
                "テストを完全に省略できるようにすること",
                "コードのデプロイと機能の公開タイミングを切り離すこと",
                "本番環境のシークレットを画面に表示すること",
              ],
              answer: 2,
              explanation: "フィーチャーフラグを使うと、コードは先にデプロイしておき、機能の有効化は別のタイミングで制御できます。",
            },
            {
              question: "環境ごとにシークレット(APIキー等)を管理する上で避けるべきこととして適切なものはどれか？",
              options: [
                "アクセス権限を必要な範囲に絞る",
                "開発・ステージング・本番で異なる値を使う",
                "ソースコードにAPIキーを直接ハードコーディングしてコミットする",
                "シークレット管理サービスや環境変数を使って管理する",
              ],
              answer: 2,
              explanation: "シークレットをソースコードに直接書いてコミットすると漏洩のリスクが非常に高くなるため、避けるべきです。",
            },
            {
              question: "継続的デリバリー(Continuous Delivery)が目指す状態として適切なものはどれか？",
              options: [
                "テストを一切行わずに本番へ直接コミットする状態",
                "リリース作業を年に一度だけ計画的に行う状態",
                "開発環境と本番環境を完全に同じサーバーで運用する状態",
                "常にリリース可能な状態のビルドを保ち、いつでもボタン一つで本番へ出せる状態",
              ],
              answer: 3,
              explanation: "継続的デリバリーは、常にリリース可能な品質を保ち、いつでも安全にリリースできる状態を維持する考え方です。",
            },
            {
              question: "ブルーグリーンデプロイの説明として適切なものはどれか？",
              options: [
                "新旧2つの本番環境を用意し、切り替えによって新バージョンへ移行する手法",
                "テストコードを緑色で表示するエディタ設定",
                "コードの色分けによってレビューの優先度を決める手法",
                "本番環境を必ず1つだけに制限する制約",
              ],
              answer: 0,
              explanation: "ブルーグリーンデプロイは新旧2つの環境を用意し、トラフィックの向き先を切り替えることで安全にリリースする手法です。",
            },
            {
              question: "CI/CDパイプラインにおいてテストステージが失敗した場合の適切な扱いはどれか？",
              options: [
                "パイプラインを止め、デプロイステージに進ませない",
                "警告のみ表示して次のデプロイステージに進む",
                "失敗したテストを自動で削除して成功扱いにする",
                "テストステージ自体を自動でスキップする",
              ],
              answer: 0,
              explanation: "テストが失敗した状態で本番へデプロイしないよう、パイプラインを止めるのが安全なゲート設計です。",
            },
          ]}
        />
      </section>
    </div>
  );
}
