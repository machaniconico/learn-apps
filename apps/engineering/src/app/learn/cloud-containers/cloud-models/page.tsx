import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("cloud-containers");

export default function CloudModelsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-indigo-500/20 text-indigo-400 text-xs font-semibold px-2 py-1 rounded">コンテナ・クラウド基礎 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">クラウド基礎(IaaS・PaaS・サーバーレス)</h1>
        <p className="text-gray-400">クラウドのサービスモデルの違い、責任共有モデル、マネージドサービスを選ぶ判断軸を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜクラウドが使われるのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          かつては自社で物理サーバーを購入し、データセンターに設置・配線・保守する<strong className="text-indigo-400">オンプレミス</strong>が主流でした。
          しかしこの方法では、調達に数週間〜数ヶ月かかり、アクセス急増に備えて最初から大きな設備投資をする必要がありました。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          AWS・Google Cloud・Microsoft Azureなどの<strong className="text-indigo-400">クラウド</strong>では、
          サーバー・ストレージ・データベース・ネットワークといった計算資源をインターネット経由で数分以内に調達し、
          使った分だけ支払うことができます。小さな構成で小さく始め、事業成長に合わせて柔軟に拡張できる点が最大の強みです。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">IaaS・PaaS・サーバーレスの違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          クラウドサービスは「どこまでクラウド事業者に管理を任せるか（抽象度）」によって大きく3つのモデルに分かれます。
        </p>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-1">IaaS（Infrastructure as a Service）</h3>
            <p className="text-sm text-gray-300 mb-2">
              仮想サーバーやネットワークなどインフラの土台だけを借りるモデル（例: AWS EC2、Compute Engine）。
            </p>
            <p className="text-xs text-gray-400">
              自由度が最も高い一方、OSのセキュリティパッチ適用・ミドルウェア構築・監視・障害時の自動復旧設計まで自社で担います。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-1">PaaS / マネージドコンテナ（Platform as a Service）</h3>
            <p className="text-sm text-gray-300 mb-2">
              OSやランタイムの管理を事業者に任せ、アプリやコンテナをデプロイするだけで動かせるモデル（例: Cloud Run、AWS ECS/Fargate、App Runner、Vercel、Render）。
            </p>
            <p className="text-xs text-gray-400">
              OS保守やスケーリング基盤の手間を大幅に削減でき、現代のWebサービス開発で最もバランスが良い選択肢です。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-1">サーバーレス（FaaS・マネージドバックエンド）</h3>
            <p className="text-sm text-gray-300 mb-2">
              サーバーの存在をほぼ意識せず、リクエストやイベント発生時だけ関数・処理を実行するモデル（例: AWS Lambda、Cloud Functions、DynamoDB）。
            </p>
            <p className="text-xs text-gray-400">
              待機時はゼロ課金・自動スケールが魅力。ただし実行時間制限やコールドスタート（初回起動遅延）などの制約に注意が必要です。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">責任共有モデル（Shared Responsibility Model）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「クラウドを使えばセキュリティは全部クラウド事業者が守ってくれる」というのはよくある誤解です。
          クラウドでは<strong className="text-indigo-400">責任共有モデル</strong>に基づき、事業者と利用者の責任範囲が明確に分かれています。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-2">クラウド事業者の責任（クラウド「の」セキュリティ）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; データセンターの物理セキュリティ・電源・空調</li>
              <li>&#8226; 物理サーバー・ストレージ・ネットワーク機器の保守</li>
              <li>&#8226; ハイパーバイザやマネージドサービス基盤の運用</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">利用者の責任（クラウド「内の」セキュリティ）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; アプリケーションコードの脆弱性対策と依存更新</li>
              <li>&#8226; IAM権限設定（最小権限）・MFA・シークレット管理</li>
              <li>&#8226; ストレージの公開設定ミス防止・データの暗号化とバックアップ</li>
              <li>&#8226; （IaaS利用時）ゲストOSのパッチ適用とファイアウォール設定</li>
            </ul>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 mt-4">
          <p className="text-sm text-yellow-400 font-semibold mb-1">実務で起きやすい事故</p>
          <p className="text-sm text-gray-300">
            クラウドの情報漏洩事故の多くは、クラウド基盤のバグではなく「オブジェクトストレージ（S3等）の誤公開」や
            「過剰なIAM権限」「Gitへのアクセスキー誤コミット」など利用者側の設定ミスから発生します。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">マネージドサービスを選ぶ判断軸</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          データベース（AWS RDS / Cloud SQLなど）やメッセージキュー、コンテナ実行基盤を自前でIaaS上に構築するか、
          マネージドサービスを使うか迷ったときは、次の判断軸で考えます。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">まずはマネージド優先で検討する</p>
              <p className="text-gray-400 text-sm">DBの自動バックアップ・フェイルオーバー・パッチ適用を自前で運用すると膨大な人件費がかかります。差別化につながらない運用はクラウドに任せるのが原則です。</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">制約とベンダーロックインの許容度を見極める</p>
              <p className="text-gray-400 text-sm">特殊なOS設定やカーネルチューニングが必要な場合はIaaSを選びます。またDockerコンテナを軸にすれば、特定クラウドへの過度な依存を抑えやすくなります。</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">トータルコスト（利用料＋運用人件費）で比べる</p>
              <p className="text-gray-400 text-sm">マネージドは単価が高く見えても、障害対応や保守にかかるエンジニアの工数を含めると安くなるケースが大半です。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
        <h2 className="text-xl font-bold text-indigo-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; IaaS &#8594; PaaS &#8594; サーバーレスの順にインフラ管理をクラウド側へ任せられるが、自由度や制約も変わる</li>
          <li>&#8226; <strong className="text-indigo-400">責任共有モデル</strong>により、アプリ・データ・IAM・公開設定の安全性はどのモデルでも利用者の責任</li>
          <li>&#8226; DBやコンテナ基盤は原則<strong className="text-indigo-400">マネージドサービス優先</strong>で選び、開発チームはプロダクト価値に集中する</li>
          <li>&#8226; 単純な月額利用料だけでなく、保守・障害対応の人件費を含めたトータルコストで判断する</li>
        </ul>
      </section>

      <Quiz
        color="indigo"
        questions={[
          {
            question: "IaaS・PaaS・サーバーレスの特徴の組み合わせとして最も適切なものはどれか？",
            options: [
              "IaaSはOS管理が不要で、サーバーレスはOSパッチ適用を自社で行う",
              "IaaSは自由度が高いがOS保守まで自社責任、PaaSやサーバーレスはOS管理を事業者に任せアプリ開発に集中しやすい",
              "PaaSではアプリケーションコードを一切書かずに済む",
              "サーバーレスは常に物理サーバーを自社データセンターに設置するモデルである",
            ],
            answer: 1,
            explanation: "IaaSは仮想マシン単位で高い自由度を持つ代わりにOSやミドルウェアの保守が必要です。PaaSやサーバーレスではその層をクラウド事業者が管理します。",
          },
          {
            question: "責任共有モデルにおいて、IaaS・PaaS・サーバーレスのいずれを利用しても常に「利用者側」の責任となるものはどれか？",
            options: [
              "データセンターの入退室管理と物理サーバーの故障交換",
              "クラウド基盤のハイパーバイザのパッチ適用",
              "顧客データの暗号化方針、IAMの権限管理、アプリケーションの脆弱性対策",
              "リージョン間の海底ケーブルの保守",
            ],
            answer: 2,
            explanation: "データ・アクセス権限（IAM）・アプリケーション自体の安全性は、どのクラウドモデルを選んでも利用者側の責任範囲です。",
          },
          {
            question: "小規模なWeb開発チームが本番用データベースを構築する際、マネージドDB（RDSやCloud SQL等）を優先的に検討する主な理由はどれか？",
            options: [
              "マネージドDBを使えばSQLの設計やインデックス最適化が不要になるから",
              "自動バックアップ・パッチ適用・冗長化などの運用負担を削減し、プロダクト開発に集中できるから",
              "マネージドDBは常に完全無料で無制限に使えるから",
              "自前構築のDBはクラウド上で動作しないから",
            ],
            answer: 1,
            explanation: "DBの可用性確保・バックアップ・セキュリティ更新を自前で運用すると大きな工数がかかります。マネージドサービスを活用することで運用リスクと人件費を大きく減らせます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cloud-containers" lessonId="cloud-models" color="indigo" />
      <LessonNav lessons={lessons} currentId="cloud-models" basePath="/learn/cloud-containers" color="indigo" />
    </div>
  );
}
