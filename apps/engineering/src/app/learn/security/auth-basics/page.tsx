import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("security");

export default function AuthBasicsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-red-500/20 text-red-400 text-xs font-semibold px-2 py-1 rounded">セキュリティ基礎 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">認証と認可の基本</h1>
        <p className="text-gray-400">本人確認を行う認証と権限を判定する認可の違い、セッション・JWT・OAuth/OIDCの基礎を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">認証（AuthN）と認可（AuthZ）の違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          セキュリティ設計の第一歩は、<strong className="text-red-400">認証（Authentication / AuthN）</strong>と
          <strong className="text-red-400">認可（Authorization / AuthZ）</strong>を明確に分けて考えることです。
          実務では両者を混同したまま実装してしまい、「ログインさえしていれば他人のデータも見られてしまう」といった重大なバグにつながることがよくあります。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-2">認証（Authentication）</h3>
            <p className="text-sm text-gray-300 mb-2">「あなたは誰か？」を確かめる本人確認のプロセスです。</p>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; メールアドレス＋パスワードによるログイン</li>
              <li>&#8226; パスキー（生体認証）やワンタイムパスワード（MFA）</li>
              <li>&#8226; 失敗時はHTTPステータス <code className="text-red-300">401 Unauthorized</code></li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-2">認可（Authorization）</h3>
            <p className="text-sm text-gray-300 mb-2">「あなたにこの操作を許可してよいか？」を判定するプロセスです。</p>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>&#8226; 自分の注文履歴だけ閲覧できる、他人の注文は見られない</li>
              <li>&#8226; 管理者ロール（RBAC）だけがユーザーを削除できる</li>
              <li>&#8226; 拒否時はHTTPステータス <code className="text-red-300">403 Forbidden</code></li>
            </ul>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">現場でよくある落とし穴（IDOR）</p>
          <p className="text-sm text-gray-300">
            <code className="text-yellow-300">/api/orders/123</code> のようなエンドポイントで「ログイン中か（認証）」だけを確認し、
            「注文123の所有者がログインユーザー本人か（認可）」を確認し忘れる脆弱性を
            <strong>IDOR（安全でない直接オブジェクト参照）</strong>と呼びます。データ取得・更新のたびに必ず所有者や権限を検証しましょう。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">セッションベース認証とJWT認証</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          HTTPはステートレス（前回のリクエストを覚えていない）な通信プロトコルです。
          そのため、一度ログインした状態を維持する仕組みとして、主に<strong className="text-red-400">セッション方式</strong>と
          <strong className="text-red-400">JWT（JSON Web Token）方式</strong>が使われます。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">セッションベース（Cookie + サーバー保存）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; サーバー側（RedisやDB）にセッション情報を保存し、推測不能なセッションIDだけをCookieで渡す</li>
              <li>&#8226; サーバー側でセッションを削除すれば即座に強制ログアウトできる</li>
              <li>&#8226; Cookieには <code className="text-red-300">HttpOnly</code>・<code className="text-red-300">Secure</code>・<code className="text-red-300">SameSite</code> 属性を必ず付ける</li>
              <li>&#8226; 通常のWebアプリでは最も安全で扱いやすい選択肢</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">JWT（トークンベース）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; ユーザーIDや有効期限などの情報（Payload）に電子署名を付与したトークン</li>
              <li>&#8226; サーバー側で状態を持たずに署名検証だけで正当性を確認できる（マイクロサービス連携に有利）</li>
              <li>&#8226; 一度発行すると有効期限まで失効させにくいため、短い有効期限＋リフレッシュトークンで運用する</li>
              <li>&#8226; PayloadはBase64URLエンコードされているだけで暗号化されていないため、機密情報を入れてはいけない</li>
            </ul>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          なお、JWTをブラウザの <code className="text-red-300">localStorage</code> に保存すると、XSSが発生した際にJavaScriptからトークンを盗まれるリスクが高まります。
          ブラウザ向けアプリでは <code className="text-red-300">HttpOnly</code> Cookieに格納する設計が推奨されます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">OAuth 2.0とOpenID Connect（OIDC）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「Googleでログイン」「GitHubでログイン」といった外部アカウント連携を支えているのが
          <strong className="text-red-400">OAuth 2.0</strong>と<strong className="text-red-400">OpenID Connect（OIDC）</strong>です。
          この2つも役割が異なります。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">OAuth 2.0（認可のフレームワーク）</p>
              <p className="text-gray-400 text-sm">
                パスワードを渡すことなく、「Googleカレンダーの読み取り権限だけをこのアプリに委譲する」といった
                <strong>権限の委譲（認可）</strong>を行うための仕組みです。アクセストークンが発行されます。
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">OpenID Connect / OIDC（認証のプロトコル）</p>
              <p className="text-gray-400 text-sm">
                OAuth 2.0の上に<strong>認証（本人確認）</strong>の仕組みを載せた標準規格です。
                誰がログインしたかを証明する「IDトークン（JWT形式）」を受け取ることで、安全にソーシャルログインやシングルサインオン（SSO）を実現します。
              </p>
            </div>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          実務では認証基盤を自前で一から実装すると見落としが起きやすいため、Auth0・Amazon Cognito・Clerk・Firebase Authenticationなどの実績あるIDプロバイダや標準ライブラリを利用するのが定石です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">多要素認証（MFA）と認証強化</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          パスワードは使い回しやフィッシングによって漏洩する前提で設計する必要があります。
          そこで重要になるのが、異なる種類の要素を組み合わせる<strong className="text-red-400">多要素認証（MFA）</strong>です。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">知識要素</h3>
            <p className="text-sm text-gray-400">本人が知っている情報（パスワード、PINコード）</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">所持要素</h3>
            <p className="text-sm text-gray-400">本人が持っているもの（認証アプリのTOTP、ハードウェアキー）</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">生体要素</h3>
            <p className="text-sm text-gray-400">本人固有の身体的特徴（指紋認証、顔認証）</p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          管理画面や決済機能、クラウドコンソールなど影響の大きい操作にはMFAを必須にし、さらにログイン試行回数の制限（レートリミット）を組み合わせることで総当たり攻撃を防ぎます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-red-500/10 border border-red-500/30">
        <h2 className="text-xl font-bold text-red-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; <strong className="text-red-400">認証（誰か）</strong>と<strong className="text-red-400">認可（何をしてよいか）</strong>は別物。APIごとに認可チェックを徹底する</li>
          <li>&#8226; セッションCookieには <code className="text-red-300">HttpOnly</code>・<code className="text-red-300">Secure</code>・<code className="text-red-300">SameSite</code> を設定する</li>
          <li>&#8226; JWTのPayloadは暗号化されていないため機密情報を入れず、有効期限を短く保つ</li>
          <li>&#8226; OAuth 2.0は「認可の委譲」、OpenID Connect（OIDC）はOAuth 2.0上で「認証」を行う仕組み</li>
          <li>&#8226; パスワード単体に依存せず、MFAやレートリミットで多層的に守る</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "ログイン済みの一般ユーザーが、管理者専用APIにアクセスしようとした際にサーバーが返すべきHTTPステータスコードはどれか？",
            options: [
              "200 OK",
              "401 Unauthorized",
              "403 Forbidden",
              "404 Not Found",
            ],
            answer: 2,
            explanation: "認証（ログイン）は済んでいるが権限（認可）が不足しているため、403 Forbiddenを返すのが適切です（未認証の場合は401 Unauthorized）。",
          },
          {
            question: "JWT（JSON Web Token）の扱い方として誤っているものはどれか？",
            options: [
              "署名検証によってトークンが改ざんされていないか確認する",
              "Payload部分は暗号化されているため、クレジットカード番号を入れても安全である",
              "有効期限（exp）を短めに設定し、必要に応じてリフレッシュトークンを併用する",
              "サーバー側でセッションを持たずに認証情報を検証できる",
            ],
            answer: 1,
            explanation: "標準のJWT（JWS）のPayloadはBase64URLでエンコードされているだけで誰でもデコードして読めるため、パスワードやクレジットカード番号などの機密情報を入れてはいけません。",
          },
          {
            question: "OAuth 2.0とOpenID Connect（OIDC）の関係として正しい説明はどれか？",
            options: [
              "OAuth 2.0は認可のフレームワークであり、OIDCはその上で認証（IDトークン発行）を行う仕組みである",
              "OAuth 2.0は認証専用で、OIDCはファイル暗号化のための仕組みである",
              "OIDCはOAuth 2.0を完全に廃止して置き換えた別系統の規格である",
              "どちらもパスワードを平文でやり取りするためのプロトコルである",
            ],
            answer: 0,
            explanation: "OAuth 2.0はリソースへのアクセス権限を委譲する認可の仕組み、OIDCはOAuth 2.0を拡張してIDトークンにより本人確認（認証）を行う標準プロトコルです。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="security" lessonId="auth-basics" color="red" />
      <LessonNav lessons={lessons} currentId="auth-basics" basePath="/learn/security" color="red" />
    </div>
  );
}
