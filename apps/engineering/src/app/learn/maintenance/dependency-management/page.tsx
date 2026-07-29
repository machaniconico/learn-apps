import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function DependencyManagementLesson() {
  const lessons = getAllLessons("maintenance");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-400 mb-4">保守 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">依存関係の更新</h1>
        <p className="text-gray-400">
          ライブラリのバージョンアップを安全に行うための依存関係管理の方針と自動化の手法を学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">なぜ依存関係を更新し続けるのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          使用しているライブラリを更新せず古いまま放置すると、
          <strong className="text-yellow-400">既知の脆弱性</strong>への対処が遅れたり、
          サポートが終了したバージョンに依存し続けることになったりします。
          さらに更新を先延ばしにするほど、次に更新する際の差分が大きくなり、
          移行コストがかえって膨らむという悪循環に陥りやすくなります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">セマンティックバージョニング</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          多くのライブラリは<strong className="text-yellow-400">セマンティックバージョニング(SemVer)</strong>
          という<code className="text-yellow-300">MAJOR.MINOR.PATCH</code>の形式でバージョンを管理しています。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`2.5.3
│ │ └─ PATCH: 後方互換性を保ったバグ修正
│ └─── MINOR: 後方互換性を保った機能追加
└───── MAJOR: 後方互換性のない変更を含む`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">運用上の注意</p>
          <p className="text-sm text-gray-300">
            SemVerは「約束」であって「保証」ではありません。マイナー・パッチ更新でも
            意図しない挙動変化が起きることがあるため、更新後は必ずCIでテストを実行して確認します。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">更新の自動化</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          DependabotやRenovateといったツールは、新しいバージョンを定期的に検出し、
          更新用のプルリクエストを自動的に作成してくれます。人手による確認作業を、
          「更新があるかどうかの調査」から「差分レビューとテスト結果の確認」に絞り込めます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`# 依存更新自動化ツールの設定例(概念)
schedule: weekly
groups:
  patch-updates:
    updateTypes: ["patch"]
    automerge: true      # パッチはCI通過後に自動マージ
  minor-updates:
    updateTypes: ["minor"]
    automerge: false      # マイナーはレビュー必須
  major-updates:
    updateTypes: ["major"]
    automerge: false
    labels: ["needs-manual-review"]`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          <strong className="text-yellow-400">ロックファイル</strong>(package-lock.jsonやyarn.lockなど)は、
          実際にインストールされる依存関係の正確なバージョンを固定するためのものです。
          ロックファイルをコミットしておくことで、開発者間やCI環境で同じ依存関係が再現され、
          「自分の環境では動くのに」という問題を防げます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">破壊的変更への対処</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          メジャーバージョンの更新には、後方互換性のない変更が含まれることがあります。
          安全に対応するための基本的な進め方は以下の通りです。
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>更新前に、そのライブラリの移行ガイド・変更履歴(CHANGELOG)を確認する</li>
          <li>依存関係を1つずつ更新し、CIでテストを実行して問題を切り分けやすくする</li>
          <li>本番反映は、影響範囲の小さい環境から段階的に進める</li>
          <li>すぐに追随できない場合は、更新を保留する期間と理由を記録し、放置しない</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-yellow-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>更新を先延ばしにするほど、次回の移行コストと脆弱性リスクが増える</li>
          <li>セマンティックバージョニングは目安であり、更新後は必ずCIでの検証を行う</li>
          <li>Dependabot/Renovateなどで検出とPR作成を自動化し、レビュー・テストに集中する</li>
          <li>ロックファイルで依存バージョンを固定し、環境差異による問題を防ぐ</li>
        </ul>
      </section>

      <Quiz
        color="yellow"
        questions={[
          {
            question: "セマンティックバージョニングで、後方互換性のない変更を含むのはどの部分の更新か？",
            options: ["PATCH", "MINOR", "MAJOR", "どの部分でも変わらない"],
            answer: 2,
            explanation: "MAJORバージョンの更新は後方互換性のない変更を含むことを示す慣習です。MINORは後方互換性のある機能追加、PATCHはバグ修正を表します。",
          },
          {
            question: "ロックファイル(package-lock.jsonなど)の役割として正しいものはどれか？",
            options: [
              "ソースコードのライセンスを記録するファイル",
              "実際にインストールされる依存関係の正確なバージョンを固定し、環境間での再現性を保つ",
              "テストの実行結果を記録するファイル",
              "本番環境のシークレット情報を暗号化して保存するファイル",
            ],
            answer: 1,
            explanation: "ロックファイルは依存関係の正確なバージョンを固定し、開発環境やCI・本番環境で同じ依存関係が再現されるようにする役割を持ちます。",
          },
          {
            question: "依存関係の更新を検出しプルリクエストを自動作成するツールを導入した場合でも、必要な作業はどれか？",
            options: [
              "何もしなくてよく、すべて自動でマージされる",
              "作成されたプルリクエストの差分レビューとCIでのテスト結果の確認",
              "手動でのバージョン確認作業のみ行い、テストは不要",
              "ロックファイルを毎回手作業で書き換える",
            ],
            answer: 1,
            explanation: "自動化ツールは新バージョンの検出とPR作成を担いますが、実際の安全性確認は差分レビューとCIでのテストによって人間・仕組みが担う必要があります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="maintenance" lessonId="dependency-management" color="yellow" />
      <LessonNav lessons={lessons} currentId="dependency-management" basePath="/learn/maintenance" color="yellow" />
    </div>
  );
}
