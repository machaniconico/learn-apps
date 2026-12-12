import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("networking");

export default function CookiesCorsSessionsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">ネットワーク・Web基礎 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">Cookie・セッション・CORS</h1>
        <p className="text-gray-400">状態保持の仕組み、SameSite・HttpOnly属性、オリジン間リソース共有(CORS)の仕組みを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Cookieとセッション：ステートレスなHTTPで状態を保つ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          HTTPは本来ステートレス（1回ごとに記憶を忘れる）ですが、Webアプリでは「ログイン中のユーザー」「ショッピングカートの中身」などを
          画面遷移後も保持する必要があります。そのために使われる最も基本的な仕組みが
          <strong className="text-blue-400">Cookie</strong>と<strong className="text-blue-400">セッション</strong>です。
        </p>
        <div className="space-y-3 mb-4">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">ログイン成功時にセッションを発行</p>
              <p className="text-gray-400 text-sm">サーバーは推測不能なランダム文字列（セッションID）を生成し、RedisやDBに「セッションID &#8596; ユーザー情報」を保存する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">Set-Cookieヘッダでブラウザに保存させる</p>
              <p className="text-gray-400 text-sm">レスポンスに <code className="text-blue-300">Set-Cookie: session_id=abc123; HttpOnly; Secure; SameSite=Lax</code> を含めて返す</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">次回以降のリクエストで自動送信</p>
              <p className="text-gray-400 text-sm">ブラウザは同じドメインへアクセスするたび <code className="text-blue-300">Cookie: session_id=abc123</code> を自動で付与し、サーバーが本人を特定する</p>
            </div>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed text-sm">
          Cookie自体に機密データやユーザーIDをそのまま入れるのではなく、あくまで「引き換え番号（セッションID）」だけを持たせるのが安全設計の基本です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">必ず押さえるべきCookieのセキュリティ属性</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          セッションIDが入ったCookieが盗まれたり悪用されたりすると、攻撃者にアカウントを乗っ取られてしまいます。
          実務では以下の3つの属性を正しく設定することが必須です。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">HttpOnly</h3>
            <p className="text-sm text-gray-300">
              JavaScriptの <code className="text-blue-300">document.cookie</code> から読み取れなくする。XSS攻撃が起きてもセッションIDが盗まれにくくなる。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">Secure</h3>
            <p className="text-sm text-gray-300">
              HTTPS通信のときだけCookieを送信する。誤って平文HTTPで通信しても盗聴されるのを防ぐ。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">SameSite</h3>
            <p className="text-sm text-gray-300">
              他サイトからのリクエスト時にCookieを送るかを制御し、CSRF攻撃を防ぐ。<code className="text-blue-300">Lax</code>（標準）または <code className="text-blue-300">Strict</code> が推奨。
            </p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed text-sm">
          なお、別ドメイン間でCookieを送る必要がある場合は <code className="text-blue-300">SameSite=None; Secure</code> の組み合わせが必要になります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">同一オリジンポリシー（SOP）とCORSの仕組み</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ブラウザには、悪意のあるサイトが別のサイトのAPIを勝手に呼び出して情報を盗むのを防ぐため、
          <strong className="text-blue-400">同一オリジンポリシー（Same-Origin Policy）</strong>という重要な安全装置があります。
          <strong className="text-blue-400">オリジン</strong>は「スキーム（https）＋ホスト（example.com）＋ポート（443）」の3点セットで決まり、1つでも違えば別オリジンです。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          しかし現代の開発では、フロントエンド（例: <code className="text-blue-300">https://app.example.com</code>）から
          別オリジンのAPI（例: <code className="text-blue-300">https://api.example.com</code>）を呼び出す構成が一般的です。
          そこで、サーバー側が「このオリジンからのアクセスは許可する」と明示するための仕組みが
          <strong className="text-blue-400">CORS（Cross-Origin Resource Sharing）</strong>です。
        </p>
        <div className="p-4 rounded-lg bg-gray-800 border border-gray-700 mb-4">
          <h3 className="font-semibold text-blue-400 mb-2">CORSの代表的なヘッダ例</h3>
          <pre className="text-xs text-gray-300 overflow-x-auto leading-relaxed">
            <code>{`# リクエスト（ブラウザが自動付与）
Origin: https://app.example.com

# レスポンス（APIサーバーが返す）
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true`}</code>
          </pre>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">つまずきポイント：CORSをブロックしているのはブラウザ</p>
          <p className="text-sm text-gray-300">
            「curlでは成功するのにブラウザからfetchするとCORSエラーになる」のは、CORSがブラウザのセキュリティ機能だからです。
            修正すべきなのはフロントエンドではなく、原則として<strong className="text-white">APIサーバー側のCORSレスポンスヘッダ設定</strong>です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">プリフライトリクエスト（OPTIONS）と認証付き通信の罠</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-blue-300">Content-Type: application/json</code> や <code className="text-blue-300">Authorization</code> ヘッダを付けたリクエスト、
          PUT/DELETEメソッドなどを別オリジンへ送る場合、ブラウザは本リクエストの前に
          <strong className="text-blue-400">プリフライトリクエスト（OPTIONSメソッド）</strong>を自動送信して「本当に送っていいか」をサーバーへ確認します。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">プリフライトが失敗する典型例</h3>
            <p className="text-sm text-gray-400">
              APIサーバーの認証ミドルウェアが <code className="text-blue-300">OPTIONS</code> リクエストまで401で弾いてしまうと、本リクエストが一切送信されません。
              OPTIONSは認証不要で204等を返す設定にします。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">Cookie送信時のワイルドカード禁止</h3>
            <p className="text-sm text-gray-400">
              <code className="text-blue-300">credentials: &quot;include&quot;</code> でCookieを送る場合、サーバーは
              <code className="text-blue-300">Access-Control-Allow-Origin: *</code> を使えず、具体的なオリジンを指定する必要があります。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-xl font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; CookieにセッションIDを持たせることで、ステートレスなHTTP上でログイン状態を維持できる</li>
          <li>&#8226; セッションCookieには <strong className="text-blue-400">HttpOnly・Secure・SameSite</strong> を設定するのが安全設計の基本</li>
          <li>&#8226; オリジンは「スキーム＋ホスト＋ポート」の組み合わせで決まり、別オリジン通信にはサーバー側のCORS許可が必要</li>
          <li>&#8226; JSON送信やAuthorizationヘッダ付き通信では、事前に <code className="text-blue-300">OPTIONS</code> のプリフライトリクエストが飛ぶ</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "https://example.com:443 と「同一オリジン」とみなされるURLはどれか？",
            options: [
              "http://example.com:443/login",
              "https://api.example.com/users",
              "https://example.com/dashboard",
              "https://example.com:8443/dashboard",
            ],
            answer: 2,
            explanation: "HTTPSの標準ポートは443なので、https://example.com/dashboard はスキーム・ホスト・ポートすべてが一致する同一オリジンです。パスが違っても同一オリジンです。",
          },
          {
            question: "CORSでプリフライトリクエストとしてブラウザが自動送信するHTTPメソッドはどれか？",
            options: [
              "HEAD",
              "OPTIONS",
              "PATCH",
              "TRACE",
            ],
            answer: 1,
            explanation: "プリフライトリクエストにはOPTIONSメソッドが使われ、許可されたメソッドやヘッダを本リクエスト送信前にサーバーへ問い合わせます。",
          },
          {
            question: "fetchで credentials: 'include' を使って別オリジンへCookieを送る際、サーバー側のCORS設定として正しいものはどれか？",
            options: [
              "Access-Control-Allow-Origin: * を指定する",
              "Access-Control-Allow-Origin に具体的な許可オリジンを指定し、Access-Control-Allow-Credentials: true を返す",
              "CORSヘッダは一切返さない",
              "CookieにHttpOnlyを付けてはいけない",
            ],
            answer: 1,
            explanation: "認証情報（Cookie等）を含むCORS通信ではワイルドカード（*）は仕様上禁止されており、具体的なオリジン名と Allow-Credentials: true の両方が必要です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="networking" lessonId="cookies-cors-sessions" color="blue" />
      <LessonNav lessons={lessons} currentId="cookies-cors-sessions" basePath="/learn/networking" color="blue" />
    </div>
  );
}
