import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("security");

export default function WebVulnerabilitiesLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-red-500/20 text-red-400 text-xs font-semibold px-2 py-1 rounded">セキュリティ基礎 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">代表的なWeb脆弱性(OWASP)</h1>
        <p className="text-gray-400">XSS・CSRF・SQLインジェクションなど実務で必ず防ぐべき脆弱性の仕組みと対策を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">OWASP Top 10とは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-red-400">OWASP（Open Worldwide Application Security Project）</strong>は、
          Webアプリケーションのセキュリティ向上に取り組む国際的な非営利団体です。
          中でも有名な<strong className="text-red-400">OWASP Top 10</strong>は、実世界で最も重大かつ頻繁に発生するWebアプリのセキュリティリスク10項目をまとめたガイドラインで、
          アクセス制御の不備・暗号化の失敗・インジェクションなどが上位に挙げられています。
        </p>
        <p className="text-gray-300 leading-relaxed">
          ここでは、Webエンジニアが実務で真っ先に仕組みと対策を腹落ちさせておくべき代表的な3つの脆弱性
          （<strong className="text-red-400">SQLインジェクション</strong>・<strong className="text-red-400">XSS</strong>・<strong className="text-red-400">CSRF</strong>）を中心に整理します。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">SQLインジェクション（SQLi）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-red-400">SQLインジェクション</strong>は、ユーザー入力をそのままSQL文に文字列結合してしまうことで、
          攻撃者が意図しないSQL命令を実行できてしまう脆弱性です。全顧客データの窃取やデータ改ざん・削除につながります。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-red-500/40">
            <h3 className="font-semibold text-red-400 mb-2">危険な例（文字列結合）</h3>
            <pre className="text-xs text-gray-300 overflow-x-auto bg-gray-950 p-3 rounded">
              <code>{`// 入力に "' OR '1'='1" を入れられると全件取得される
const sql = "SELECT * FROM users WHERE name = '" + input + "'";
db.query(sql);`}</code>
            </pre>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-emerald-500/40">
            <h3 className="font-semibold text-emerald-400 mb-2">安全な例（パラメータ化クエリ）</h3>
            <pre className="text-xs text-gray-300 overflow-x-auto bg-gray-950 p-3 rounded">
              <code>{`// SQL構造とパラメータ値を分離して渡す
const sql = "SELECT * FROM users WHERE name = $1";
db.query(sql, [input]);`}</code>
            </pre>
          </div>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">
          対策の基本は、ORMやDBドライバの<strong className="text-red-400">パラメータ化クエリ（プリペアドステートメント）</strong>を徹底することです。
          どうしても動的なテーブル名やソート列が必要な場合は、許可された値のリスト（ホワイトリスト）と照合した値のみを使います。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">クロスサイトスクリプティング（XSS）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-red-400">XSS（Cross-Site Scripting）</strong>は、攻撃者が仕込んだ悪意あるJavaScriptが、
          被害者のブラウザ上で正規サイトの権限のまま実行されてしまう脆弱性です。
          Cookieやトークンの窃取、偽フォームの表示による認証情報の盗聴、なりすまし操作などが可能になります。
        </p>
        <div className="space-y-3 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">代表的な対策</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; <strong className="text-red-400">出力時の適切なエスケープ</strong>：HTML表示時に <code className="text-red-300">&lt;</code> や <code className="text-red-300">&gt;</code>、引用符を文字参照へ変換する（ReactやVueの通常バインディングは自動で実施）</li>
              <li>&#8226; <strong className="text-red-400">危険なAPIを避ける</strong>：<code className="text-red-300">dangerouslySetInnerHTML</code> や <code className="text-red-300">innerHTML</code> に未サニタイズの入力を渡さない</li>
              <li>&#8226; <strong className="text-red-400">URLスキームの検証</strong>：リンク先URLに <code className="text-red-300">javascript:</code> スキームを許さず、<code className="text-red-300">http:</code> / <code className="text-red-300">https:</code> のみ許可する</li>
              <li>&#8226; <strong className="text-red-400">CSP（Content Security Policy）</strong>：HTTPヘッダでスクリプトの実行元を制限し、万が一の際の被害を抑える</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">クロスサイトリクエストフォージェリ（CSRF）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-red-400">CSRF（Cross-Site Request Forgery）</strong>は、
          ログイン済みのユーザーが罠サイトを閲覧した際に、ブラウザが自動的にCookieを送信する性質を悪用し、
          本人の意図しないリクエスト（パスワード変更、送金、退会など）を送信させる攻撃です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">主な対策</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; <strong className="text-red-400">CSRFトークン</strong>：サーバーが発行した推測不能なトークンをフォームやヘッダに含め、サーバー側で検証する</li>
              <li>&#8226; <strong className="text-red-400">SameSite Cookie属性</strong>：<code className="text-red-300">SameSite=Lax</code> または <code className="text-red-300">Strict</code> を設定し、他サイトからのリクエストでCookieを送らないようにする</li>
              <li>&#8226; <strong className="text-red-400">状態変更にGETを使わない</strong>：更新・削除はPOST/PUT/DELETEで行う</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">他にも押さえたいOWASP項目</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; <strong className="text-red-400">SSRF</strong>：サーバーから内部ネットワークやクラウドメタデータへ不正リクエストを送らせる攻撃</li>
              <li>&#8226; <strong className="text-red-400">セキュリティ設定ミス</strong>：デバッグモード有効のまま本番公開、過剰なCORS許可（<code className="text-red-300">*</code>）など</li>
              <li>&#8226; <strong className="text-red-400">アクセス制御の不備</strong>：認可チェック漏れによる他者データ閲覧・改ざん</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-red-500/10 border border-red-500/30">
        <h2 className="text-xl font-bold text-red-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; SQLインジェクションは<strong className="text-red-400">パラメータ化クエリ</strong>でSQL構造とデータを分離して防ぐ</li>
          <li>&#8226; XSSは<strong className="text-red-400">出力時の適切なエスケープ</strong>・危険なHTML挿入APIの回避・CSPで多層防御する</li>
          <li>&#8226; CSRFは<strong className="text-red-400">CSRFトークン</strong>と<strong className="text-red-400">SameSite Cookie属性</strong>で他サイトからの勝手な送信を防ぐ</li>
          <li>&#8226; フレームワークの標準防御機構を正しく使い、安易に無効化しないことが実務での鉄則</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "XSS（クロスサイトスクリプティング）とCSRF（クロスサイトリクエストフォージェリ）の攻撃の仕組みの違いとして正しいものはどれか？",
            options: [
              "XSSはデータベースを直接破壊し、CSRFはサーバーのCPUを枯渇させる",
              "XSSは被害者のブラウザ上で悪意あるスクリプトを実行させ、CSRFはログイン状態のCookieを悪用して意図しないリクエストを送信させる",
              "XSSはHTTPS通信でのみ発生し、CSRFはHTTP通信でのみ発生する",
              "どちらもSQL文の文字列結合が原因で発生する",
            ],
            answer: 1,
            explanation: "XSSはサイトに悪意あるスクリプトを埋め込んで実行させる攻撃、CSRFはブラウザのCookie自動送信を悪用して正規ユーザーになりすましたリクエストを送らせる攻撃です。",
          },
          {
            question: "ReactやVueなどのフロントエンド開発において、XSSリスクを高めてしまう実装はどれか？",
            options: [
              "通常のテンプレート構文（{userInput}など）でテキストを表示する",
              "ユーザーが入力したHTML文字列をサニタイズせずに dangerouslySetInnerHTML や innerHTML に渡す",
              "Content-Security-Policy（CSP）ヘッダを設定する",
              "リンク先URLが https:// で始まるかを検証してから href に設定する",
            ],
            answer: 1,
            explanation: "フレームワークは通常のテキスト描画では自動エスケープを行いますが、dangerouslySetInnerHTMLやinnerHTMLは生HTMLをそのままDOMに挿入するため、未サニタイズの入力を渡すとXSSに直結します。",
          },
          {
            question: "CSRF対策として有効な組み合わせはどれか？",
            options: [
              "エラーログを詳細に出力する ＋ パスワードを長くする",
              "CSRFトークンの検証 ＋ CookieへのSameSite属性設定",
              "SQLのパラメータ化クエリ ＋ DBの暗号化",
              "すべての状態変更APIをGETメソッドに統一する",
            ],
            answer: 1,
            explanation: "CSRFトークンによるリクエスト元の正当性検証と、SameSite=Lax/Strict属性によるクロスサイトCookie送信の抑制がCSRFの王道対策です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="security" lessonId="web-vulnerabilities" color="red" />
      <LessonNav lessons={lessons} currentId="web-vulnerabilities" basePath="/learn/security" color="red" />
    </div>
  );
}
