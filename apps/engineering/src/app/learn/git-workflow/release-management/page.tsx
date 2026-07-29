import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("git-workflow");

export default function ReleaseManagementLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">Git運用 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">リリース管理とバージョニング</h1>
        <p className="text-gray-400">セマンティックバージョニングやタグを使ったリリース管理と、変更履歴の残し方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">セマンティックバージョニング</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-orange-400">セマンティックバージョニング（SemVer）</strong>は、
          バージョン番号を<code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">MAJOR.MINOR.PATCH</code>の
          3つの数値で表し、それぞれの変更内容を数字の意味に反映させる規約です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`v2.5.1
  ^ ^ ^
  | | └ PATCH: 後方互換性のあるバグ修正
  | └── MINOR: 後方互換性を保ったままの機能追加
  └──── MAJOR: 後方互換性を壊す変更（破壊的変更）`}</code>
        </pre>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">MAJOR</h3>
            <p className="text-gray-300 text-sm">既存APIの引数変更や、フィールド削除など互換性のない変更</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">MINOR</h3>
            <p className="text-gray-300 text-sm">既存の使い方を壊さずに新しいエンドポイントやオプションを追加</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">PATCH</h3>
            <p className="text-gray-300 text-sm">バグ修正やセキュリティパッチなど、振る舞いの追加を伴わない修正</p>
          </div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            SemVerは特にライブラリやAPIを外部の利用者に提供する場合に重要です。
            利用者はMAJORバージョンが上がったときだけ、移行作業が必要かもしれないと判断できます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">タグを使ったリリース管理</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Gitのタグを使うと、特定のコミットに「このコミットがv2.5.1としてリリースされた」という
          目印を付けられます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# 注釈付きタグを作成する（メッセージ付きで記録が残る）
git tag -a v2.5.1 -m "注文履歴のページネーション機能を追加"

# タグをリモートリポジトリにpushする
git push origin v2.5.1

# 過去のタグ一覧を確認する
git tag --list

# 特定のタグ時点のコードを確認する
git checkout v2.5.1`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">CHANGELOGの書き方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          CHANGELOGは、各バージョンでどんな変更があったかを人間が読める形でまとめたドキュメントです。
          「Added（追加）」「Changed（変更）」「Fixed（修正）」のようにカテゴリ分けして書くと読みやすくなります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`## [2.5.1] - 2026-07-20

### Added
- 注文履歴ページにページネーションを追加

### Fixed
- カート合計金額が税込で計算されない不具合を修正

## [2.5.0] - 2026-07-01

### Added
- ユーザープロフィール編集画面を追加

### Changed
- ログインセッションの有効期限を24時間に変更`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">リリースブランチとホットフィックス</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          GitHub Flow / トランクベース開発を採用していても、
          複数バージョンを同時にサポートする必要がある場合は、リリース時点のコミットから
          <code className="text-orange-400 bg-gray-800 px-1.5 py-0.5 rounded">release/v2.5</code>のような
          ブランチを作り、そこにパッチだけを適用していく運用が使われることがあります。
        </p>
        <p className="text-gray-300 leading-relaxed">
          本番で緊急のバグが見つかった場合は、そのリリースブランチ（またはmain）から
          最小限の修正を行うホットフィックスとして対応し、影響範囲のあるすべてのバージョンに
          反映します。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; セマンティックバージョニングはMAJOR.MINOR.PATCHで変更の性質を表す</li>
          <li>&#8226; MAJORは破壊的変更、MINORは互換性のある機能追加、PATCHはバグ修正</li>
          <li>&#8226; Gitのタグでリリース時点のコミットに目印を付けられる</li>
          <li>&#8226; CHANGELOGはカテゴリ分けして書くと変更内容が読みやすくなる</li>
          <li>&#8226; 複数バージョンの同時サポートが必要な場合はリリースブランチとホットフィックスを使う</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "セマンティックバージョニングでMINORバージョンを上げるべき変更はどれか？",
            options: [
              "既存のAPIの引数を削除する破壊的変更",
              "後方互換性を保ったまま新しい機能を追加する変更",
              "軽微なバグを修正する変更",
              "ドキュメントの誤字を修正する変更",
            ],
            answer: 1,
            explanation: "MINORバージョンは、既存の使い方を壊さずに新しい機能を追加した場合に上げます。",
          },
          {
            question: "Gitのタグを使う目的として適切なものはどれか？",
            options: [
              "コミットメッセージを自動生成するため",
              "特定のコミットに『このコミットがどのバージョンとしてリリースされたか』の目印を付けるため",
              "ブランチを自動的に削除するため",
              "コンフリクトを自動解消するため",
            ],
            answer: 1,
            explanation: "タグは特定のコミットにバージョン名などの目印を付け、リリース時点を後から参照できるようにするために使われます。",
          },
          {
            question: "複数バージョンを同時にサポートする必要がある場合の対応として適切なものはどれか？",
            options: [
              "すべてのバージョンを1つのコミットに統合してしまう",
              "リリース時点のコミットからリリースブランチを作り、そこにパッチを適用していく",
              "古いバージョンのサポートは一切行わない方針にする",
              "CHANGELOGを書くのをやめる",
            ],
            answer: 1,
            explanation: "複数バージョンの並行サポートが必要な場合、リリースブランチを維持し、必要なパッチだけを適用していく運用がよく使われます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="git-workflow" lessonId="release-management" color="orange" />
      <LessonNav lessons={lessons} currentId="release-management" basePath="/learn/git-workflow" color="orange" />
    </div>
  );
}
