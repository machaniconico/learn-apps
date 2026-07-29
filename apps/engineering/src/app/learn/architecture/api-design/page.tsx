import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "RESTの設計原則として適切なものはどれか？",
    options: [
      "URLは常に動詞(例: /getUser)で表現し、HTTPメソッドは意味を持たない",
      "URLはリソース(名詞)を表し、操作の種類はGET/POST/PUT/DELETEなどのHTTPメソッドで表現する",
      "すべてのAPIはGETメソッドだけで実装すべきである",
      "ステータスコードは常に200を返せばよい",
    ],
    answer: 1,
    explanation: "RESTはリソース指向の設計原則で、URLはリソース(例: /users/123)を表し、そのリソースに対する操作はHTTPメソッドで表現します。",
  },
  {
    question: "GraphQLがRESTに対して持つ特徴として適切なものはどれか？",
    options: [
      "クライアントが必要なフィールドだけを1回のリクエストで指定して取得でき、オーバーフェッチ/アンダーフェッチを減らしやすい",
      "GraphQLはHTTP以外のプロトコルでしか通信できない",
      "GraphQLを使うとキャッシュや権限設計を一切考えなくてよくなる",
      "GraphQLは常にRESTより実装・運用が簡単である",
    ],
    answer: 0,
    explanation: "GraphQLはクライアントがクエリで必要なフィールドを指定できるため、REST特有の「余分なデータまで返ってくる(オーバーフェッチ)」「複数回リクエストが必要(アンダーフェッチ)」という課題を軽減できます。一方でキャッシュ設計や権限制御は別の複雑さを伴います。",
  },
  {
    question: "APIのバージョニングを行う目的として最も適切なものはどれか？",
    options: [
      "既存のクライアントを壊さずに、互換性のない変更を段階的に導入できるようにするため",
      "APIのレスポンス速度を意図的に遅くするため",
      "ドキュメントを書かなくて済むようにするため",
      "エラーレスポンスの形式を統一しなくてよくするため",
    ],
    answer: 0,
    explanation: "バージョニングは、既存クライアントの動作を保証したまま、互換性のない変更を新しいバージョンとして提供するための仕組みです。",
  },
];

export default function ApiDesignLesson() {
  const lessons = getAllLessons("architecture");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 mb-4">
          アーキテクチャ レッスン5
        </span>
        <h1 className="text-3xl font-extrabold text-white mb-2">API設計</h1>
        <p className="text-gray-400">
          REST・GraphQLなどのAPIスタイルの違いと、一貫性・拡張性のあるAPIを設計するための指針を学ぶ
        </p>
      </div>

      {/* APIスタイルの選択肢 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">APIスタイルの選択肢</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          サービス間や、クライアントとサーバー間でデータをやり取りする方式には複数のスタイルがあります。
          どれか1つが常に優れているわけではなく、要件に応じた<strong className="text-purple-400">適材適所</strong>の選択が必要です。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-purple-400 mb-2">REST</h3>
            <p className="text-gray-400 text-sm">リソース指向。HTTPの意味論とキャッシュの仕組みに乗りやすく、仕様がシンプル</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-purple-400 mb-2">GraphQL</h3>
            <p className="text-gray-400 text-sm">クライアントが必要なデータ形状を1回のクエリで指定できる。多様なクライアントを持つ場合に有利</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-purple-400 mb-2">gRPC</h3>
            <p className="text-gray-400 text-sm">スキーマ駆動でバイナリ通信。サービス間の内部通信で高いパフォーマンスが必要な場合に有利</p>
          </div>
        </div>
      </section>

      {/* RESTの設計原則 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">RESTの設計原則</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          RESTは「リソース」を中心にURLを設計し、操作の種類をHTTPメソッドで表現します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`GET    /users            一覧取得
GET    /users/123         1件取得
POST   /users             新規作成
PUT    /users/123          全体更新
PATCH  /users/123          部分更新
DELETE /users/123          削除

// 悪い例(動詞をURLに含めてしまう)
GET /getUserList
POST /createNewUser`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          レスポンスのステータスコードも意味を持たせます(200=成功、201=作成成功、400=不正なリクエスト、
          404=存在しない、500=サーバーエラー、など)。
        </p>
      </section>

      {/* GraphQLの特徴と向き不向き */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">GraphQLの特徴と向き不向き</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          GraphQLはクライアントが「何を(フィールド)」「どんな形で」欲しいかをクエリとして送り、
          サーバーはそれに応じたレスポンスを返します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300 font-mono">{`# クライアントが必要なフィールドだけを指定
query {
  user(id: "123") {
    name
    posts(limit: 3) {
      title
    }
  }
}
# REST であれば /users/123 と /users/123/posts?limit=3
# の2回のリクエストが必要になりがちなケース`}</code>
        </pre>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-700 text-left">
                <th className="py-2 pr-4 text-gray-400 font-semibold">観点</th>
                <th className="py-2 pr-4 text-gray-400 font-semibold">REST</th>
                <th className="py-2 text-gray-400 font-semibold">GraphQL</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-4">データ取得の柔軟性</td>
                <td className="py-2 pr-4">エンドポイント固定のレスポンス形状</td>
                <td className="py-2">クエリで必要な形状を指定できる</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-4">HTTPキャッシュ</td>
                <td className="py-2 pr-4">GETのURL単位でキャッシュしやすい</td>
                <td className="py-2">クエリが可変なため独自のキャッシュ設計が必要</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">向いている場面</td>
                <td className="py-2 pr-4">シンプルなCRUD、公開APIなど仕様の単純さが重要な場合</td>
                <td className="py-2">多様なクライアント(Web/モバイル)が異なるデータ形状を必要とする場合</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 一貫性と拡張性のための指針 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">一貫性と拡張性のための指針</h2>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold text-sm">バージョニング</p>
            <p className="text-gray-400 text-sm">/v1/users のようにバージョンを明示し、破壊的変更は新バージョンとして提供する</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold text-sm">命名規則の統一</p>
            <p className="text-gray-400 text-sm">複数形/単数形やキャメルケース/スネークケースをAPI全体で統一する</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-purple-400 font-semibold text-sm">一貫したエラーレスポンス</p>
            <p className="text-gray-400 text-sm">エラーコード・メッセージの形式を統一し、クライアント側が機械的にハンドリングできるようにする</p>
          </div>
        </div>
      </section>

      {/* ポイント */}
      <section className="mb-10 p-6 rounded-xl bg-purple-500/10 border border-purple-500/30">
        <h2 className="text-lg font-bold text-purple-300 mb-3">ポイント</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
          <li>REST・GraphQL・gRPCはそれぞれ得意分野が異なり、要件に応じて選ぶ適材適所の関係にある</li>
          <li>RESTはリソース指向でURLを設計し、操作の種類はHTTPメソッドで表現する</li>
          <li>バージョニングと一貫したエラー形式は、クライアントを壊さず変更を続けるための土台になる</li>
        </ul>
      </section>

      <section className="mb-10">
        <Quiz questions={quizQuestions} color="purple" />
      </section>

      <LessonCompleteButton categoryId="architecture" lessonId="api-design" color="purple" />
      <LessonNav lessons={lessons} currentId="api-design" basePath="/learn/architecture" color="purple" />
    </div>
  );
}
