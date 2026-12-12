import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("networking");

export default function BrowserWebFlowLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">ネットワーク・Web基礎 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">ブラウザがWebページを表示するまで</h1>
        <p className="text-gray-400">URL入力からDNS解決・TCP/TLS接続・HTML/CSS/JS描画までの一連の通信と処理の流れを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">全体像：URL入力から画面表示までの6ステップ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「ブラウザにURLを入力してEnterを押してから、ページが表示されるまでに何が起きていますか？」は、
          エンジニアの技術面接でもよく聞かれる定番の質問です。Webの知識が一本の線としてつながるため、
          障害発生時に「どの段階で止まっているのか」を即座に見抜けるようになります。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">URLの解析</p>
              <p className="text-gray-400 text-sm">スキーム（https）、ホスト名（example.com）、ポート（省略時は443）、パス（/articles）に分解する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">DNS名前解決</p>
              <p className="text-gray-400 text-sm">キャッシュ &#8594; リゾルバ &#8594; 権威DNSサーバーの順でホスト名から接続先IPアドレスを取得する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">TCP接続とTLSハンドシェイク</p>
              <p className="text-gray-400 text-sm">3ウェイハンドシェイクでTCP接続を張り、HTTPSなら証明書検証と暗号鍵の共有を行う</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">4</span>
            <div>
              <p className="text-white font-semibold">HTTPリクエスト送信とレスポンス受信</p>
              <p className="text-gray-400 text-sm">GETリクエストを送り、サーバー（またはCDN）からHTMLのレスポンスを受け取る</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">5</span>
            <div>
              <p className="text-white font-semibold">HTML/CSS/JSの解析と追加リソース取得</p>
              <p className="text-gray-400 text-sm">HTMLを読み進めながら、参照されているCSS・JavaScript・画像・フォントを並列で追加取得する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold shrink-0">6</span>
            <div>
              <p className="text-white font-semibold">レンダリング（画面描画）</p>
              <p className="text-gray-400 text-sm">DOMとCSSOMからレンダーツリーを構築し、レイアウト計算とペイントを経て画面に表示する</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ブラウザのレンダリングパイプライン</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          HTMLが届いた後、ブラウザ内部では<strong className="text-blue-400">クリティカルレンダリングパス</strong>と呼ばれる工程を経てピクセルが画面に描かれます。
          この仕組みを知っていると、Webページの表示速度改善（パフォーマンスチューニング）の理由が腹落ちします。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">1. DOM &amp; CSSOMの構築</h3>
            <p className="text-sm text-gray-400">HTMLを解析してツリー構造のDOMを作り、CSSを解析してスタイル規則のツリーであるCSSOMを作る。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">2. レンダーツリーの生成</h3>
            <p className="text-sm text-gray-400">DOMとCSSOMを合成し、実際に画面に表示される要素だけのツリーを作る（<code className="text-blue-300">display: none</code> は除外）。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">3. レイアウト（リフロー）</h3>
            <p className="text-sm text-gray-400">各要素が画面上のどの位置に、どれだけの幅と高さで配置されるかを計算する。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">4. ペイント &amp; コンポジット</h3>
            <p className="text-sm text-gray-400">文字・色・枠線などをレイヤーごとに描画（ペイント）し、最後に重ね合わせて画面に表示する。</p>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">JavaScriptとレンダリングブロック</p>
          <p className="text-sm text-gray-300">
            通常の <code className="text-yellow-300">&lt;script&gt;</code> タグに出会うと、HTMLの解析が一時停止します。
            そのため実務では <code className="text-yellow-300">defer</code> 属性（HTML解析後に実行）や
            <code className="text-yellow-300">async</code> 属性（ダウンロード完了次第実行）を付けて初期表示を遅らせない工夫をします。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">SSRとCSR（SPA）で表示の流れはどう違うか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          現代のWebフロントエンドでは、HTMLをどこで組み立てるかによってネットワーク通信のパターンが変わります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-2">SSR（サーバーサイドレンダリング）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; サーバー側でデータを取得し、完成済みのHTMLを返す</li>
              <li>&#8226; ブラウザは最初のレスポンス到着直後から本文を表示できる</li>
              <li>&#8226; 初期表示が速くSEOにも有利（Next.js等で広く採用）</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-300 mb-2">CSR（クライアントサイドレンダリング）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 最初はほぼ空のHTMLとJavaScriptバンドルだけを返す</li>
              <li>&#8226; JS実行後にブラウザからAPIへ追加のHTTPリクエストを送りDOMを組み立てる</li>
              <li>&#8226; ページ遷移が滑らかだが、JSサイズが大きいと初期表示が遅くなりやすい</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">表示を速くするための基本視点（キャッシュと並列化）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          一連の流れを分解すると、「どこで時間がかかっているか」が見えるようになります。
          現場でよく効く代表的な高速化アプローチは次の3つです。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">ブラウザキャッシュ活用</h3>
            <p className="text-sm text-gray-400"><code className="text-blue-300">Cache-Control</code> や <code className="text-blue-300">ETag</code> により、2回目以降の通信量や待ち時間を大幅に削減する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">転送量の削減</h3>
            <p className="text-sm text-gray-400">gzip/Brotli圧縮、画像のWebP/AVIF化、不要なJSバンドルの分割でダウンロード時間を短くする</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">接続の再利用（HTTP/2・Keep-Alive）</h3>
            <p className="text-sm text-gray-400">1本のTCP/TLS接続を使い回し、複数リソースを同時にやり取りしてハンドシェイク回数を減らす</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-xl font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; URL入力後は <strong className="text-blue-400">URL解析 &#8594; DNS解決 &#8594; TCP/TLS &#8594; HTTP &#8594; 解析・描画</strong> の順で処理が進む</li>
          <li>&#8226; ブラウザはDOMとCSSOMからレンダーツリーを作り、レイアウト &#8594; ペイントの順で画面を描く</li>
          <li>&#8226; <code className="text-blue-300">&lt;script&gt;</code> はHTML解析をブロックしうるため、<code className="text-blue-300">defer</code>/<code className="text-blue-300">async</code> の使い分けが重要</li>
          <li>&#8226; 流れを知っていれば「遅い原因がDNSか、サーバー処理(TTFB)か、画像サイズか、JS実行か」を切り分けられる</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "ブラウザが画面を描画する際に構築する「レンダーツリー」の説明として正しいものはどれか？",
            options: [
              "DNSサーバーの階層構造を表すツリー",
              "DOMとCSSOMを合成し、実際に画面へ表示される要素だけを集めたツリー",
              "JavaScriptの関数呼び出し履歴を表すツリー",
              "サーバーのディレクトリ構造を表すツリー",
            ],
            answer: 1,
            explanation: "レンダーツリーはDOMとCSSOMを組み合わせて作られ、display: none など非表示の要素を除いた「描画対象」のツリーです。",
          },
          {
            question: "HTMLの解析を止めずにJavaScriptをバックグラウンドで読み込み、HTML解析完了後に記述順で実行するscript属性はどれか？",
            options: [
              "defer",
              "blocking",
              "sync",
              "preload",
            ],
            answer: 0,
            explanation: "defer属性を付けるとHTML解析をブロックせずに並列ダウンロードされ、DOM構築が終わってから記述順に実行されます。",
          },
          {
            question: "サーバーから最初のHTMLを受け取った直後はほぼ空で、JavaScript実行後にAPIからデータを取得して画面を組み立てる方式はどれか？",
            options: [
              "DNS（Domain Name System）",
              "TLS（Transport Layer Security）",
              "CSR（クライアントサイドレンダリング）",
              "NAT（Network Address Translation）",
            ],
            answer: 2,
            explanation: "CSR（Client-Side Rendering）はブラウザ側でJavaScriptを実行してDOMを生成する方式です。サーバー側でHTMLを完成させて返すのがSSRです。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="networking" lessonId="browser-web-flow" color="blue" />
      <LessonNav lessons={lessons} currentId="browser-web-flow" basePath="/learn/networking" color="blue" />
    </div>
  );
}
