export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: string;
  order: number;
}

export interface CategoryInfo {
  id: string;
  name: string;
  path: string;
  color: string;
  difficulty: Difficulty;
  lessons: Lesson[];
}

const requirementsLessons: Lesson[] = [
  { id: "what-is-requirements", title: "要件定義とは", description: "要件定義がプロジェクトの成否を左右する理由と、ビジネス要求をシステム要件に落とし込む基本の流れを学ぶ", category: "requirements", order: 1 },
  { id: "functional-nonfunctional", title: "機能要件と非機能要件", description: "システムが「何をするか」を示す機能要件と、性能・可用性などの非機能要件の違いと洗い出し方を学ぶ", category: "requirements", order: 2 },
  { id: "user-stories", title: "ユーザーストーリーと受け入れ基準", description: "「誰が・何を・なぜ」で要求を表現するユーザーストーリーと、完了を判断する受け入れ基準の書き方を学ぶ", category: "requirements", order: 3 },
  { id: "estimation", title: "見積もりの技法", description: "プランニングポーカーやストーリーポイントなど、開発工数を見積もる代表的な手法と精度を高めるコツを学ぶ", category: "requirements", order: 4 },
  { id: "scope-management", title: "スコープ管理とMVP", description: "やることとやらないことを線引きするスコープ管理と、最小限の価値を検証するMVPの考え方を学ぶ", category: "requirements", order: 5 },
  { id: "spec-writing", title: "仕様書の書き方", description: "読み手に伝わる仕様書の構成と、曖昧さを排除して認識齟齬を防ぐ書き方のコツを学ぶ", category: "requirements", order: 6 },
];

const designPrinciplesLessons: Lesson[] = [
  { id: "solid-srp", title: "単一責任の原則(SRP)", description: "クラスやモジュールが持つ責任を1つに絞ることで変更に強い設計を作るSRPの考え方を学ぶ", category: "design-principles", order: 1 },
  { id: "solid-ocp-lsp", title: "開放閉鎖の原則とリスコフ置換(OCP/LSP)", description: "拡張に開き修正に閉じるOCPと、派生型が基底型と置換可能であるべきというLSPを具体例で学ぶ", category: "design-principles", order: 2 },
  { id: "solid-isp-dip", title: "インターフェース分離と依存性逆転(ISP/DIP)", description: "肥大化したインターフェースを分割するISPと、上位モジュールが抽象に依存するDIPの実践方法を学ぶ", category: "design-principles", order: 3 },
  { id: "dry-kiss-yagni", title: "DRY・KISS・YAGNI", description: "重複を避けるDRY、単純さを保つKISS、将来の機能を先取りしないYAGNIという3つの実践的な原則を学ぶ", category: "design-principles", order: 4 },
  { id: "cohesion-coupling", title: "凝集度と結合度", description: "モジュール内部のまとまりを示す凝集度と、モジュール間の依存の強さを示す結合度の関係と設計指針を学ぶ", category: "design-principles", order: 5 },
  { id: "abstraction-boundaries", title: "抽象化と境界設計", description: "適切な抽象化のレベルを見極め、モジュール間の境界とインターフェースを設計する考え方を学ぶ", category: "design-principles", order: 6 },
];

const architectureLessons: Lesson[] = [
  { id: "layered-architecture", title: "レイヤードアーキテクチャ", description: "プレゼンテーション・ビジネスロジック・データアクセスなど層に分けてシステムを構成するレイヤードアーキテクチャの原則を学ぶ", category: "architecture", order: 1 },
  { id: "clean-hexagonal", title: "クリーンアーキテクチャとヘキサゴナル", description: "ドメインを中心に据え外部依存を切り離すクリーンアーキテクチャとヘキサゴナルアーキテクチャの考え方を学ぶ", category: "architecture", order: 2 },
  { id: "monolith-microservices", title: "モノリスとマイクロサービス", description: "単一デプロイ単位のモノリスと、サービス単位で分割するマイクロサービスそれぞれの利点とトレードオフを学ぶ", category: "architecture", order: 3 },
  { id: "event-driven", title: "イベント駆動アーキテクチャ", description: "イベントの発行と購読でサービス間を疎結合につなぐイベント駆動アーキテクチャの仕組みを学ぶ", category: "architecture", order: 4 },
  { id: "api-design", title: "API設計", description: "REST・GraphQLなどのAPIスタイルの違いと、一貫性・拡張性のあるAPIを設計するための指針を学ぶ", category: "architecture", order: 5 },
  { id: "architecture-decision", title: "アーキテクチャ決定とADR", description: "重要な設計判断とその理由を記録するArchitecture Decision Record(ADR)の書き方と活用法を学ぶ", category: "architecture", order: 6 },
];

const systemDesignLessons: Lesson[] = [
  { id: "scalability", title: "スケーラビリティの基本", description: "アクセス増加に耐えるためのスケールアップとスケールアウトの違いと、システム設計における考慮点を学ぶ", category: "system-design", order: 1 },
  { id: "load-balancing", title: "ロードバランシング", description: "複数サーバーへリクエストを分散するロードバランサーの役割と代表的な分散アルゴリズムを学ぶ", category: "system-design", order: 2 },
  { id: "caching", title: "キャッシュ戦略", description: "レスポンス速度を上げるキャッシュの配置場所と、キャッシュ無効化・整合性の課題への対処法を学ぶ", category: "system-design", order: 3 },
  { id: "database-scaling", title: "データベースのスケーリング", description: "レプリケーション・シャーディングなどデータベースを水平・垂直にスケールさせる手法を学ぶ", category: "system-design", order: 4 },
  { id: "message-queues", title: "メッセージキューと非同期処理", description: "処理を非同期化しシステム間を疎結合にするメッセージキューの役割と代表的な利用パターンを学ぶ", category: "system-design", order: 5 },
  { id: "cap-consistency", title: "CAP定理と整合性モデル", description: "分散システムにおける一貫性・可用性・分断耐性のトレードオフを示すCAP定理と整合性モデルの種類を学ぶ", category: "system-design", order: 6 },
];

const gitWorkflowLessons: Lesson[] = [
  { id: "branching-strategies", title: "ブランチ戦略", description: "Git Flow・GitHub Flowなど代表的なブランチ運用モデルと、チームに合った戦略の選び方を学ぶ", category: "git-workflow", order: 1 },
  { id: "commit-hygiene", title: "コミットの作法", description: "意味のある単位でコミットを分割し、読み手に伝わるコミットメッセージを書く作法を学ぶ", category: "git-workflow", order: 2 },
  { id: "pull-requests", title: "プルリクエストとレビュー", description: "変更をレビューしてもらうためのプルリクエストの作り方と、レビューを受ける・行う際のポイントを学ぶ", category: "git-workflow", order: 3 },
  { id: "merge-conflicts", title: "コンフリクトの解消", description: "複数人での変更が衝突するマージコンフリクトが起きる仕組みと、安全に解消する手順を学ぶ", category: "git-workflow", order: 4 },
  { id: "release-management", title: "リリース管理とバージョニング", description: "セマンティックバージョニングやタグを使ったリリース管理と、変更履歴の残し方を学ぶ", category: "git-workflow", order: 5 },
  { id: "git-recovery", title: "履歴の修復", description: "reset・revert・reflogなどを使って誤った変更を取り消し、Gitの履歴を安全に修復する方法を学ぶ", category: "git-workflow", order: 6 },
];

const codeQualityLessons: Lesson[] = [
  { id: "code-review-basics", title: "コードレビューの基本", description: "コードレビューの目的と、建設的なフィードバックを行う・受け取るための基本的な心構えを学ぶ", category: "code-quality", order: 1 },
  { id: "naming-readability", title: "命名と可読性", description: "変数・関数・クラスの命名がコードの可読性に与える影響と、良い名前を選ぶための指針を学ぶ", category: "code-quality", order: 2 },
  { id: "refactoring", title: "リファクタリングの進め方", description: "外部から見た振る舞いを変えずに内部構造を改善するリファクタリングの進め方と安全に行うコツを学ぶ", category: "code-quality", order: 3 },
  { id: "code-smells", title: "コードスメルの見つけ方", description: "長すぎるメソッドや重複コードなど、設計上の問題を示唆するコードスメルの種類と見つけ方を学ぶ", category: "code-quality", order: 4 },
  { id: "static-analysis", title: "静的解析とリンター", description: "コードを実行せずに問題を検出する静的解析ツールとリンターの役割、導入・運用のポイントを学ぶ", category: "code-quality", order: 5 },
  { id: "documentation", title: "ドキュメンテーション", description: "README・コードコメント・設計ドキュメントなど、目的に応じたドキュメントの書き分け方を学ぶ", category: "code-quality", order: 6 },
];

const testingStrategyLessons: Lesson[] = [
  { id: "test-pyramid", title: "テストピラミッド", description: "単体テスト・結合テスト・E2Eテストのバランスを示すテストピラミッドの考え方と、その意義を学ぶ", category: "testing-strategy", order: 1 },
  { id: "unit-testing", title: "単体テストの設計", description: "1つの機能を独立して検証する単体テストの書き方と、テストしやすいコードを設計するコツを学ぶ", category: "testing-strategy", order: 2 },
  { id: "integration-e2e", title: "結合テストとE2E", description: "複数コンポーネントを組み合わせて検証する結合テストと、ユーザー視点で確認するE2Eテストの役割を学ぶ", category: "testing-strategy", order: 3 },
  { id: "tdd-basics", title: "テスト駆動開発(TDD)", description: "Red・Green・Refactorのサイクルでテストを先に書きながら実装を進めるTDDの基本を学ぶ", category: "testing-strategy", order: 4 },
  { id: "test-doubles", title: "テストダブル", description: "モック・スタブ・フェイクなど、依存を置き換えてテストを容易にするテストダブルの種類と使い分けを学ぶ", category: "testing-strategy", order: 5 },
  { id: "coverage-quality", title: "カバレッジの正しい使い方", description: "カバレッジ率が示すものと示さないものを理解し、数値に振り回されないテスト品質の考え方を学ぶ", category: "testing-strategy", order: 6 },
];

const cicdLessons: Lesson[] = [
  { id: "ci-basics", title: "継続的インテグレーションの基本", description: "変更を頻繁に統合しビルド・テストを自動化する継続的インテグレーション(CI)の目的と仕組みを学ぶ", category: "cicd", order: 1 },
  { id: "pipeline-design", title: "パイプライン設計", description: "ビルド・テスト・デプロイの各ステージを組み立てるCI/CDパイプラインの設計方法を学ぶ", category: "cicd", order: 2 },
  { id: "deployment-strategies", title: "デプロイ戦略", description: "ブルーグリーン・カナリアリリースなど、リスクを抑えて本番環境へデプロイする戦略を学ぶ", category: "cicd", order: 3 },
  { id: "feature-flags", title: "フィーチャーフラグ", description: "コードのデプロイと機能の公開を切り離すフィーチャーフラグの仕組みと活用パターンを学ぶ", category: "cicd", order: 4 },
  { id: "environment-management", title: "環境とシークレットの管理", description: "開発・ステージング・本番など環境ごとの設定分離と、機密情報を安全に管理する方法を学ぶ", category: "cicd", order: 5 },
  { id: "cd-culture", title: "継続的デリバリーの文化", description: "いつでもリリース可能な状態を保つ継続的デリバリーの考え方と、それを支えるチーム文化を学ぶ", category: "cicd", order: 6 },
];

const operationsLessons: Lesson[] = [
  { id: "observability", title: "オブザーバビリティ", description: "ログ・メトリクス・トレースの3本柱でシステム内部の状態を外部から把握するオブザーバビリティの考え方を学ぶ", category: "operations", order: 1 },
  { id: "logging-design", title: "ログ設計", description: "障害調査に役立つログレベル・構造化ログの設計と、ログを溜めすぎず活用するための工夫を学ぶ", category: "operations", order: 2 },
  { id: "monitoring-alerting", title: "モニタリングとアラート設計", description: "システムの異常を検知するモニタリング指標の選び方と、無駄なアラートを減らす設計のコツを学ぶ", category: "operations", order: 3 },
  { id: "slo-sli", title: "SLO・SLI・エラーバジェット", description: "サービスレベルを数値で管理するSLI・SLOと、リリースの許容リスクを表すエラーバジェットの考え方を学ぶ", category: "operations", order: 4 },
  { id: "incident-response", title: "インシデント対応", description: "障害発生時の検知・初動対応・エスカレーションなど、インシデント対応の基本的な流れを学ぶ", category: "operations", order: 5 },
  { id: "postmortem", title: "ポストモーテム", description: "障害から学びを得て再発を防ぐための、非難のない振り返りであるポストモーテムの書き方と進め方を学ぶ", category: "operations", order: 6 },
];

const maintenanceLessons: Lesson[] = [
  { id: "technical-debt", title: "技術的負債との付き合い方", description: "短期的な近道が将来のコストになる技術的負債の性質と、返済の優先順位をつける考え方を学ぶ", category: "maintenance", order: 1 },
  { id: "dependency-management", title: "依存関係の更新", description: "ライブラリのバージョンアップを安全に行うための依存関係管理の方針と自動化の手法を学ぶ", category: "maintenance", order: 2 },
  { id: "legacy-code", title: "レガシーコード改善", description: "仕様が失われたレガシーコードに安全にテストを追加し、少しずつ改善していくアプローチを学ぶ", category: "maintenance", order: 3 },
  { id: "database-migration", title: "データベースマイグレーション", description: "スキーマ変更を安全に本番へ適用するマイグレーションの手順と、ダウンタイムを避ける工夫を学ぶ", category: "maintenance", order: 4 },
  { id: "backward-compatibility", title: "後方互換性", description: "APIやデータ形式を変更する際に既存の利用者を壊さないための後方互換性の維持方法を学ぶ", category: "maintenance", order: 5 },
  { id: "knowledge-sharing", title: "ナレッジ共有と属人化解消", description: "特定の人しか分からない状態(属人化)を防ぎ、チーム全体で知識を共有する仕組みづくりを学ぶ", category: "maintenance", order: 6 },
];

const securityLessons: Lesson[] = [
  { id: "auth-basics", title: "認証と認可の基本", description: "本人確認を行う認証と権限を判定する認可の違い、セッション・JWT・OAuth/OIDCの基礎を学ぶ", category: "security", order: 1 },
  { id: "web-vulnerabilities", title: "代表的なWeb脆弱性(OWASP)", description: "XSS・CSRF・SQLインジェクションなど実務で必ず防ぐべき脆弱性の仕組みと対策を学ぶ", category: "security", order: 2 },
  { id: "cryptography-hashing", title: "暗号化・ハッシュとパスワード管理", description: "暗号化とハッシュ化の違い、HTTPS/TLS、ソルト付きパスワードハッシュの安全な扱い方を学ぶ", category: "security", order: 3 },
  { id: "secret-least-privilege", title: "最小権限とシークレット管理", description: "必要最小限の権限だけを付与する原則と、APIキーや認証情報の漏洩を防ぐ管理方法を学ぶ", category: "security", order: 4 },
  { id: "input-validation", title: "入力検証と安全なコーディング", description: "外部入力を信頼しない境界防衛、バリデーション・エスケープ・パラメータ化クエリの基本を学ぶ", category: "security", order: 5 },
  { id: "vulnerability-management", title: "脆弱性対応とセキュリティ運用", description: "CVEの確認・依存パッケージ監査・セキュリティパッチ適用など継続的な守りの運用を学ぶ", category: "security", order: 6 },
];

const networkingLessons: Lesson[] = [
  { id: "http-https", title: "HTTPとHTTPSの仕組み", description: "リクエスト/レスポンス構造、メソッド・ステータスコード・ヘッダ・TLS暗号化の基本を学ぶ", category: "networking", order: 1 },
  { id: "dns-ip-tcp", title: "IP・DNS・TCP/UDPの基礎", description: "ドメインからIPアドレスを引くDNS、信頼性重視のTCPと速度重視のUDP、ポート番号の役割を学ぶ", category: "networking", order: 2 },
  { id: "browser-web-flow", title: "ブラウザがWebページを表示するまで", description: "URL入力からDNS解決・TCP/TLS接続・HTML/CSS/JS描画までの一連の通信と処理の流れを学ぶ", category: "networking", order: 3 },
  { id: "cookies-cors-sessions", title: "Cookie・セッション・CORS", description: "状態保持の仕組み、SameSite・HttpOnly属性、オリジン間リソース共有(CORS)の仕組みを学ぶ", category: "networking", order: 4 },
  { id: "proxy-cdn-nat", title: "リバースプロキシ・CDN・NAT", description: "Webサービスを支えるリバースプロキシ・CDNのキャッシュ配信・NATの役割を学ぶ", category: "networking", order: 5 },
  { id: "network-debugging", title: "ネットワークのトラブルシュート", description: "DevTools・curl・dig/nslookupを使った通信エラー・CORS・タイムアウトの切り分け手順を学ぶ", category: "networking", order: 6 },
];

const linuxCliLessons: Lesson[] = [
  { id: "shell-basics", title: "シェルと基本コマンド", description: "ターミナルでのディレクトリ移動・ファイル操作・標準入力/出力/エラー出力の基本を学ぶ", category: "linux-cli", order: 1 },
  { id: "permissions-processes", title: "ファイル権限とプロセス管理", description: "rwx権限(chmod/chown)の読み方と、プロセス確認・終了(ps/kill)・シグナルの基礎を学ぶ", category: "linux-cli", order: 2 },
  { id: "pipes-text-processing", title: "パイプ・リダイレクトとログ検索", description: "パイプ(|)とリダイレクトでコマンドを組み合わせ、grep・tail・sortでログを素早く調査する方法を学ぶ", category: "linux-cli", order: 3 },
  { id: "env-path-packages", title: "環境変数・PATHとパッケージ管理", description: "環境変数とPATHの解決順序、言語ランタイムやパッケージ管理ツールの安全な運用を学ぶ", category: "linux-cli", order: 4 },
  { id: "ssh-remote", title: "SSHとリモートサーバー操作", description: "公開鍵認証によるSSH接続、config管理、ポートフォワーディングやファイル転送の基本を学ぶ", category: "linux-cli", order: 5 },
  { id: "debugging-workflow", title: "デバッグと問題切り分けの進め方", description: "再現手順の最小化、仮説検証、二分探索・ログ・ブレークポイントを使った体系的な原因調査を学ぶ", category: "linux-cli", order: 6 },
];

const cloudContainersLessons: Lesson[] = [
  { id: "docker-basics", title: "Dockerとコンテナの基本", description: "仮想マシンとコンテナの違い、イメージとコンテナの関係、開発環境を揃えるメリットを学ぶ", category: "cloud-containers", order: 1 },
  { id: "dockerfile-design", title: "Dockerfileとイメージ設計", description: "レイヤーキャッシュを活かす書き方、マルチステージビルド、軽量で安全なイメージ設計を学ぶ", category: "cloud-containers", order: 2 },
  { id: "docker-compose", title: "Docker Composeによる開発環境", description: "アプリとDBなど複数コンテナを1つの設定で起動・連携するDocker Composeの実践を学ぶ", category: "cloud-containers", order: 3 },
  { id: "cloud-models", title: "クラウド基礎(IaaS・PaaS・サーバーレス)", description: "クラウドのサービスモデルの違い、責任共有モデル、マネージドサービスを選ぶ判断軸を学ぶ", category: "cloud-containers", order: 4 },
  { id: "iac-basics", title: "IaC(Infrastructure as Code)入門", description: "インフラ構成をコードで管理し、再現性・レビュー・差分適用を実現するIaCの考え方を学ぶ", category: "cloud-containers", order: 5 },
  { id: "cloud-cost-design", title: "クラウドのコスト意識とリソース設計", description: "従量課金モデルの仕組み、オートスケール・不要リソース削除・予算アラートなどコスト管理を学ぶ", category: "cloud-containers", order: 6 },
];

const teamAgileLessons: Lesson[] = [
  { id: "agile-scrum", title: "アジャイル開発とスクラムの基本", description: "短い反復で価値を届けるアジャイルの考え方と、スプリント・ロール・イベントの基本を学ぶ", category: "team-agile", order: 1 },
  { id: "task-breakdown", title: "タスク分解と進捗共有", description: "大きな仕事を着手可能な粒度に分解する方法と、カンバン・デイリーでの詰まり共有のコツを学ぶ", category: "team-agile", order: 2 },
  { id: "async-communication", title: "非同期コミュニケーションと質問の仕方", description: "結論先出し・背景と再現情報の共有など、リモート・チーム開発で信頼されるテキスト術を学ぶ", category: "team-agile", order: 3 },
  { id: "retrospective", title: "振り返り(レトロスペクティブ)", description: "KPTなどでチームの課題を安全に振り返り、次のスプリントで実行できる改善アクションにつなげる方法を学ぶ", category: "team-agile", order: 4 },
  { id: "stakeholder-alignment", title: "非エンジニア・関係者との合意形成", description: "技術的な制約やトレードオフを事業価値の言葉に翻訳し、期待値をすり合わせる進め方を学ぶ", category: "team-agile", order: 5 },
  { id: "engineer-career-learning", title: "エンジニアの学び方とキャリア設計", description: "公式ドキュメント(一次情報)の読み方、アウトプット習慣、実務で成長し続ける戦略を学ぶ", category: "team-agile", order: 6 },
];

export const CATEGORIES: CategoryInfo[] = [
  { id: "requirements", name: "要件定義", path: "/learn/requirements", color: "emerald", difficulty: "beginner", lessons: requirementsLessons },
  { id: "design-principles", name: "設計原則", path: "/learn/design-principles", color: "violet", difficulty: "intermediate", lessons: designPrinciplesLessons },
  { id: "architecture", name: "アーキテクチャ", path: "/learn/architecture", color: "purple", difficulty: "advanced", lessons: architectureLessons },
  { id: "system-design", name: "システムデザイン", path: "/learn/system-design", color: "cyan", difficulty: "advanced", lessons: systemDesignLessons },
  { id: "git-workflow", name: "Git運用", path: "/learn/git-workflow", color: "orange", difficulty: "beginner", lessons: gitWorkflowLessons },
  { id: "code-quality", name: "コード品質", path: "/learn/code-quality", color: "blue", difficulty: "intermediate", lessons: codeQualityLessons },
  { id: "testing-strategy", name: "テスト戦略", path: "/learn/testing-strategy", color: "pink", difficulty: "intermediate", lessons: testingStrategyLessons },
  { id: "cicd", name: "CI/CD", path: "/learn/cicd", color: "teal", difficulty: "intermediate", lessons: cicdLessons },
  { id: "operations", name: "運用・監視", path: "/learn/operations", color: "red", difficulty: "advanced", lessons: operationsLessons },
  { id: "maintenance", name: "保守", path: "/learn/maintenance", color: "yellow", difficulty: "intermediate", lessons: maintenanceLessons },
  { id: "security", name: "セキュリティ基礎", path: "/learn/security", color: "red", difficulty: "intermediate", lessons: securityLessons },
  { id: "networking", name: "ネットワーク・Web基礎", path: "/learn/networking", color: "blue", difficulty: "beginner", lessons: networkingLessons },
  { id: "linux-cli", name: "Linux・CLI・開発環境", path: "/learn/linux-cli", color: "green", difficulty: "beginner", lessons: linuxCliLessons },
  { id: "cloud-containers", name: "コンテナ・クラウド基礎", path: "/learn/cloud-containers", color: "indigo", difficulty: "intermediate", lessons: cloudContainersLessons },
  { id: "team-agile", name: "チーム開発・アジャイル", path: "/learn/team-agile", color: "orange", difficulty: "beginner", lessons: teamAgileLessons },
];

export function getCategoryInfo(categoryId: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.id === categoryId);
}

export function getAllLessons(categoryId: string): Lesson[] {
  return CATEGORIES.find((c) => c.id === categoryId)?.lessons ?? [];
}

export function getDifficultyLabel(d: Difficulty): string {
  switch (d) {
    case "beginner": return "初級";
    case "intermediate": return "中級";
    case "advanced": return "上級";
  }
}

export function getDifficultyColor(d: Difficulty): { bg: string; text: string } {
  switch (d) {
    case "beginner": return { bg: "bg-emerald-500/20", text: "text-emerald-400" };
    case "intermediate": return { bg: "bg-amber-500/20", text: "text-amber-400" };
    case "advanced": return { bg: "bg-rose-500/20", text: "text-rose-400" };
  }
}
