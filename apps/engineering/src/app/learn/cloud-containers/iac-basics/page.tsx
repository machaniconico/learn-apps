import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("cloud-containers");

export default function IacBasicsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-indigo-500/20 text-indigo-400 text-xs font-semibold px-2 py-1 rounded">コンテナ・クラウド基礎 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">IaC(Infrastructure as Code)入門</h1>
        <p className="text-gray-400">インフラ構成をコードで管理し、再現性・レビュー・差分適用を実現するIaCの考え方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜ手作業のインフラ構築が問題になるのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          クラウドのWebコンソール画面をクリックしてサーバーやDBを作る作業は手軽ですが、
          本番運用が長くなると深刻な問題を引き起こします。現場ではこのような手作業構築を皮肉を込めて
          <strong className="text-indigo-400">ClickOps（クリックオプス）</strong>と呼ぶことがあります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-rose-400 mb-2">手作業（ClickOps）の課題</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 誰がいつなぜ設定を変えたのか履歴が追えない</li>
              <li>&#8226; ステージングと本番で設定が微妙にズレる（環境差異）</li>
              <li>&#8226; 障害時に同じ環境をゼロから再現できない</li>
              <li>&#8226; 手順書が古くなり、特定の担当者しか触れなくなる（属人化）</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-2">IaC導入後のメリット</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; Gitで変更履歴を管理し、Pull Requestで事前レビューできる</li>
              <li>&#8226; 同じ定義から開発・検証・本番を高い再現性で構築できる</li>
              <li>&#8226; 適用前に「何が増減・変更されるか」を差分で確認できる</li>
              <li>&#8226; コード自体が常に最新のインフラ設計書になる</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">宣言的アプローチと代表的なIaCツール</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          IaCには大きく分けて<strong className="text-indigo-400">宣言的（Declarative）</strong>と
          <strong className="text-indigo-400">手続き的（Imperative）</strong>の2つの考え方があります。
          現代のクラウドインフラ管理では、<strong className="text-indigo-400">宣言的アプローチ</strong>が主流です。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-1">宣言的（あるべき姿を書く）</h3>
            <p className="text-sm text-gray-300">
              「この設定のDBが1台、このネットワークに存在する状態にする」と最終状態を記述します。
              現状との差分計算や作成・更新手順はツール側が自動判断するため、何度実行しても同じ結果になる（<strong className="text-indigo-400">冪等性</strong>）のが強みです。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-300 mb-1">手続き的（手順を順に書く）</h3>
            <p className="text-sm text-gray-400">
              「1. ネットワークを作る 2. サーバーを作る 3. ポートを開ける」と命令手順を記述します（例: シェルスクリプト）。
              途中失敗時のリカバリや2回目以降の再実行制御を自分で書く必要があり、大規模化すると管理が難しくなります。
            </p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed text-sm">
          代表的なツールには、複数クラウドに対応できる <strong className="text-indigo-400">Terraform / OpenTofu</strong>、
          TypeScriptやPythonなど普段のプログラミング言語で書ける <strong className="text-indigo-400">AWS CDK / Pulumi</strong>、
          サーバー内のOS設定を自動化する <strong className="text-indigo-400">Ansible</strong> などがあります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Terraformで見るPlan → Review → Applyの流れ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          例えばTerraformでオブジェクトストレージ（S3バケット）を定義すると、次のようなコードになります。
        </p>
        <pre className="p-4 rounded-lg bg-gray-950 border border-gray-800 text-sm text-gray-200 overflow-x-auto font-mono leading-relaxed">
{`resource "aws_s3_bucket" "app_assets" {
  bucket = "my-service-prod-assets"

  tags = {
    Environment = "production"
    ManagedBy   = "terraform"
  }
}

resource "aws_s3_bucket_public_access_block" "app_assets" {
  bucket                  = aws_s3_bucket.app_assets.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}`}
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4 mb-3">
          現場ではこのコードをGitで管理し、次の3ステップで安全に変更を反映します。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">Plan（差分の事前確認）</p>
              <p className="text-gray-400 text-sm"><code className="text-indigo-400">terraform plan</code> を実行し、「追加・変更・削除されるリソース」を一覧で確認します。意図しないDB削除などを適用前に防げます。</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">Pull Request & レビュー</p>
              <p className="text-gray-400 text-sm">CIで自動実行したPlan結果をPRにコメントさせ、チームメンバーが変更内容とセキュリティ設定をレビューします。</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">Apply（変更の適用）</p>
              <p className="text-gray-400 text-sm">承認・マージ後に <code className="text-indigo-400">terraform apply</code> を実行し、クラウド環境へ差分を反映します。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">実務でのState管理とドリフト対策</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          IaCをチームで安全に運用するうえで、必ず押さえておくべき2つのキーワードがあります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">State（状態ファイル）の安全な共有</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Terraformは「現在クラウドに何が存在するか」をStateファイルで管理します。
              ローカルPCに置くとチームで共有できず衝突するため、リモートストレージ（S3やGCS等）に暗号化保存し、
              同時実行を防ぐロック機構を有効にするのが基本です。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">ドリフト（Drift）の防止と検知</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              IaC管理下の環境を誰かがコンソールから手動変更すると、コードと実態が食い違う
              <strong className="text-indigo-400">ドリフト</strong>が発生します。
              原則として手動変更を禁止し、定期的にPlanを実行してズレを検知・解消します。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
        <h2 className="text-xl font-bold text-indigo-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; IaCはインフラ構成をコードで管理し、<strong className="text-indigo-400">再現性・履歴管理・事前レビュー</strong>を実現する仕組み</li>
          <li>&#8226; 現代の主流は「あるべき姿」を書く<strong className="text-indigo-400">宣言的アプローチ</strong>（冪等性を保ちやすい）</li>
          <li>&#8226; <code className="text-indigo-400">Plan（差分確認） &#8594; レビュー &#8594; Apply（適用）</code> の流れで意図しない破壊的変更を防ぐ</li>
          <li>&#8226; Stateファイルはリモートでロック付き管理し、コンソール手動変更による<strong className="text-indigo-400">ドリフト</strong>を避ける</li>
        </ul>
      </section>

      <Quiz
        color="indigo"
        questions={[
          {
            question: "IaC（Infrastructure as Code）を導入することで得られるメリットとして最も適切なものはどれか？",
            options: [
              "インフラの変更をGitで履歴管理・コードレビューでき、複数環境を高い再現性で構築できる",
              "クラウドの権限設計やセキュリティ考慮が一切不要になる",
              "Webコンソールからの手動変更が常にコードへ自動同期される",
              "データベースのクエリ性能が自動的に10倍になる",
            ],
            answer: 0,
            explanation: "IaCにより、アプリコードと同様にインフラ構成もGit管理・PRレビュー・差分適用ができ、再現性と安全性が大きく向上します。",
          },
          {
            question: "Terraformなどで「terraform plan」を適用前に実行する主な目的はどれか？",
            options: [
              "クラウドの請求書をPDFでダウンロードするため",
              "現在の構成とコードの差分を計算し、どのリソースが作成・変更・削除されるかを事前に確認するため",
              "コンテナイメージをビルドしてレジストリへプッシュするため",
              "すべてのリソースを即座に削除して初期化するため",
            ],
            answer: 1,
            explanation: "planは変更を実際に適用せず、実行計画（追加・変更・削除の差分）を表示します。意図しないリソースの破壊を未然に防ぐ重要なステップです。",
          },
          {
            question: "IaC運用における「ドリフト（Drift）」とは何を指すか？",
            options: [
              "オートスケーリングによってサーバー台数が自動増加すること",
              "IaCで定義されたコードの内容と、実際のクラウド環境の状態が手動変更などにより食い違っている状態",
              "Terraformのバージョンを最新へアップデートすること",
              "複数のリージョンにバックアップを複製すること",
            ],
            answer: 1,
            explanation: "IaC管理下のリソースをコンソールから直接変更すると、コードと実環境にズレ（ドリフト）が生じ、次回Apply時に意図しない上書きや障害の原因になります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cloud-containers" lessonId="iac-basics" color="indigo" />
      <LessonNav lessons={lessons} currentId="iac-basics" basePath="/learn/cloud-containers" color="indigo" />
    </div>
  );
}
