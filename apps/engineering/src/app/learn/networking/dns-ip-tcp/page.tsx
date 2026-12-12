import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("networking");

export default function DnsIpTcpLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">ネットワーク・Web基礎 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">IP・DNS・TCP/UDPの基礎</h1>
        <p className="text-gray-400">ドメインからIPアドレスを引くDNS、信頼性重視のTCPと速度重視のUDP、ポート番号の役割を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">IPアドレスとネットワークの住所</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          インターネット上でデータを届けるには、送り先を特定する「住所」が必要です。
          それが<strong className="text-blue-400">IPアドレス</strong>です。
          現在は32ビットの<strong className="text-blue-400">IPv4</strong>（例: <code className="text-blue-300">192.168.1.10</code>）と、
          枯渇対策として作られた128ビットの<strong className="text-blue-400">IPv6</strong>（例: <code className="text-blue-300">2001:db8::1</code>）が使われています。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">グローバルIPアドレス</h3>
            <p className="text-sm text-gray-300">
              インターネット上で一意に割り当てられる住所。Webサーバーやクラウドの公開エンドポイントに付与され、世界中から到達できます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">プライベートIPアドレス</h3>
            <p className="text-sm text-gray-300">
              自宅LANや社内ネットワーク、AWSのVPC内など閉じた空間で使う住所（<code className="text-blue-300">10.0.0.0/8</code> や <code className="text-blue-300">192.168.0.0/16</code> など）。
              なお <code className="text-blue-300">127.0.0.1</code>（localhost）は自分自身を指します。
            </p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed text-sm">
          クラウド設計でよく見る <code className="text-blue-300">/24</code> などの表記は<strong className="text-blue-400">CIDR（サブネットマスク）</strong>と呼ばれ、
          「先頭何ビットがネットワーク部か」を表します（例: <code className="text-blue-300">192.168.1.0/24</code> は末尾の1〜254を端末に割り当て可能）。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">DNS：ドメイン名からIPアドレスを引く仕組み</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          人間が数字の羅列であるIPアドレスを覚えるのは困難です。そこで <code className="text-blue-300">example.com</code> のような
          ドメイン名をIPアドレスへ変換（<strong className="text-blue-400">名前解決</strong>）してくれるのが
          <strong className="text-blue-400">DNS（Domain Name System）</strong>です。インターネットの電話帳に例えられます。
        </p>
        <div className="space-y-3 mb-4">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">キャッシュの確認</p>
              <p className="text-gray-400 text-sm">ブラウザやOSは過去の問い合わせ結果を一定時間（TTL）キャッシュしており、まずそこを確認する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">リゾルバ（フルサービスリゾルバ）へ問い合わせ</p>
              <p className="text-gray-400 text-sm">キャッシュにない場合、プロバイダや 8.8.8.8（Google Public DNS）などのリゾルバに解決を依頼する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">階層的な権威DNSサーバーへの問い合わせ</p>
              <p className="text-gray-400 text-sm">ルート（.） &#8594; TLD（.com） &#8594; ドメインの権威DNSサーバーへと順にたどり、最終的なIPアドレスを取得する</p>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-3 text-sm">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-blue-400 font-semibold">A / AAAAレコード：</span>
            <span className="text-gray-300">ドメインをIPv4(A)またはIPv6(AAAA)へ紐づける</span>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-blue-400 font-semibold">CNAMEレコード：</span>
            <span className="text-gray-300">別名（エイリアス）を別のドメイン名へ紐づける</span>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-blue-400 font-semibold">MXレコード：</span>
            <span className="text-gray-300">メールの配送先サーバーを指定する</span>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <span className="text-blue-400 font-semibold">TXTレコード：</span>
            <span className="text-gray-300">ドメイン所有確認やSPF/DKIMなどメール認証情報を置く</span>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">TCPとUDP：信頼性と速度のトレードオフ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          IPは「宛先までパケットを運ぶ」ことだけを担当し、途中でパケットが消えたり順番が入れ替わったりしても面倒を見ません。
          その上のトランスポート層で通信の品質を制御するのが<strong className="text-blue-400">TCP</strong>と<strong className="text-blue-400">UDP</strong>です。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">TCP（信頼性重視）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 通信前に<strong className="text-white">3ウェイハンドシェイク</strong>（SYN &#8594; SYN-ACK &#8594; ACK）で接続を確立</li>
              <li>&#8226; パケットの欠損検知・再送制御・順序保証を行う</li>
              <li>&#8226; 1文字でも欠けると困るWeb(HTTP/1.1, HTTP/2)・SSH・DB接続で利用</li>
              <li>&#8226; 制御の手間がある分、UDPよりオーバーヘッドが大きい</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-300 mb-2">UDP（速度・低遅延重視）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 事前の接続確立なし（コネクションレス）で即座に送信</li>
              <li>&#8226; 再送や順序保証をプロトコル側で行わない</li>
              <li>&#8226; 多少の欠損よりリアルタイム性が重要な音声通話・動画配信・オンラインゲーム・DNSで利用</li>
              <li>&#8226; HTTP/3（QUIC）はUDPの上に独自の高速な信頼性制御を実装している</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ポート番号：サーバー内のどのアプリに届けるか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          IPアドレスが「建物の住所」だとすれば、<strong className="text-blue-400">ポート番号</strong>は「部屋番号」です。
          1台のサーバーでWebサーバー・データベース・SSHなど複数のプログラムを同時に動かしていても、
          ポート番号（0〜65535）によって正しいアプリケーションへ通信を振り分けられます。
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm mb-4">
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-blue-400 font-bold">80 / 443</p>
            <p className="text-gray-300">HTTP（80）/ HTTPS（443）</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-blue-400 font-bold">22</p>
            <p className="text-gray-300">SSH（リモート接続）</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-blue-400 font-bold">53</p>
            <p className="text-gray-300">DNS（名前解決）</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-blue-400 font-bold">5432 / 3306</p>
            <p className="text-gray-300">PostgreSQL / MySQL</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-blue-400 font-bold">6379</p>
            <p className="text-gray-300">Redis（キャッシュ/KVS）</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
            <p className="text-blue-400 font-bold">3000 / 8080</p>
            <p className="text-gray-300">開発用ローカルサーバーで頻出</p>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">実務でよくあるトラブル</p>
          <p className="text-sm text-gray-300">
            「ローカルで <code className="text-yellow-300">EADDRINUSE</code> が出る」のは同じポートを別プロセスが使用中だから。
            「クラウドのDBにつながらない」のはファイアウォール（Security Group）で対象ポートが許可されていないケースが非常に多いです。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-xl font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; IPアドレスはネットワーク上の住所（グローバルIPとプライベートIPの区別が重要）</li>
          <li>&#8226; DNSはドメイン名からIPアドレスを解決し、A・CNAME・MX・TXTなどのレコードを使い分ける</li>
          <li>&#8226; TCPは3ウェイハンドシェイクと再送制御で<strong className="text-blue-400">信頼性</strong>を、UDPは軽量さで<strong className="text-blue-400">低遅延</strong>を実現する</li>
          <li>&#8226; ポート番号は同じサーバー内のどのアプリケーションに通信を届けるかを識別する</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "DNSレコードのうち、ドメイン名を別のドメイン名（エイリアス）に紐づけるために使われるものはどれか？",
            options: [
              "Aレコード",
              "CNAMEレコード",
              "MXレコード",
              "PTRレコード",
            ],
            answer: 1,
            explanation: "CNAMEレコードは www.example.com を example.cloudfront.net のように別のドメイン名へ転送・紐づけする際に使われます。IPv4への直接紐づけはAレコードです。",
          },
          {
            question: "TCP接続を確立する際の3ウェイハンドシェイクの正しい順序はどれか？",
            options: [
              "ACK → SYN → FIN",
              "SYN → SYN-ACK → ACK",
              "GET → OK → CLOSE",
              "SYN → ACK → SYN-ACK",
            ],
            answer: 1,
            explanation: "クライアントがSYNを送り、サーバーがSYN-ACKを返し、クライアントがACKを返す3回のやり取り（3ウェイハンドシェイク）で双方向のTCP接続が確立されます。",
          },
          {
            question: "HTTPSの標準ポート番号として正しいものはどれか？",
            options: [
              "22",
              "53",
              "80",
              "443",
            ],
            answer: 3,
            explanation: "HTTPSの標準ポートは443です。80はHTTP、22はSSH、53はDNSで使われます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="networking" lessonId="dns-ip-tcp" color="blue" />
      <LessonNav lessons={lessons} currentId="dns-ip-tcp" basePath="/learn/networking" color="blue" />
    </div>
  );
}
