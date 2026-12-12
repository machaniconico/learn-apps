import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("networking");

export default function NetworkDebuggingLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">ネットワーク・Web基礎 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">ネットワークのトラブルシュート</h1>
        <p className="text-gray-400">DevTools・curl・dig/nslookupを使った通信エラー・CORS・タイムアウトの切り分け手順を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">切り分けの基本原則：通信のレイヤーを下から順に疑う</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「画面にデータが出ない」「APIにつながらない」という障害に直面したとき、闇雲にコードを書き換えてはいけません。
          レッスン1〜5で学んだ通信の順序に沿って<strong className="text-blue-400">どの層で止まっているか</strong>を切り分けることで、
          原因を数分で特定できるようになります。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">DNS解決できるか？（名前解決の層）</p>
              <p className="text-gray-400 text-sm">ドメイン名が正しいIPアドレスに変換されているか。<code className="text-blue-300">ERR_NAME_NOT_RESOLVED</code> や <code className="text-blue-300">NXDOMAIN</code> ならDNS設定やスペルミス</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">TCP接続・TLSハンドシェイクが通るか？（到達性・暗号化の層）</p>
              <p className="text-gray-400 text-sm"><code className="text-blue-300">Connection refused</code> は対象ポートでアプリ未起動、<code className="text-blue-300">Timeout</code> はファイアウォール遮断や経路問題、証明書期限切れはTLSエラー</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">HTTPレスポンスはどう返っているか？（アプリケーションの層）</p>
              <p className="text-gray-400 text-sm">ステータスコード（4xx/5xx）・レスポンスボディ・ヘッダ（Set-CookieやCache-Control）を確認する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">4</span>
            <div>
              <p className="text-white font-semibold">ブラウザ固有の制約に引っかかっていないか？（クライアントの層）</p>
              <p className="text-gray-400 text-sm">curlでは成功するのにブラウザだけ失敗するなら、CORS・SameSite Cookie・Mixed Content（HTTPS内からのHTTP呼び出し）を疑う</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ブラウザ DevTools の Network タブ実践チェック</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          フロントエンドやAPI連携の調査では、Chrome/Edge/Firefoxの<strong className="text-blue-400">DevTools（Networkタブ）</strong>が最強の武器になります。
          エラーが出たら次の4箇所を必ず確認しましょう。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">Headers（ヘッダ）</h3>
            <p className="text-sm text-gray-400">Request URL、メソッド、ステータスコード、Request/Responseのヘッダ（Authorization, Origin, Access-Control-Allow-Origin等）を確認。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">Payload / Response</h3>
            <p className="text-sm text-gray-400">実際に送ったJSONのキー名や型が仕様通りか、サーバーが返したエラーメッセージ本文にヒントがないかを確認。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">Timing（通信の内訳）</h3>
            <p className="text-sm text-gray-400">DNS Lookup・Initial connection・SSL・Waiting (TTFB)・Content Downloadのどこで時間がかかっているかを可視化。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">Copy as cURL</h3>
            <p className="text-sm text-gray-400">リクエストを右クリックして「Copy as cURL」すれば、同じヘッダ・Cookie付きのリクエストをターミナルで即再現・共有できる。</p>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">調査のコツ</p>
          <p className="text-sm text-gray-300">
            リダイレクトや画面遷移でログが消えてしまう場合は、Networkタブ上部の
            <strong className="text-white">「Preserve log（ログを保持）」</strong>と
            <strong className="text-white">「Disable cache（キャッシュ無効化）」</strong>にチェックを入れて再現します。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">CLIツール（curl・dig/nslookup）で事実を確認する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ブラウザのキャッシュや拡張機能・CORSの影響を排除して「サーバーとネットワークの純粋な挙動」を確かめるには、
          ターミナルからコマンドを打つのが確実です。
        </p>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">curl：HTTP/TLS通信の詳細を確認する</h3>
            <pre className="text-xs text-gray-300 overflow-x-auto leading-relaxed">
              <code>{`# 接続・TLS証明書・リクエスト/レスポンスヘッダをすべて表示 (-v)
curl -v https://api.example.com/health

# レスポンスヘッダだけ確認 (-I) / リダイレクトを追跡 (-L)
curl -IL https://example.com

# JSONをPOSTしてステータスコードと応答を確認
curl -i -X POST https://api.example.com/users \\
  -H "Content-Type: application/json" \\
  -d '{"name": "Hanako"}'`}</code>
            </pre>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">dig / nslookup：DNSの名前解決を確認する</h3>
            <pre className="text-xs text-gray-300 overflow-x-auto leading-relaxed">
              <code>{`# Aレコードの解決結果とTTLを確認
dig example.com A

# CNAMEやTXTレコードを確認（+shortで結果のみ表示）
dig +short www.example.com CNAME

# 特定のDNSサーバー(8.8.8.8)に直接問い合わせて伝播状況を確認
dig @8.8.8.8 example.com A

# Windowsでも使える基本確認
nslookup example.com`}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">現場で頻出する症状別チェックリスト</h2>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">CORSエラーが出る</h3>
            <p className="text-gray-400">
              OPTIONS（プリフライト）のステータスが200/204か確認。Responseヘッダの <code className="text-blue-300">Access-Control-Allow-Origin</code> が
              リクエストの <code className="text-blue-300">Origin</code> と完全一致しているかを見る。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">502 Bad Gateway / 504 Gateway Timeout</h3>
            <p className="text-gray-400">
              リバースプロキシ（ALBやNginx）は生きているが、裏側のアプリサーバーが落ちている（502）か、処理が重すぎて応答が間に合っていない（504）。アプリログとDB負荷を確認。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">ログインしたのにすぐログアウトされる</h3>
            <p className="text-gray-400">
              DevToolsのApplicationタブでCookieが保存されているか確認。<code className="text-blue-300">Secure</code> 属性付きCookieをHTTPのローカル環境で弾いていたり、
              <code className="text-blue-300">SameSite</code> や <code className="text-blue-300">Domain</code> 設定ミスが多い。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">DNS切替後につながったりつながらなかったりする</h3>
            <p className="text-gray-400">
              古いDNSレコードのTTLキャッシュが残っている典型例。<code className="text-blue-300">dig @8.8.8.8</code> 等で権威・公開リゾルバの応答と残りTTLを確認する。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-xl font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 通信エラーは <strong className="text-blue-400">DNS &#8594; TCP/TLS &#8594; HTTP &#8594; ブラウザ制約</strong> の順に切り分ける</li>
          <li>&#8226; DevToolsのNetworkタブでは Headers・Payload/Response・Timing と「Preserve log」を活用する</li>
          <li>&#8226; <code className="text-blue-300">curl -v</code> でブラウザの影響を外した純粋な通信を、<code className="text-blue-300">dig</code> でDNSレコードとTTLを確認できる</li>
          <li>&#8226; 502/504はプロキシと裏側アプリの境界、CORSはブラウザとAPIのヘッダ不一致、という構造を知っていれば迷わない</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "ターミナルで curl -v を実行すると正常に200 OKが返るのに、ブラウザからfetchすると失敗する。最も優先して疑うべき原因はどれか？",
            options: [
              "サーバーのDNSレコードが存在しない",
              "CORS設定やSameSite Cookieなどブラウザ固有のセキュリティ制約",
              "サーバーのポート443が閉じている",
              "サーバーのハードディスクが故障している",
            ],
            answer: 1,
            explanation: "curlで200 OKが返る時点でDNS・TCP/TLS・サーバー応答までは正常です。ブラウザだけで失敗する場合はCORSやCookie属性などブラウザ側の制約を疑います。",
          },
          {
            question: "Webアプリへアクセスした際に「504 Gateway Timeout」が返ってきた場合、起きている状況として最も可能性が高いものはどれか？",
            options: [
              "DNSのドメイン名がスペルミスしている",
              "リバースプロキシ/ロードバランサーが裏側のアプリサーバーからの応答を待ったがタイムアウトした",
              "クライアントのJavaScriptに構文エラーがある",
              "CSSファイルが見つからない",
            ],
            answer: 1,
            explanation: "504 Gateway Timeoutは、ゲートウェイ（プロキシやロードバランサー）が上流サーバーからの応答を規定時間内に受け取れなかったときに返されます。",
          },
          {
            question: "ドメインのAレコードやCNAMEレコード、TTLの値をコマンドラインから詳しく調べるために使う代表的なツールはどれか？",
            options: [
              "dig（またはnslookup）",
              "chmod",
              "grep",
              "git status",
            ],
            answer: 0,
            explanation: "digやnslookupはDNSサーバーへ直接問い合わせて、A・CNAME・MX・TXTレコードやTTLを確認するためのネットワーク診断ツールです。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="networking" lessonId="network-debugging" color="blue" />
      <LessonNav lessons={lessons} currentId="network-debugging" basePath="/learn/networking" color="blue" />
    </div>
  );
}
