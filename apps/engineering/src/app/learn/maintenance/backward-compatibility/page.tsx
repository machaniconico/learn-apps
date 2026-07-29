import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function BackwardCompatibilityLesson() {
  const lessons = getAllLessons("maintenance");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-400 mb-4">保守 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">後方互換性</h1>
        <p className="text-gray-400">
          APIやデータ形式を変更する際に既存の利用者を壊さないための後方互換性の維持方法を学ぶ
        </p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">後方互換性とは、なぜ重要か</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-yellow-400">後方互換性</strong>とは、新しいバージョンのAPIやシステムが、
          古いバージョンを前提に作られたクライアントやデータからも問題なく利用できる性質のことです。
          社内の他チームや外部の利用者が自分たちのAPIに依存している場合、
          全員が同時に新バージョンへ移行するとは限りません。後方互換性を壊すと、
          利用者側のアプリケーションが突然動かなくなるという重大な影響を及ぼします。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">APIバージョニング戦略</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          将来の変更に備え、APIには何らかの形でバージョンを持たせておくのが一般的です。
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-yellow-400 mb-1">URLパスによるバージョニング</h3>
            <pre className="bg-gray-950 rounded-lg p-3 text-xs overflow-x-auto border border-gray-700 mt-2">
              <code className="text-gray-300 font-mono">{`GET /api/v1/orders/1024
GET /api/v2/orders/1024`}</code>
            </pre>
            <p className="text-sm text-gray-400 mt-2">最も分かりやすく、どのバージョンを呼んでいるかログからも一目瞭然</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-yellow-400 mb-1">ヘッダーによるバージョニング</h3>
            <pre className="bg-gray-950 rounded-lg p-3 text-xs overflow-x-auto border border-gray-700 mt-2">
              <code className="text-gray-300 font-mono">{`GET /api/orders/1024
Accept: application/vnd.example.v2+json`}</code>
            </pre>
            <p className="text-sm text-gray-400 mt-2">URLをきれいに保てるが、ログや動作確認がやや複雑になる</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">破壊的変更を避けるための指針</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          バージョン番号を上げなくても対応できる、安全な変更と危険な変更を見分けることが重要です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">比較的安全な変更</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-400">
              <li>レスポンスに新しい任意のフィールドを追加する</li>
              <li>新しいオプションパラメータを追加する(未指定時は既存動作を維持)</li>
              <li>新しいエンドポイントを追加する</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-2">破壊的になりやすい変更</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-400">
              <li>既存フィールドの削除や型変更</li>
              <li>必須パラメータの追加</li>
              <li>エンドポイントのパスやレスポンス構造の変更</li>
              <li>エラー時のステータスコードの意味を変える</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">非推奨化(Deprecation)のプロセス</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          古いバージョンやフィールドを廃止したい場合も、いきなり削除するのではなく、
          猶予期間を設けた段階的なプロセスを踏みます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto border border-gray-700">
          <code className="text-gray-300 font-mono">{`1. 非推奨の告知
   レスポンスヘッダーやドキュメントで "Deprecated" であることを明示する
   例: Deprecation: true
       Sunset: Sat, 01 Aug 2026 00:00:00 GMT

2. 移行ガイドの提供
   新しいエンドポイント・フィールドへの移行手順を具体的に示す

3. 利用状況のモニタリング
   非推奨エンドポイントへのアクセスが十分減るまで監視する

4. 廃止(Sunset)
   告知した廃止日を過ぎてから、実際にエンドポイントを削除する`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">猶予期間の目安</p>
          <p className="text-sm text-gray-300">
            利用者が社内だけか外部にも公開しているAPIかによって、必要な猶予期間は大きく異なります。
            外部公開APIほど、告知から廃止までの期間を長く取り、複数回にわたって周知することが重要です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-yellow-400 mb-4">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>後方互換性を壊すと、利用者側のアプリケーションに直接的な影響を及ぼす</li>
          <li>URLパスやヘッダーなど、何らかの形でAPIにバージョンを持たせておく</li>
          <li>フィールド追加は比較的安全、削除・型変更・必須化は破壊的になりやすい</li>
          <li>廃止する際は告知→移行ガイド→モニタリング→廃止という段階を踏み、猶予期間を設ける</li>
        </ul>
      </section>

      <Quiz
        color="yellow"
        questions={[
          {
            question: "APIの変更のうち、後方互換性の観点で比較的安全とされるものはどれか？",
            options: [
              "既存の必須フィールドを削除する",
              "レスポンスに新しい任意のフィールドを追加する",
              "既存フィールドのデータ型を変更する",
              "既存エンドポイントのURLパスを変更する",
            ],
            answer: 1,
            explanation: "既存クライアントが認識しない新しい任意フィールドの追加は、既存の動作に影響を与えにくいため比較的安全な変更とされます。",
          },
          {
            question: "既存のAPIエンドポイントを廃止する際に適切な進め方はどれか？",
            options: [
              "利用者への告知なしに、次のデプロイで即座に削除する",
              "非推奨であることを告知し、移行ガイドを提供した上で、十分な猶予期間を経てから廃止する",
              "廃止予定日は決めず、いつでも削除してよいことにする",
              "外部公開APIも社内APIと同じ猶予期間で廃止すればよい",
            ],
            answer: 1,
            explanation: "廃止は告知、移行ガイドの提供、利用状況のモニタリングを経て、十分な猶予期間の後に行うのが安全なプロセスです。外部公開APIほど長い猶予期間が必要になりがちです。",
          },
          {
            question: "URLパスによるAPIバージョニング(例: /api/v1/, /api/v2/)の利点として正しいものはどれか？",
            options: [
              "後方互換性を考慮しなくてよくなる",
              "どのバージョンが呼ばれているかがログからも一目瞭然で分かりやすい",
              "リクエストヘッダーが一切不要になる",
              "旧バージョンを永久にサポートする必要がなくなる",
            ],
            answer: 1,
            explanation: "URLパスにバージョンを含めることで、どのバージョンのAPIが呼ばれているかがログや通信内容から明確に分かるという利点があります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="maintenance" lessonId="backward-compatibility" color="yellow" />
      <LessonNav lessons={lessons} currentId="backward-compatibility" basePath="/learn/maintenance" color="yellow" />
    </div>
  );
}
