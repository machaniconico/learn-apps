import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function DatabaseMigrationLesson() {
  const lessons = getAllLessons("maintenance");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-yellow-500/20 text-yellow-400 text-xs font-semibold px-2 py-1 rounded">保守 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">データベースマイグレーション</h1>
        <p className="text-gray-400">
          スキーマ変更を安全に本番へ適用するマイグレーションの手順と、ダウンタイムを避ける工夫を学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">マイグレーションの基本</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          データベースの<strong className="text-yellow-400">マイグレーション</strong>とは、
          スキーマ(テーブル構造)の変更を、バージョン管理されたファイルとして記録し、
          環境ごとに順番通り適用していく仕組みです。手作業でSQLを実行するのではなく、
          変更履歴をコードとして残すことで、誰がいつどんな変更を行ったかを追跡できます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`-- migrations/0032_add_last_login_at_to_users.sql
ALTER TABLE users ADD COLUMN last_login_at TIMESTAMP NULL;

-- migrations/0032_add_last_login_at_to_users.down.sql (ロールバック用)
ALTER TABLE users DROP COLUMN last_login_at;`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ダウンタイムを避ける: expand-contractパターン</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          稼働中のシステムでカラム名の変更やデータ型の変更を行う場合、一度に切り替えようとすると
          アプリケーションとスキーマが一瞬でも不整合になりダウンタイムが発生しやすくなります。
          <strong className="text-yellow-400">expand-contractパターン</strong>では、
          新旧の構造が一時的に共存できる状態を作り、段階的に移行します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`例: users.name を full_name にリネームしたい場合

1. expand(拡張)
   ALTER TABLE users ADD COLUMN full_name VARCHAR(255) NULL;
   -- アプリケーションは name を書き込みつつ、full_name にも同じ値を書き込む

2. migrate(移行)
   UPDATE users SET full_name = name WHERE full_name IS NULL;
   -- 既存データを新カラムへコピーする(バッチ処理で少しずつ実行)

3. アプリケーションの切り替え
   -- 読み取りをfull_nameに切り替え、デプロイして問題ないことを確認する

3.5. 書き込みの切り替え
   -- 書き込みをfull_nameのみに変更してデプロイし、nameへの書き込みが完全に無くなったことを確認する

4. contract(縮小)
   ALTER TABLE users DROP COLUMN name;
   -- 十分な期間を置いて問題がないことを確認してから、旧カラムを削除する`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">なぜ一度に切り替えないのか</p>
          <p className="text-sm text-gray-300">
            アプリケーションのデプロイとスキーマ変更は同時には反映されません。旧バージョンのアプリが
            まだ動いている間に新カラムだけを要求するようなスキーマ変更を行うと、その間のリクエストが
            失敗してしまいます。新旧が共存できる期間を設けることで、無停止で移行できます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">ロールバック戦略</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          マイグレーション適用後に問題が見つかった場合に備え、あらかじめ
          <strong className="text-yellow-400">元に戻す手順(downマイグレーション)</strong>を用意しておきます。
          ただし、データを削除するような変更は単純に「戻す」ことができない場合があるため注意が必要です。
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>カラムの追加はロールバックしやすいが、カラムの削除はデータが失われるため戻せない</li>
          <li>本当に不要になったと確信できるまでは、カラムを即座に削除せず一定期間残しておく</li>
          <li>マイグレーションはステージング環境など本番相当のデータ量で事前検証してから適用する</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">大規模テーブルへの安全な変更</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          行数の多いテーブルに対する変更は、テーブル全体をロックして長時間の停止を招くことがあります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`-- 避けたい例: 巨大テーブルへの一括UPDATE(ロック時間が長くなりがち)
UPDATE orders SET status = 'archived' WHERE created_at < '2020-01-01';

-- 推奨: 小さなバッチに分けて実行し、都度スリープを挟む
-- (概念的な擬似コード)
while (残りの対象行がある) {
  UPDATE orders SET status = 'archived'
    WHERE created_at < '2020-01-01' AND status != 'archived'
    LIMIT 1000;
  sleep(100ms); // 他のクエリに実行機会を譲る
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          データベース製品によっては、テーブルをロックせずにスキーマ変更を行う
          オンラインDDLの仕組みが提供されている場合もあります。大規模テーブルを扱う際は、
          利用しているデータベースが提供する無停止変更の手段を事前に確認しておきます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-yellow-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>スキーマ変更はバージョン管理されたマイグレーションファイルとして記録する</li>
          <li>expand-contractパターンで新旧構造を一時共存させ、無停止で段階的に移行する</li>
          <li>ロールバック手順を用意しつつ、データを失う削除は慎重なタイミングで行う</li>
          <li>大規模テーブルはバッチ分割やオンラインDDLでロック時間を抑える</li>
        </ul>
      </section>

      <Quiz
        color="yellow"
        questions={[
          {
            question: "expand-contractパターンの目的として正しいものはどれか？",
            options: [
              "新旧のスキーマが一時的に共存できる期間を作り、アプリケーションを段階的に移行してダウンタイムを避ける",
              "常にテーブル全体をロックして安全性を高める",
              "ロールバック手順を用意しなくてよいようにする",
              "マイグレーションファイルを使わずに手作業でSQLを実行する",
            ],
            answer: 0,
            explanation: "expand-contractパターンは、新旧の構造を一時的に共存させ、アプリケーションの移行を段階的に行うことで無停止でのスキーマ変更を可能にします。",
          },
          {
            question: "マイグレーションのロールバックに関する注意点として正しいものはどれか？",
            options: [
              "ロールバックは本番環境でのみ検証すればよい",
              "ロールバック手順は不要なので用意しなくてよい",
              "どんな変更も同じコストで完全に元に戻せる",
              "カラムの削除など、データが失われる変更は単純には戻せないため慎重なタイミングで行う",
            ],
            answer: 3,
            explanation: "カラムの追加は比較的戻しやすい一方、削除によってデータが失われる変更は単純な取り消しができません。十分な確認期間を置いてから実行することが重要です。",
          },
          {
            question: "大規模なテーブルに対して一括UPDATEを実行する際に避けたい問題はどれか？",
            options: [
              "インデックスが自動的に再構築されること",
              "長時間のロックが発生し、他の処理に影響を与えること",
              "クエリの実行結果がキャッシュされること",
              "マイグレーションファイルのファイルサイズが大きくなること",
            ],
            answer: 1,
            explanation: "大規模テーブルへの一括更新は長時間のロックを引き起こしやすく、他のクエリやアプリケーションに悪影響を与えます。バッチ分割などで緩和します。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="maintenance" lessonId="database-migration" color="yellow" />
      <LessonNav lessons={lessons} currentId="database-migration" basePath="/learn/maintenance" color="yellow" />
    </div>
  );
}
