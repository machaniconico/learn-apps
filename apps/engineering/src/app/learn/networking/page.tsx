import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("networking");

const quizQuestions: QuizQuestion[] = [
  {
    question: "HTTPのステータスコードのうち、クライアント側のリクエストに問題があることを示す区分はどれか？",
    options: [
      "2xx（例: 200 OK）",
      "3xx（例: 301 Moved Permanently）",
      "4xx（例: 400 Bad Request, 404 Not Found）",
      "5xx（例: 500 Internal Server Error）",
    ],
    answer: 2,
    explanation: "4xx系は認証エラー(401)や権限不足(403)、リソース未検出(404)など、クライアント側のリクエストに起因するエラーを示します。5xx系はサーバー側のエラーです。",
  },
  {
    question: "HTTPSで通信を保護するために利用されるTLSの役割として、最も適切なものはどれか？",
    options: [
      "通信内容の暗号化・改ざん検知・通信相手の身元確認（認証）を行う",
      "DNSの名前解決を省略して直接サーバーへ接続する",
      "HTMLやCSSの描画速度を自動的に2倍にする",
      "サーバーのIPアドレスを隠して匿名化する",
    ],
    answer: 0,
    explanation: "TLS（Transport Layer Security）は、暗号化による盗聴防止、MAC等による改ざん検知、サーバー証明書によるなりすまし防止の3つを実現します。",
  },
  {
    question: "DNS（Domain Name System）の主な役割は何か？",
    options: [
      "WebページのHTMLをブラウザで描画する",
      "人間が読みやすいドメイン名を、通信に必要なIPアドレスに変換する",
      "通信パケットを暗号化して盗聴を防ぐ",
      "ログイン状態をブラウザに保存する",
    ],
    answer: 1,
    explanation: "DNSは example.com のようなドメイン名を 93.184.216.34 のようなIPアドレスへ変換（名前解決）する仕組みです。",
  },
  {
    question: "TCPとUDPの違いを正しく説明しているものはどれか？",
    options: [
      "TCPはコネクションレスで高速、UDPは再送制御があり確実",
      "TCPはWebでは使われず、UDPだけがHTTP/1.1で使われる",
      "TCPは到達確認や再送制御で信頼性を重視し、UDPはオーバーヘッドを抑えて速度・リアルタイム性を重視する",
      "TCPはIPv4専用、UDPはIPv6専用のプロトコルである",
    ],
    answer: 2,
    explanation: "TCPは3ウェイハンドシェイクや再送制御により順序保証・信頼性を確保します。UDPは確認応答を省くことで低遅延を実現し、動画配信やオンラインゲーム、DNSなどで使われます。",
  },
  {
    question: "ブラウザにURLを入力してからページが表示されるまでの順序として正しいものはどれか？",
    options: [
      "HTML描画 → DNS解決 → TCP/TLS接続 → HTTPリクエスト送信",
      "DNS解決 → TCP/TLS接続 → HTTPリクエスト送信 → レスポンス受信・HTML/CSS/JS描画",
      "HTTPリクエスト送信 → DNS解決 → HTML描画 → TCP接続",
      "TLS接続 → HTML描画 → HTTPリクエスト送信 → DNS解決",
    ],
    answer: 1,
    explanation: "まずDNSで接続先IPアドレスを調べ、TCP接続とTLSハンドシェイクを確立してからHTTPリクエストを送信し、返ってきたHTML/CSS/JSを解析して画面を描画します。",
  },
  {
    question: "セッションCookieに付与する属性のうち、JavaScript（document.cookie）からの読み取りを防ぎXSS被害を軽減するものはどれか？",
    options: [
      "HttpOnly",
      "Max-Age",
      "Path",
      "Domain",
    ],
    answer: 0,
    explanation: "HttpOnly属性を付けるとJavaScriptからCookieにアクセスできなくなり、XSS攻撃でセッションIDが盗まれるリスクを大きく減らせます。",
  },
  {
    question: "CDN（Content Delivery Network）を導入する主な目的はどれか？",
    options: [
      "データベースのSQLクエリを自動生成する",
      "ユーザーに地理的に近いエッジサーバーから静的コンテンツ等をキャッシュ配信し、高速化とオリジン負荷軽減を図る",
      "開発者のローカルPCにプライベートIPアドレスを割り当てる",
      "CORSの制約をすべて無効化する",
    ],
    answer: 1,
    explanation: "CDNは世界各地のエッジサーバーに画像・JS・CSSなどをキャッシュして配信することで、レイテンシを削減しオリジンサーバーへの負荷集中を防ぎます。",
  },
  {
    question: "フロントエンドからAPIを呼んだ際にブラウザのDevToolsでCORSエラーが出た場合、原因の切り分けとして最も適切な初動はどれか？",
    options: [
      "DNSサーバーを再起動する",
      "NetworkタブでリクエストのOriginヘッダとレスポンスのAccess-Control-Allow-Originヘッダ、プリフライト(OPTIONS)の結果を確認する",
      "ブラウザのフォント設定を変更する",
      "ローカルPCのIPアドレスを手動で書き換える",
    ],
    answer: 1,
    explanation: "CORSはブラウザがレスポンスヘッダを検証してブロックする仕組みです。DevToolsのNetworkタブでOrigin・Access-Control-Allow-Origin・OPTIONSリクエストのステータスを確認するのが鉄則です。",
  },
];

export default function NetworkingCategoryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-blue-400 mb-2">ネットワーク・Web基礎</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="beginner" />
          <span className="text-gray-500 text-sm">6レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          Webアプリケーションが「なぜ動くのか」「なぜつながらないのか」を理解するためのネットワーク基礎を学びます。
          HTTP/HTTPS、IP・DNS・TCP/UDP、ブラウザの描画プロセス、Cookie・セッション・CORS、
          リバースプロキシ・CDN・NAT、そして現場で役立つトラブルシュート手順まで、実務に直結する知識を体系的に身につけましょう。
        </p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId="networking" totalLessons={6} color="blue" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/networking" color="blue" />
      </section>

      <section className="mb-12 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このカテゴリで学ぶこと</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          フロントエンド・バックエンド・インフラのどの領域であっても、Web開発はすべてネットワーク通信の上に成り立っています。
          「APIが403で弾かれた」「CORSエラーが出る」「本番環境だけタイムアウトする」といった実務の課題は、
          <strong className="text-blue-400">通信の仕組みをレイヤーごとにイメージできる</strong>だけで解決スピードが劇的に変わります。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#127760;</div>
            <h3 className="font-semibold text-white mb-1">Web通信の土台を理解する</h3>
            <p className="text-sm text-gray-400">HTTP/HTTPS・DNS・IP・TCP/UDPの役割とブラウザ表示までの流れをつかむ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128274;</div>
            <h3 className="font-semibold text-white mb-1">Webアプリの仕組みを知る</h3>
            <p className="text-sm text-gray-400">Cookie・セッション・CORSやリバースプロキシ・CDNの働きを実務目線で学ぶ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128269;</div>
            <h3 className="font-semibold text-white mb-1">障害を自力で切り分ける</h3>
            <p className="text-sm text-gray-400">DevTools・curl・digを使いこなし、通信エラーの原因を論理的に特定する</p>
          </div>
        </div>
      </section>

      <Quiz questions={quizQuestions} color="blue" />
    </div>
  );
}
