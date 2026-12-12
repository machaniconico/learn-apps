import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("security");

const quizQuestions: QuizQuestion[] = [
  {
    question: "「認証（Authentication）」と「認可（Authorization）」の違いとして正しいものはどれか？",
    options: [
      "認証と認可は同じ意味であり、呼び方が違うだけである",
      "認証は「誰であるか」を確認すること、認可は「何をしてよいか（権限）」を判定すること",
      "認証は管理者が手動で行い、認可はシステムが自動で行うこと",
      "認証はデータベースの暗号化、認可は通信の暗号化を指す",
    ],
    answer: 1,
    explanation: "認証（AuthN）はログインなどで本人確認を行う処理、認可（AuthZ）はそのユーザーが特定のリソースや操作にアクセスできるかを判定する処理です。",
  },
  {
    question: "クロスサイトスクリプティング（XSS）に対する最も基本的かつ重要な対策はどれか？",
    options: [
      "データベースのパスワードを複雑にする",
      "HTMLや属性値など出力先の文脈に応じて適切にエスケープ処理を行う",
      "すべてのリクエストをGETメソッドに変更する",
      "エラーメッセージを詳細に画面表示する",
    ],
    answer: 1,
    explanation: "XSSは悪意あるスクリプトがブラウザ上で実行される脆弱性です。出力時のコンテキストに応じた適切なエスケープや、フレームワークの自動エスケープ機能・CSPの活用が基本対策になります。",
  },
  {
    question: "SQLインジェクションを防ぐための最も確実な実装方法はどれか？",
    options: [
      "パラメータ化クエリ（プリペアドステートメント）を使う",
      "入力文字からシングルクォートだけを文字列置換で消す",
      "SQL文をクライアント側のJavaScriptで組み立てる",
      "テーブル名を推測しにくい名前に変更する",
    ],
    answer: 0,
    explanation: "パラメータ化クエリを使うことでSQLの構造と値（データ）が明確に分離され、入力値がSQL命令として解釈されるのを根本的に防げます。",
  },
  {
    question: "ユーザーのパスワードをデータベースに保存する際の適切な方法はどれか？",
    options: [
      "平文のまま保存し、DBへのアクセス権限だけを絞る",
      "共通鍵暗号（AESなど）で復号可能な形で保存する",
      "SHA-256などの高速なハッシュ関数でソルトなしにハッシュ化して保存する",
      "ユーザーごとに固有のソルトを付与し、Argon2やbcryptなど低速なパスワード専用ハッシュ関数でハッシュ化して保存する",
    ],
    answer: 3,
    explanation: "パスワードは復号不要なため不可逆なハッシュで保存します。レインボーテーブル対策のソルトと、総当たり攻撃を遅らせるためのストレッチングを備えたArgon2やbcryptを使うのが標準です。",
  },
  {
    question: "最小権限の原則（Principle of Least Privilege）の考え方として適切なものはどれか？",
    options: [
      "開発効率を上げるため、全メンバーに本番環境の管理者権限を付与する",
      "ユーザーやサービスに対して、業務や処理の遂行に必要最小限の権限だけを付与する",
      "すべてのAPIキーを1つの共通アカウントで使い回す",
      "権限設定を後から見直さず、最初に付与した権限を永続的に維持する",
    ],
    answer: 1,
    explanation: "最小権限の原則は、万が一アカウントや鍵が漏洩・侵害された際の影響範囲（被害の広がり）を最小限に抑えるための基本原則です。",
  },
  {
    question: "APIキーやDBパスワードなどのシークレット情報の管理として避けるべき行為はどれか？",
    options: [
      "環境変数やシークレットマネージャ（AWS Secrets Manager等）から注入する",
      ".envファイルを.gitignoreに追加してリポジトリに含めないようにする",
      "ソースコードに直接ハードコードしてGitリポジトリにコミットする",
      "開発環境と本番環境で別のシークレットを使い、定期的にローテーションする",
    ],
    answer: 2,
    explanation: "シークレットをGitにコミットすると、後から削除してもコミット履歴に残り続けます。万が一コミットした場合は即座に鍵を無効化・再発行する必要があります。",
  },
  {
    question: "外部からの入力値に対するバリデーションの考え方として正しいものはどれか？",
    options: [
      "フロントエンドでバリデーションしていればサーバー側での検証は不要である",
      "クライアントから送られる値は改ざん可能なため、必ずサーバー側でも検証を行う",
      "ログイン済みユーザーからの入力は信頼してよい",
      "悪意ある文字列のブラックリスト（拒否リスト）だけを用意すれば十分である",
    ],
    answer: 1,
    explanation: "ブラウザの開発者ツールやcurlなどを使えばフロントエンドの検証は容易に回避できます。フロントエンド検証はUX向上のため、サーバー側検証がセキュリティの要です。",
  },
  {
    question: "依存パッケージの脆弱性管理（セキュリティ運用）として適切な取り組みはどれか？",
    options: [
      "一度リリースしたシステムのライブラリは動作が変わるため一切更新しない",
      "npm auditやDependabot等のツールで定期的に脆弱性（CVE）を検知し、影響度に応じて計画的にパッチを適用する",
      "脆弱性が公開されても攻撃を受けるまでは対応しない",
      "すべての依存ライブラリを自社でフルスクラッチ実装する",
    ],
    answer: 1,
    explanation: "新しい脆弱性は日々発見されます。自動スキャンツールでCVEやCVSSスコアを継続的に監視し、優先度をつけて迅速にアップデートできる体制づくりが不可欠です。",
  },
];

export default function SecurityCategoryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-red-400 mb-2">セキュリティ基礎</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="intermediate" />
          <span className="text-gray-500 text-sm">6レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          Webアプリケーションを安全に設計・実装・運用するためのセキュリティの基礎を学びます。
          認証と認可、OWASPに代表されるWeb脆弱性の仕組みと対策、暗号化とパスワード管理、
          最小権限とシークレット管理、入力検証、そして継続的な脆弱性対応まで、
          実務で必ず押さえるべき守りの知識を体系的に身につけましょう。
        </p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId="security" totalLessons={6} color="red" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/security" color="red" />
      </section>

      <section className="mb-12 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このカテゴリで学ぶこと</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          セキュリティは「後から付け足す機能」ではなく、設計・実装・運用のすべてのフェーズに組み込むべき品質特性です。
          1つの設定ミスや入力処理の不備が、情報漏洩やサービス停止といった重大インシデントにつながります。
          このカテゴリでは、<strong className="text-red-400">攻撃の仕組みと防御の原則</strong>をセットで理解し、
          現場で安全な判断ができる土台を作ります。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128274;</div>
            <h3 className="font-semibold text-white mb-1">認証・暗号・権限設計</h3>
            <p className="text-sm text-gray-400">本人確認・権限管理・暗号化・シークレット保護の正しい設計を学ぶ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128737;&#65039;</div>
            <h3 className="font-semibold text-white mb-1">脆弱性を防ぐ実装</h3>
            <p className="text-sm text-gray-400">XSS・CSRF・SQLインジェクションと入力検証・安全なコーディングを学ぶ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128269;</div>
            <h3 className="font-semibold text-white mb-1">継続的なセキュリティ運用</h3>
            <p className="text-sm text-gray-400">CVEの追跡・依存パッケージ監査・パッチ適用など日々の守りを学ぶ</p>
          </div>
        </div>
      </section>

      <Quiz questions={quizQuestions} color="red" />
    </div>
  );
}
