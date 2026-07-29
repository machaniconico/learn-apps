import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "Cache-Asideパターンの動作として正しいものはどれか？",
    options: [
      "アプリケーションがまずキャッシュを見て、無ければDBから取得しキャッシュに書き込む。書き込み時はDBを更新し、対応するキャッシュを無効化する",
      "キャッシュが自動的にDBの全データを常に複製し続ける",
      "アプリケーションは常にキャッシュだけを見て、DBには一切アクセスしない",
      "書き込みは必ずキャッシュにのみ行われ、DBには反映されない",
    ],
    answer: 0,
    explanation: "Cache-Asideはアプリケーションがキャッシュの有無を確認し、なければDBから読んでキャッシュに詰める(遅延読み込み)方式で、最も広く使われるキャッシュパターンです。",
  },
  {
    question: "キャッシュ導入によって新たに発生する課題として適切なものはどれか？",
    options: [
      "キャッシュを使うとデータベースの負荷が必ず増える",
      "元データが更新された際、キャッシュ側の古いデータをどう無効化・更新するかという整合性の課題",
      "キャッシュはネットワークを一切使わない処理なので課題が生じない",
      "キャッシュを導入すると必ずレスポンスが遅くなる",
    ],
    answer: 1,
    explanation: "キャッシュは速度向上に有効ですが、元データとキャッシュの内容がずれる(キャッシュの無効化忘れなど)という整合性の課題を新たに抱えることになります。",
  },
  {
    question: "TTL(Time To Live)をキャッシュに設定する目的として適切なものはどれか？",
    options: [
      "キャッシュされたデータを永久に保持し続けるため",
      "一定時間が経過したデータを自動的に無効化・再取得させることで、古いデータが際限なく使われ続けるのを防ぐため",
      "キャッシュのメモリ使用量を意図的に増やすため",
      "TTLはネットワーク遅延を表す指標であり、キャッシュとは無関係である",
    ],
    answer: 1,
    explanation: "TTLはキャッシュエントリの有効期限で、期限が切れたデータは無効とみなされ再取得されます。これにより古いデータをある程度の範囲内に抑えられます。",
  },
];

export default function CachingLesson() {
  const lessons = getAllLessons("system-design");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">
          システムデザイン レッスン3
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">キャッシュ戦略</h1>
        <p className="text-gray-400">
          レスポンス速度を上げるキャッシュの配置場所と、キャッシュ無効化・整合性の課題への対処法を学ぶ
        </p>
      </div>

      {/* キャッシュの配置場所 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">キャッシュの配置場所</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          キャッシュは一度計算・取得した結果を一時的に保持し、同じデータへの再アクセスを高速化する仕組みです。
          システムの様々な層に配置でき、それぞれ効果と特性が異なります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`Client (Browser Cache)
   |
   v
CDN Cache (静的アセット, 一部API応答)
   |
   v
Application Server
   |  +-- In-Process Cache (プロセス内メモリ)
   |  +-- Distributed Cache (Redis / Memcached)
   v
Database (Query Cache / Buffer Pool)`}</code>
        </pre>
        <div className="grid md:grid-cols-2 gap-3 mt-4 text-sm">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold">CDN / ブラウザキャッシュ</p>
            <p className="text-gray-400">画像・JS/CSSなど変化の少ない静的コンテンツに有効。ユーザーに最も近い場所で応答を返せる</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-cyan-400 font-semibold">分散キャッシュ(Redis等)</p>
            <p className="text-gray-400">複数のアプリケーションサーバーから共有できる。セッションや頻繁に参照されるDB結果に有効</p>
          </div>
        </div>
      </section>

      {/* キャッシュ戦略パターン */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">キャッシュ戦略パターン</h2>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`// Cache-Aside(遅延読み込み) — 最も一般的
function getUser(id):
    cached = cache.get(id)
    if cached: return cached
    user = db.query(id)
    cache.set(id, user, ttl=60)
    return user

function updateUser(id, data):
    db.update(id, data)
    cache.delete(id)   // 更新時はキャッシュを無効化する

// Write-Through — 書き込み時に必ずキャッシュも同時更新
function updateUserWriteThrough(id, data):
    db.update(id, data)
    cache.set(id, data)   // 削除ではなく即座に最新値へ更新

// Write-Behind(Write-Back) — キャッシュへ先に書き、DBへは非同期に反映
function updateUserWriteBehind(id, data):
    cache.set(id, data)
    queue.enqueue({ id, data })  // 後でバッチ的にDBへ反映`}</code>
        </pre>
      </section>

      {/* キャッシュ無効化と整合性の課題 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">キャッシュ無効化と整合性の課題</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「computer scienceに残る2つの難問の1つはキャッシュの無効化である」と言われるほど、
          キャッシュと元データの整合性を保つのは難しい課題です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">キャッシュの利点</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; レスポンスタイムの大幅な短縮</li>
              <li>&#8226; データベースへの負荷軽減</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-rose-400 mb-2">新たに生じる課題</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 更新の反映漏れによる古いデータの表示</li>
              <li>&#8226; キャッシュ層が増えることによる構成の複雑化</li>
            </ul>
          </div>
        </div>
      </section>

      {/* TTLと退避ポリシー */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">TTLと退避ポリシー</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          すべてのデータを無期限にキャッシュし続けることはできないため、<strong className="text-cyan-400">TTL(有効期限)</strong>と
          <strong className="text-cyan-400">退避ポリシー</strong>を設定します。
        </p>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li>TTL: 一定時間経過後にエントリを無効化し、次回アクセス時に再取得させる</li>
          <li>LRU(Least Recently Used): 最近使われていないデータから優先的に削除する退避方式</li>
          <li>頻繁に更新されるデータは短いTTL、ほぼ不変のデータは長いTTLを設定するなど、性質に応じて調整する</li>
        </ul>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
        <h2 className="text-lg font-bold text-cyan-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>キャッシュはブラウザ・CDN・アプリケーション・DBなど複数の層に配置でき、それぞれ特性が異なる</li>
          <li>Cache-Aside/Write-Through/Write-Behindなど、用途に応じたキャッシュ更新パターンを選ぶ</li>
          <li>速度向上と引き換えに整合性の課題が生じるため、TTLや無効化戦略の設計が欠かせない</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="cyan" />
      </section>

      <LessonCompleteButton categoryId="system-design" lessonId="caching" color="cyan" />
      <LessonNav lessons={lessons} currentId="caching" basePath="/learn/system-design" color="cyan" />
    </div>
  );
}
