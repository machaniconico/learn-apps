import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("networking");

export default function HttpHttpsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">ネットワーク・Web基礎 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">HTTPとHTTPSの仕組み</h1>
        <p className="text-gray-400">リクエスト/レスポンス構造、メソッド・ステータスコード・ヘッダ・TLS暗号化の基本を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">HTTPとは何か：リクエストとレスポンスの構造</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-blue-400">HTTP（Hypertext Transfer Protocol）</strong>は、
          ブラウザなどの<strong className="text-blue-400">クライアント</strong>と、WebページやAPIを提供する
          <strong className="text-blue-400">サーバー</strong>がやり取りするための共通ルール（プロトコル）です。
          通信は常に「クライアントからのリクエスト」と「サーバーからのレスポンス」のペアで成り立ちます。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          HTTPの重要な特徴が<strong className="text-blue-400">ステートレス（無状態）</strong>であることです。
          1回ごとのリクエストは独立しており、サーバーは前のやり取りを自動的に覚えていません。
          シンプルでスケールしやすい反面、ログイン状態などを維持するには後述のCookieやトークンといった仕組みを組み合わせます。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">HTTPリクエストの構成</h3>
            <pre className="text-xs text-gray-300 overflow-x-auto leading-relaxed">
              <code>{`POST /api/users HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer eyJhbGci...

{"name": "Taro", "role": "engineer"}`}</code>
            </pre>
            <p className="text-xs text-gray-400 mt-2">1行目がリクエストライン（メソッド・パス・バージョン）、続いてヘッダ、空行を挟んでボディ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">HTTPレスポンスの構成</h3>
            <pre className="text-xs text-gray-300 overflow-x-auto leading-relaxed">
              <code>{`HTTP/1.1 201 Created
Content-Type: application/json
Cache-Control: no-store

{"id": 42, "name": "Taro"}`}</code>
            </pre>
            <p className="text-xs text-gray-400 mt-2">1行目がステータスライン（バージョン・ステータスコード）、続いてヘッダ、空行の後にボディ</p>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            現場でAPIの不具合を調べるときは、ライブラリやフレームワークのコードだけを見るのではなく、
            「実際にどんなHTTPリクエストが飛び、どんなレスポンスが返っているか」を確認するのが解決への近道です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">HTTPメソッドと冪等性（べきとうせい）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          HTTPメソッドは「そのURLのリソースに対して何をするか」を表します。
          実務では特に<strong className="text-blue-400">安全性（データを変更しないか）</strong>と
          <strong className="text-blue-400">冪等性（同じリクエストを何度送っても結果が同じか）</strong>を意識して使い分けます。
          ネットワーク障害でリトライしてよいかどうかを判断する基準になるためです。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">GET（取得）</h3>
            <p className="text-sm text-gray-400">リソースの読み取り専用。安全かつ冪等。データを変更する処理には使わない。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">POST（作成・処理実行）</h3>
            <p className="text-sm text-gray-400">新規リソースの作成や注文確定など。冪等ではないため二重送信に注意が必要。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">PUT / PATCH（更新）</h3>
            <p className="text-sm text-gray-400">PUTはリソース全体の置換（冪等）、PATCHは一部項目の部分更新に使う。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">DELETE（削除）</h3>
            <p className="text-sm text-gray-400">指定リソースの削除。すでに削除済みでも最終状態は同じなので冪等とみなされる。</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ステータスコードと主要ヘッダ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ステータスコードは3桁の数字で、先頭の1桁を見れば処理結果の大分類がすぐにわかります。
          フロントエンドのエラーハンドリングやAPI設計、障害調査で毎日目にする重要な情報です。
        </p>
        <div className="space-y-3 mb-5">
          <div className="flex gap-3 items-start">
            <span className="w-12 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">2xx</span>
            <div>
              <p className="text-white font-semibold">成功（200 OK / 201 Created / 204 No Content）</p>
              <p className="text-gray-400 text-sm">リクエストが正常に処理された。作成成功時は201、削除など返却ボディ不要時は204がよく使われる</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-12 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">3xx</span>
            <div>
              <p className="text-white font-semibold">リダイレクト（301 Moved Permanently / 302 Found / 304 Not Modified）</p>
              <p className="text-gray-400 text-sm">別URLへの転送や、キャッシュが最新であることを伝える304など</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-12 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">4xx</span>
            <div>
              <p className="text-white font-semibold">クライアントエラー（400 / 401 / 403 / 404 / 429）</p>
              <p className="text-gray-400 text-sm">400は入力不備、401は未認証、403は権限不足、404は存在しないパス、429はリクエスト過多（レート制限）</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-12 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">5xx</span>
            <div>
              <p className="text-white font-semibold">サーバーエラー（500 / 502 / 503 / 504）</p>
              <p className="text-gray-400 text-sm">500はアプリ内部エラー、502は上流サーバー異常、503は過負荷・メンテ、504はゲートウェイタイムアウト</p>
            </div>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed text-sm">
          また、<strong className="text-blue-400">ヘッダ</strong>は通信のメタ情報を伝えます。
          データ形式を示す <code className="text-blue-300">Content-Type</code>、
          認証情報を運ぶ <code className="text-blue-300">Authorization</code>、
          キャッシュ方針を決める <code className="text-blue-300">Cache-Control</code> などは実務で頻出です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">HTTPSとTLS：なぜ暗号化が必須なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          素のHTTPは通信内容が平文（そのままの文字）でネットワーク上を流れるため、公衆Wi-Fiなどの経路上にある機器から
          パスワードやCookieを盗み見られたり、通信内容を書き換えられたりする危険があります。
          これを防ぐのが、HTTPの下に<strong className="text-blue-400">TLS（Transport Layer Security）</strong>を重ねた
          <strong className="text-blue-400">HTTPS</strong>です。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">1. 盗聴防止（暗号化）</h3>
            <p className="text-sm text-gray-400">通信内容を暗号化し、第三者に傍受されても中身を読めないようにする</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">2. 改ざん検知</h3>
            <p className="text-sm text-gray-400">途中で1ビットでも書き換えられたら即座に検知し通信を破棄する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">3. なりすまし防止</h3>
            <p className="text-sm text-gray-400">信頼された認証局（CA）が発行したサーバー証明書で通信相手が本物か確認する</p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed text-sm">
          TLSハンドシェイクでは、まず<strong className="text-blue-400">公開鍵暗号</strong>を使って安全に共通鍵を共有し、
          以降の実際のデータ通信は処理が高速な<strong className="text-blue-400">共通鍵暗号</strong>で行うハイブリッド方式を採用しています。
          なお、現代のWebではHTTP/2（多重化による高速化）やHTTP/3（QUICベース）も普及しており、実質的にHTTPSが標準です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-xl font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; HTTPは<strong className="text-blue-400">リクエストとレスポンス</strong>の対で動くステートレスなプロトコル</li>
          <li>&#8226; GET/PUT/DELETEは冪等、POSTは非冪等であり、リトライ可否やAPI設計の基準になる</li>
          <li>&#8226; ステータスコードは2xx成功・3xxリダイレクト・4xxクライアント起因・5xxサーバー起因で即座に切り分ける</li>
          <li>&#8226; HTTPS（HTTP over TLS）は<strong className="text-blue-400">暗号化・改ざん検知・サーバー認証</strong>の3つで通信を守る</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "認証トークンを付けずに保護されたAPIへアクセスした場合、一般的に返されるべきステータスコードはどれか？",
            options: [
              "200 OK",
              "401 Unauthorized",
              "404 Not Found",
              "502 Bad Gateway",
            ],
            answer: 1,
            explanation: "未認証（本人確認ができていない）状態には401 Unauthorizedを返します。認証済みだが権限が足りない場合は403 Forbiddenを使います。",
          },
          {
            question: "同じリクエストをネットワーク障害で2回送信しても最終的な状態が変わらない（冪等である）メソッドはどれか？",
            options: [
              "POST",
              "PUT",
              "CONNECT",
              "すべて冪等ではない",
            ],
            answer: 1,
            explanation: "PUTは指定リソースを同じ内容で上書き置換するため何度実行しても結果が同じ（冪等）です。POSTは新規作成が重複する可能性があり冪等ではありません。",
          },
          {
            question: "TLS（HTTPS）がサーバー証明書を使って防いでいる脅威はどれか？",
            options: [
              "サーバーのCPU使用率上昇",
              "SQLインジェクション攻撃",
              "偽のサーバーへの接続（なりすまし・中間者攻撃）",
              "ブラウザのキャッシュ切れ",
            ],
            answer: 2,
            explanation: "認証局（CA）が署名したサーバー証明書をブラウザが検証することで、接続先ドメインの正当なサーバーであることを確認し、なりすましを防ぎます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="networking" lessonId="http-https" color="blue" />
      <LessonNav lessons={lessons} currentId="http-https" basePath="/learn/networking" color="blue" />
    </div>
  );
}
