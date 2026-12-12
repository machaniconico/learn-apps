import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("security");

export default function SecretLeastPrivilegeLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-red-500/20 text-red-400 text-xs font-semibold px-2 py-1 rounded">セキュリティ基礎 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">最小権限とシークレット管理</h1>
        <p className="text-gray-400">必要最小限の権限だけを付与する原則と、APIキーや認証情報の漏洩を防ぐ管理方法を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">最小権限の原則（Principle of Least Privilege）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-red-400">最小権限の原則</strong>とは、人間（開発者・運用者）にもプログラム（アプリ・CI・クラウドサービス）にも、
          「その作業を遂行するために必要最小限の権限だけを付与する」というセキュリティの基本原則です。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          「開発が楽だから」という理由でアプリ用DBユーザーにテーブル削除権限（DROP）を付けたり、
          クラウドのIAMロールに全リソースへの管理者権限（<code className="text-red-300">AdministratorAccess</code>）を付けたりすると、
          万が一1つの脆弱性や鍵漏洩が起きた瞬間に被害がシステム全体へ拡大してしまいます。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">データベース権限</h3>
            <p className="text-sm text-gray-400">アプリ実行用ユーザーにはSELECT/INSERT/UPDATE等のみ許可し、DDL（DROP/ALTER）はマイグレーション専用ユーザーに分離する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">クラウドIAM</h3>
            <p className="text-sm text-gray-400">「特定のS3バケットの読み取りだけ」のように対象リソースと操作を絞る。本番への強い権限は一時昇格（JIT）で扱う</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">定期的な棚卸し</h3>
            <p className="text-sm text-gray-400">異動・退職したメンバーや廃止されたサービスの権限・APIキーを速やかに剥奪する</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">シークレット管理の基本ルール</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          APIキー、データベースの接続パスワード、JWTの署名鍵、外部サービスのトークンといった機密情報を
          <strong className="text-red-400">シークレット</strong>と呼びます。
          近年最も多いセキュリティインシデントの1つが、GitHubなどのリポジトリへのシークレット誤コミットです。
        </p>
        <div className="space-y-3 mb-4">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">コードやGitにシークレットを絶対に書かない</p>
              <p className="text-gray-400 text-sm">
                <code className="text-red-300">.env</code> ファイルは必ず <code className="text-red-300">.gitignore</code> に登録し、リポジトリにはダミー値入りの <code className="text-red-300">.env.example</code> のみを置きます。
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">シークレットマネージャと環境分離を使う</p>
              <p className="text-gray-400 text-sm">
                本番環境ではAWS Secrets Manager・Google Secret Manager・GitHub Actions Secretsなどの専用管理基盤から安全に注入します。開発・ステージング・本番で同じ鍵を使い回してはいけません。
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">フロントエンドに秘密鍵を置かない</p>
              <p className="text-gray-400 text-sm">
                ブラウザに配信されるJavaScript（Next.jsの <code className="text-red-300">NEXT_PUBLIC_*</code> やViteの <code className="text-red-300">VITE_*</code>）に埋め込まれた値は誰でも閲覧できます。外部APIの秘密鍵は必ずサーバー側で扱います。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">漏洩を防ぐ仕組みと、漏れたときの初動対応</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「気をつける」という個人の注意力だけではミスを防げません。実務では仕組みで漏洩を検知・防止し、
          さらに漏洩した場合のローテーション手順まで整えておきます。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">漏洩を未然に防ぐ仕組み</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; <strong className="text-red-400">シークレットスキャン</strong>：GitHub Secret Scanningやgitleaksでpush前・CI時に鍵の混入を自動検知する</li>
              <li>&#8226; <strong className="text-red-400">短期トークン・OIDC連携</strong>：CI/CDからクラウドへ接続する際、固定のアクセスキーではなく一時クレデンシャルを発行する</li>
              <li>&#8226; <strong className="text-red-400">ログのマスキング</strong>：Authorizationヘッダやパスワードがエラーログ・監視ツールに出力されないようにする</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">誤ってGitにpushしてしまったら</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; <strong>最優先は鍵の無効化（Revoke）と再発行（ローテーション）</strong></li>
              <li>&#8226; 公開リポジトリでは数秒以内に自動ボットが鍵を収集・悪用するため、「次のコミットで消す」だけでは全く意味がない</li>
              <li>&#8226; 鍵を無効化した後で、不正利用の痕跡がないか監査ログを確認する</li>
            </ul>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            シークレットは「一度でも外部に出た可能性があるなら漏洩した」とみなして即座にローテーションするのが鉄則です。
            普段から鍵を差し替えやすい構成にしておくと、緊急時にも落ち着いて対応できます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-red-500/10 border border-red-500/30">
        <h2 className="text-xl font-bold text-red-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; <strong className="text-red-400">最小権限の原則</strong>により、侵害が起きても被害範囲（ブラストラディウス）を局所化できる</li>
          <li>&#8226; シークレットはコードやGitに含めず、環境変数やシークレットマネージャで環境ごとに分離管理する</li>
          <li>&#8226; クライアント側コードやログに秘密鍵・トークンを露出させない</li>
          <li>&#8226; 誤ってリポジトリへpushした場合は、履歴削除よりも先に<strong className="text-red-400">鍵の即時無効化・再発行</strong>を行う</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "誤ってクラウドのAPIキーをGitHubの公開リポジトリにpushしてしまった場合、最初に取るべき最も重要な対応はどれか？",
            options: [
              "APIキーを削除する新しいコミットを追加してpushすれば安全である",
              "まずは漏洩したAPIキーを即座に無効化（Revoke）し、新しいキーを再発行する",
              "リポジトリを非公開に変更すれば既存のキーをそのまま使い続けてよい",
              "READMEに「このキーは使わないでください」と注意書きを追記する",
            ],
            answer: 1,
            explanation: "公開リポジトリはボットによって常時監視されており、push直後に鍵が取得される可能性があります。コミットで消しても履歴に残るため、何より先に鍵を無効化・再発行することが最優先です。",
          },
          {
            question: "Webアプリケーションのデータベース接続ユーザーに付与する権限として、最小権限の原則に沿っているのはどれか？",
            options: [
              "どの処理にも対応できるよう、DBのスーパーユーザー（root）権限をそのまま使う",
              "アプリが通常実行するテーブルへのSELECT/INSERT/UPDATE等の必要最小限の権限だけを付与し、スキーマ変更権限は分離する",
              "開発者全員の個人パスワードをDB接続設定に埋め込む",
              "すべてのデータベースへの全権限を付与し、アプリ側のif文で制限する",
            ],
            answer: 1,
            explanation: "アプリ実行用アカウントに過剰な権限（DROP TABLEや他DB参照など）を与えないことで、万が一SQLインジェクション等が起きても被害を最小限に抑えられます。",
          },
          {
            question: "フロントエンド（ブラウザで実行されるJavaScript）における環境変数の扱いとして正しいものはどれか？",
            options: [
              "ビルド時に埋め込まれる環境変数（NEXT_PUBLIC_*等）はユーザーから見えないので秘密鍵を入れてよい",
              "ブラウザに配信されるコードは誰でも中身を確認できるため、外部サービスの秘密APIキーは必ずサーバー側で扱う",
              "Base64エンコードしてフロントエンドに置けばAPIキーを安全に隠せる",
              "HTTPSで配信していればフロントエンドのコードに書かれた秘密鍵は盗まれない",
            ],
            answer: 1,
            explanation: "ブラウザに届くJavaScriptや通信内容は開発者ツールで誰でも閲覧できます。秘密鍵が必要な外部API呼び出しはバックエンド経由で行うのが原則です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="security" lessonId="secret-least-privilege" color="red" />
      <LessonNav lessons={lessons} currentId="secret-least-privilege" basePath="/learn/security" color="red" />
    </div>
  );
}
