import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("networking");

export default function ProxyCdnNatLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">ネットワーク・Web基礎 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">リバースプロキシ・CDN・NAT</h1>
        <p className="text-gray-400">Webサービスを支えるリバースプロキシ・CDNのキャッシュ配信・NATの役割を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">フォワードプロキシとリバースプロキシの違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          本番のWebサービスでは、ユーザーのリクエストがアプリケーションサーバー（Node.jsやRails、Goなど）に直接届くことはほとんどありません。
          その手前に<strong className="text-blue-400">リバースプロキシ</strong>（Nginx、Envoy、AWS ALBなど）を置いて中継させるのが定番構成です。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-300 mb-2">フォワードプロキシ（クライアント側の代理）</h3>
            <p className="text-sm text-gray-400">
              社内PCなどクライアント側の出口に立ち、外部サイトへのアクセスを代理する。アクセス制限やログ監査、キャッシュに使われる。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">リバースプロキシ（サーバー側の窓口）</h3>
            <p className="text-sm text-gray-300">
              Webサーバー群の入口に立ち、クライアントからのリクエストを受け取って裏側の複数サーバーへ振り分ける。
            </p>
          </div>
        </div>
        <h3 className="font-semibold text-white mb-2 text-sm">リバースプロキシが担う代表的な役割</h3>
        <div className="grid sm:grid-cols-2 gap-3 text-sm">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-blue-400 font-semibold">TLS終端（SSLオフロード）：</span>
            <span className="text-gray-300">HTTPSの復号を入口で一括処理し、アプリサーバーの負荷と証明書管理を減らす</span>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-blue-400 font-semibold">負荷分散（ロードバランシング）：</span>
            <span className="text-gray-300">複数台のアプリサーバーへ均等に振り分け、障害機を自動で切り離す</span>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-blue-400 font-semibold">ルーティング：</span>
            <span className="text-gray-300"><code className="text-blue-300">/api/*</code> はAPIサーバーへ、<code className="text-blue-300">/</code> はフロントへ、とパスやホストで振り分ける</span>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-blue-400 font-semibold">セキュリティ・圧縮：</span>
            <span className="text-gray-300">裏側サーバーのIP隠蔽、レート制限、gzip/Brotli圧縮を入口でまとめて行う</span>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">CDN：ユーザーに最も近い場所から高速配信する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-blue-400">CDN（Content Delivery Network）</strong>は、世界各地に分散配置された
          <strong className="text-blue-400">エッジサーバー</strong>に画像・CSS・JavaScript・動画・静的HTMLなどをキャッシュし、
          ユーザーに地理的に最も近い拠点から配信する仕組みです（Cloudflare、Amazon CloudFront、Fastlyなど）。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">表示の高速化</h3>
            <p className="text-sm text-gray-400">物理的な通信距離（RTT）が短くなり、特に海外ユーザーからの体感速度が大きく改善する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">オリジン負荷の軽減</h3>
            <p className="text-sm text-gray-400">キャッシュヒットした通信は元サーバー（オリジン）に届かないため、アクセス集中時も耐えやすい</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">DDoS防御・WAF</h3>
            <p className="text-sm text-gray-400">エッジで不正トラフィックを吸収・遮断し、オリジンサーバーを守る防波堤になる</p>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">キャッシュ設計の注意点</p>
          <p className="text-sm text-gray-300">
            個人情報を含むレスポンスを誤ってCDNにキャッシュすると、他人の画面に自分の情報が表示される重大インシデントにつながります。
            動的・個人情報ページには <code className="text-yellow-300">Cache-Control: private, no-store</code> を明示するのが鉄則です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">NAT：プライベートIPからインターネットへ出る仕組み</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          IPv4アドレスは世界中で数が限られているため、自宅のスマホやPC、クラウドのプライベートサブネット内のサーバーには
          <strong className="text-blue-400">プライベートIPアドレス</strong>が割り当てられます。
          しかしプライベートIPのままではインターネットと通信できません。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          そこで、ルーターやクラウドの<strong className="text-blue-400">NATゲートウェイ</strong>が送信元のプライベートIPをグローバルIPへ変換し、
          戻ってきた通信を元の端末へ届ける仕組みが<strong className="text-blue-400">NAT（Network Address Translation）</strong>です。
          特にポート番号も合わせて変換することで、1つのグローバルIPを複数端末で共有する仕組みを
          <strong className="text-blue-400">NAPT（IPマスカレード）</strong>と呼びます。
        </p>
        <div className="p-4 rounded-lg bg-gray-800 border border-gray-700 text-sm text-gray-300">
          <p className="font-semibold text-white mb-1">クラウド実務でのイメージ（AWS等）</p>
          <p>
            DBやアプリサーバーを外部から直接アクセスできない<strong className="text-blue-400">プライベートサブネット</strong>に配置しつつ、
            パッケージ更新や外部API呼び出しのため「外向きの通信だけ」許可したいときに<strong className="text-blue-400">NAT Gateway</strong>を使います。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">実務で知っておくべき X-Forwarded-For ヘッダ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          CDNやリバースプロキシを経由すると、裏側のアプリサーバーから見た「接続元のIPアドレス」はプロキシ自身のIPになってしまいます。
          これではアクセスログの分析やIP制限が正しく動きません。
        </p>
        <p className="text-gray-300 leading-relaxed text-sm">
          そのためプロキシは元のクライアントIPを <code className="text-blue-300">X-Forwarded-For</code>、元のプロトコル（https）を
          <code className="text-blue-300">X-Forwarded-Proto</code> ヘッダに書き込んで転送します。
          アプリのフレームワーク設定で「信頼するプロキシ（trust proxy）」を有効にするのはこのためです。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-xl font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; リバースプロキシはサーバーの入口で<strong className="text-blue-400">TLS終端・負荷分散・ルーティング</strong>を担う</li>
          <li>&#8226; CDNは世界中のエッジサーバーからキャッシュ配信し、高速化とオリジン負荷軽減・DDoS対策を実現する</li>
          <li>&#8226; NAT/NAPTはプライベートIPとグローバルIPを変換し、安全な外向き通信やIPv4アドレス節約を支える</li>
          <li>&#8226; プロキシ経由時は <code className="text-blue-300">X-Forwarded-For</code> / <code className="text-blue-300">X-Forwarded-Proto</code> で元の接続情報を引き継ぐ</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "リバースプロキシ（NginxやALBなど）の役割に含まれないものはどれか？",
            options: [
              "HTTPSのTLS終端（SSLオフロード）",
              "複数のバックエンドサーバーへの負荷分散",
              "URLパスに応じたバックエンドへのルーティング",
              "ブラウザ上でReactのコンポーネントを描画すること",
            ],
            answer: 3,
            explanation: "リバースプロキシはサーバー側の入口でTLS終端・負荷分散・ルーティング等を担当します。Reactの描画はブラウザ（またはSSRサーバー）の役割です。",
          },
          {
            question: "CDNのキャッシュ運用で、ログインユーザー固有の個人情報を含むAPIレスポンスに設定すべきCache-Controlはどれか？",
            options: [
              "public, max-age=86400",
              "private, no-store",
              "immutable",
              "s-maxage=3600",
            ],
            answer: 1,
            explanation: "private, no-store を指定することで、共有キャッシュ（CDN等）やブラウザへの保存を防ぎ、個人情報漏洩事故を防止します。",
          },
          {
            question: "クラウドのプライベートサブネット内にあるサーバーが、外部から直接アクセスされずにインターネット上の外部APIへ通信するために使う仕組みはどれか？",
            options: [
              "NAT（NATゲートウェイ）",
              "CORS",
              "SameSite属性",
              "DOMツリー",
            ],
            answer: 0,
            explanation: "NATゲートウェイを使うことで、プライベートIPを持つサーバーからの外向き通信をグローバルIPに変換しつつ、外部からの直接侵入を防げます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="networking" lessonId="proxy-cdn-nat" color="blue" />
      <LessonNav lessons={lessons} currentId="proxy-cdn-nat" basePath="/learn/networking" color="blue" />
    </div>
  );
}
