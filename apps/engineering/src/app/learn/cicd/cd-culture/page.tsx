import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function CdCultureLesson() {
  const lessons = getAllLessons("cicd");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-teal-500/20 text-teal-400 text-xs font-semibold px-2 py-1 rounded">CI/CD レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">継続的デリバリーの文化</h1>
        <p className="text-gray-400">いつでもリリース可能な状態を保つ継続的デリバリーの考え方と、それを支えるチーム文化を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">継続的デリバリーとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-teal-400">継続的デリバリー(Continuous Delivery)</strong>とは、
          mainブランチのコードが<strong className="text-teal-400">常にリリース可能な品質を保っている</strong>状態を維持する考え方です。
          実際にリリースするかどうかはビジネス判断に委ねられますが、
          「技術的にはいつでもボタン一つでリリースできる」状態を作ることが目的です。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">継続的デプロイとの違い</p>
          <p className="text-sm text-gray-300">
            継続的デリバリーは「リリース可能な状態を保つ」ことが目的で、実際のリリースは人の判断で行います。
            さらに一歩進めて、テストさえ通れば<strong className="text-teal-400">自動で</strong>本番へリリースするのが
            「継続的デプロイ(Continuous Deployment)」です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">継続的デリバリーを支える技術的な基盤</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; CIによる自動テストで、mainに入るコードの品質を常に保証する</li>
          <li>&#8226; フィーチャーフラグで、未完成の機能を隠しつつmainへ統合し続けられる</li>
          <li>&#8226; ブルーグリーンやカナリアなど、安全に戻せるデプロイ戦略を用意する</li>
          <li>&#8226; 環境とシークレットの管理を自動化し、手作業でのミスを減らす</li>
        </ul>
        <p className="text-gray-300 leading-relaxed mt-4">
          ここまでのレッスンで学んだCI・パイプライン設計・デプロイ戦略・フィーチャーフラグ・環境管理はすべて、
          継続的デリバリーという1つのゴールを支える要素技術です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">継続的デリバリーを支えるチーム文化</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">小さく頻繁にリリースする</h3>
            <p className="text-gray-300 text-sm">
              大きな変更を1回でリリースするより、小さな変更を高頻度でリリースする方が、
              問題発生時の切り分けが容易で、影響範囲も小さく抑えられます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">失敗を許容し、素早く学ぶ</h3>
            <p className="text-gray-300 text-sm">
              リリース頻度が上がれば、小さな問題が起きる回数も増えます。
              個人を責めるのではなく、ポストモーテムを通じて仕組みを改善する文化が前提になります。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">「壊れたら直す」を最優先にする</h3>
            <p className="text-gray-300 text-sm">
              CIが赤くなったら新機能の開発より修正を優先する、という共通認識をチームで持つことが、
              常にリリース可能な状態を保つための土台になります。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">導入時によくある壁</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; テストが不十分で「リリース可能な品質」の判断がCIだけでは信頼できない</li>
          <li>&#8226; 長期間別れたブランチが多く、統合のたびに大きなコンフリクトが起きる</li>
          <li>&#8226; 手動でのデプロイ手順が残っており、自動化が部分的にしか進んでいない</li>
        </ul>
        <p className="text-gray-300 leading-relaxed mt-4">
          これらは一朝一夕には解決できませんが、テストピラミッド・トランクベースの短いブランチ運用・
          パイプラインの自動化を1つずつ積み上げることで、着実に近づけていくことができます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-teal-500/10 border border-teal-500/30">
        <h2 className="text-lg font-bold text-teal-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 継続的デリバリーは「常にリリース可能な状態」を保つ考え方</li>
          <li>&#8226; 継続的デプロイはさらに進めてテストが通れば自動で本番へリリースする</li>
          <li>&#8226; CI・デプロイ戦略・フィーチャーフラグ・環境管理は継続的デリバリーを支える要素技術</li>
          <li>&#8226; 小さく頻繁なリリースと「壊れたら最優先で直す」文化が土台になる</li>
        </ul>
      </section>

      <Quiz
        color="teal"
        questions={[
          {
            question: "継続的デリバリー(Continuous Delivery)が目指す状態として適切なものはどれか？",
            options: [
              "年に一度、大規模なリリースを計画的に行う状態",
              "mainブランチが常にリリース可能な品質を保っている状態",
              "テストを一切行わずに開発を進める状態",
              "本番環境へのアクセスを完全に禁止する状態",
            ],
            answer: 1,
            explanation: "継続的デリバリーは、いつでも安全にリリースできる品質をmainブランチが常に保っている状態を目指します。",
          },
          {
            question: "継続的デリバリーと継続的デプロイの違いとして適切なものはどれか？",
            options: [
              "両者は全く同じ概念で違いはない",
              "継続的デリバリーはリリース可能な状態を保つのみで実リリースは人が判断し、継続的デプロイはテストが通れば自動でリリースする",
              "継続的デプロイの方がテストを必要としない",
              "継続的デリバリーは本番環境を対象にしない",
            ],
            answer: 1,
            explanation: "継続的デリバリーは「いつでもリリースできる状態」を保ち、継続的デプロイはさらに進めて自動的にリリースまで行います。",
          },
          {
            question: "継続的デリバリーを支えるチーム文化として適切なものはどれか？",
            options: [
              "CIが壊れても新機能開発を優先し続ける",
              "CIが壊れたら最優先で修正し、常にリリース可能な状態を保つことを重視する",
              "リリースはできるだけ大きくまとめて低頻度で行う",
              "問題が起きた個人を責め、再発防止策の検討は行わない",
            ],
            answer: 1,
            explanation: "CIが壊れた状態を放置しないこと、そして小さく頻繁にリリースすることが継続的デリバリーの土台となる文化です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cicd" lessonId="cd-culture" color="teal" />
      <LessonNav lessons={lessons} currentId="cd-culture" basePath="/learn/cicd" color="teal" />
    </div>
  );
}
