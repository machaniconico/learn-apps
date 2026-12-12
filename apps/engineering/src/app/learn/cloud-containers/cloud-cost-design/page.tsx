import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("cloud-containers");

export default function CloudCostDesignLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-indigo-500/20 text-indigo-400 text-xs font-semibold px-2 py-1 rounded">コンテナ・クラウド基礎 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">クラウドのコスト意識とリソース設計</h1>
        <p className="text-gray-400">従量課金モデルの仕組み、オートスケール・不要リソース削除・予算アラートなどコスト管理を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">従量課金モデルの仕組みと4つの課金軸</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          クラウドは初期投資を抑えられる反面、<strong className="text-indigo-400">使ったリソースの量と時間に応じて課金される従量課金（Pay-as-you-go）</strong>が基本です。
          設計や運用のちょっとした不注意が、そのまま月額コストの急増に直結します。
          まずは「何にお金がかかるのか」を4つの軸で把握しておきましょう。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-1">1. コンピュート（CPU・メモリ・稼働時間）</h3>
            <p className="text-sm text-gray-400">仮想サーバー・コンテナ・DBインスタンスのスペックと起動時間、またはサーバーレス関数の実行回数と実行時間。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-1">2. ストレージ（容量・IOPS・スナップショット）</h3>
            <p className="text-sm text-gray-400">オブジェクトストレージやディスク容量、自動取得され続けるバックアップ・スナップショット、ログの長期保存容量。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-1">3. ネットワーク転送量（Egress / NAT）</h3>
            <p className="text-sm text-gray-400">クラウドから外部インターネットへのデータ送信（アウトバウンド通信）や、リージョン間転送・NATゲートウェイ経由の通信量。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-1">4. マネージド機能・監視・リクエスト数</h3>
            <p className="text-sm text-gray-400">ロードバランサーの稼働時間、API呼び出し回数、ログ取り込み量やカスタムメトリクス数など。</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">現場で起きがちなコスト膨張の罠</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          クラウド利用料が想定以上に跳ね上がるケースには、典型的なパターンがあります。
        </p>
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-rose-400 mb-1">消し忘れ・放置リソース（ゾンビリソース）</h3>
            <p className="text-sm text-gray-300">
              検証用に立ち上げた大型DB、使われなくなったロードバランサー、インスタンス削除後に残ったディスクや固定IP、古いスナップショットなどが静かに課金され続けます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-rose-400 mb-1">無限ループ・リトライ暴走・ログ大量出力</h3>
            <p className="text-sm text-gray-300">
              サーバーレス関数がエラーで再帰実行し続けたり、デバッグログを本番で大量出力したりすると、一晩で数万〜数十万円の課金が発生することがあります。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-rose-400 mb-1">データ転送量（Egress）の見落とし</h3>
            <p className="text-sm text-gray-300">
              画像や動画ファイルをCDNを挟まず直接クラウドから配信すると、アウトバウンド転送量で想定外の高額請求になりやすいです。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コストを抑えるリソース設計の基本</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          性能や可用性を保ちながら無駄な出費を抑えるには、設計段階から次の仕組みを組み込みます。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">オートスケーリングと上限設定</h3>
            <p className="text-sm text-gray-400">
              アクセス増加時に自動で台数を増やし、夜間など閑散時は最小台数まで減らします。
              同時に<strong className="text-indigo-400">最大台数（上限）</strong>も必ず設定し、攻撃やバグによる無制限なスケールを防ぎます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">環境のメリハリと夜間停止</h3>
            <p className="text-sm text-gray-400">
              開発・検証環境は本番より小さいスペックにし、業務時間外や休日は自動停止するだけでも稼働コストを約60〜70%削減できます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">ライフサイクル設定とCDN活用</h3>
            <p className="text-sm text-gray-400">
              ログや古いバックアップには保持期限（TTL）や低コストストレージ層への自動移行を設定します。
              静的ファイル配信にはCDNを挟んでオリジンからの転送量を抑えます。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">ライトサイジングと長期割引</h3>
            <p className="text-sm text-gray-400">
              CPU使用率が常に5%のサーバーは過剰スペックです。実測値を見て適正サイズに見直し、
              24時間動き続ける安定した基盤にはリザーブドやSavings Plans等の長期割引を検討します。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">予算アラート・タグ付けと可視化の習慣</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コスト管理で最も大切なのは「<strong className="text-indigo-400">月末の請求書を見て初めて気づく状態を作らないこと</strong>」です。
          アカウント作成直後から次の3つを習慣化しましょう。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">予算アラート（Billing Alert / Budgets）</p>
              <p className="text-gray-400 text-sm">月額予算の50%・80%・100%や予測超過のタイミングでSlackやメールへ自動通知させ、異常を数日以内に検知します。</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">コスト配分タグの徹底</p>
              <p className="text-gray-400 text-sm"><code className="text-indigo-400">Environment=staging</code>、<code className="text-indigo-400">Service=billing</code> のように全リソースへタグをIaCで統一付与し、「どの機能・環境がいくらかかっているか」を可視化します。</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">定期的な棚卸し（FinOpsの視点）</p>
              <p className="text-gray-400 text-sm">月に一度はコストダッシュボードをチームで確認し、急増したサービスや未使用リソースを整理します。コストも性能・セキュリティと同じ設計品質の一部です。</p>
            </div>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 mt-4">
          <p className="text-sm text-yellow-400 font-semibold mb-1">個人学習でも最初にやること</p>
          <p className="text-sm text-gray-300">
            個人でクラウドを触り始めるときも、リソースを作る前に必ず「予算アラート」と「MFA（多要素認証）」を設定しましょう。
            無料枠を超えた場合や不正利用が起きた場合でも、早期に気づいて被害を最小限に抑えられます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
        <h2 className="text-xl font-bold text-indigo-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; クラウドは<strong className="text-indigo-400">従量課金</strong>。コンピュート・ストレージ・ネットワーク転送量・マネージド機能の4軸で課金される</li>
          <li>&#8226; 消し忘れリソース、ログ大量出力、サーバーレスの暴走、CDNなしの配信が代表的なコスト膨張原因</li>
          <li>&#8226; オートスケール（上限設定付き）・開発環境の夜間停止・ログ保持期限設定で無駄を抑える</li>
          <li>&#8226; <strong className="text-indigo-400">予算アラートとタグ付け</strong>を導入し、請求書が来る前に異常を検知できる体制を作る</li>
        </ul>
      </section>

      <Quiz
        color="indigo"
        questions={[
          {
            question: "クラウドのオートスケーリングを設定する際に「最大インスタンス数（上限）」も併せて指定すべき理由はどれか？",
            options: [
              "上限を設定しないとオートスケール自体が動作しないから",
              "DoS攻撃やアプリのバグなどで負荷が異常上昇した際、無制限に台数が増えて高額請求が発生するのを防ぐため",
              "上限を設定するとネットワーク転送量が無料になるから",
              "データベースのテーブル数を制限するため",
            ],
            answer: 1,
            explanation: "上限を設けずにオートスケールさせると、攻撃や無限リトライなどの異常時に際限なくリソースが増えて想定外の高額課金につながります。",
          },
          {
            question: "クラウドのコスト可視化と異常検知のために、アカウント作成直後から優先的に設定すべき対策はどれか？",
            options: [
              "すべてのリソースを常に最大スペックで固定する",
              "予算アラート(Billing Alert)の設定と、環境・サービス別のタグ付けルール整備",
              "ログ出力を本番環境ですべて無効化する",
              "開発環境を本番とまったく同じマルチリージョン構成で24時間稼働させる",
            ],
            answer: 1,
            explanation: "予算アラートで異常な課金増加を早期検知し、タグ付けによってどの環境・サービスにコストがかかっているかを把握できるようにすることが基本です。",
          },
          {
            question: "従量課金のクラウド運用でコスト削減につながる施策として適切なものはどれか？",
            options: [
              "検証終了後も念のため未使用のDBやディスクをそのまま残しておく",
              "開発・検証環境を業務時間外に自動停止し、ログやスナップショットに保持期限を設定する",
              "すべての静的画像ファイルをCDNを使わずオリジンサーバーから直接配信する",
              "サーバーレス関数のリトライ回数を無制限に設定する",
            ],
            answer: 1,
            explanation: "開発環境の夜間停止やログ・スナップショットのライフサイクル設定は、品質を落とさずに無駄なコストを大きく削減できる代表的な施策です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cloud-containers" lessonId="cloud-cost-design" color="indigo" />
      <LessonNav lessons={lessons} currentId="cloud-cost-design" basePath="/learn/cloud-containers" color="indigo" />
    </div>
  );
}
