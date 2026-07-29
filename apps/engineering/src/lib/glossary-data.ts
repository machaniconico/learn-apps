export type GlossaryCategory = "design" | "development" | "operations";

export interface GlossaryEntry {
  id: string;
  term: string;
  reading?: string;
  category: GlossaryCategory;
  shortDesc: string;
  detail: string;
  example?: string;
  related?: string[];
}

export const CATEGORY_LABELS: Record<GlossaryCategory, { label: string; color: string }> = {
  design: { label: "設計", color: "violet" },
  development: { label: "開発", color: "blue" },
  operations: { label: "運用・保守", color: "emerald" },
};

export const GLOSSARY: GlossaryEntry[] = [
  // ---- 設計: 要件定義 ----
  {
    id: "user-story",
    term: "ユーザーストーリー",
    reading: "ゆーざーすとーりー",
    category: "design",
    shortDesc: "ユーザー視点で要求を簡潔に表した文",
    detail: "「〜として、〜したい。なぜなら〜だから」という形式で、機能を利用者の視点から短く記述したものです。詳細な仕様書の代わりに、対話を通じて詳細を詰めていくアジャイル開発でよく使われます。",
    example: "As a 利用者, I want パスワードを再設定したい, So that ログインできなくても復旧できる",
    related: ["acceptance-criteria", "mvp"],
  },
  {
    id: "mvp",
    term: "MVP",
    reading: "Minimum Viable Product",
    category: "design",
    shortDesc: "実用最小限の製品",
    detail: "顧客に価値を届けられる最小限の機能セットだけを備えた製品です。早くリリースして仮説を検証し、フィードバックをもとに機能を拡張していく考え方の中心にあります。",
    related: ["user-story"],
  },
  {
    id: "acceptance-criteria",
    term: "受け入れ基準",
    reading: "うけいれきじゅん",
    category: "design",
    shortDesc: "機能が完了したと判断するための条件",
    detail: "ユーザーストーリーが「完了」とみなされるために満たすべき具体的な条件です。Given-When-Then形式で書かれることが多く、開発者・QA・発注者の間で完了の認識をそろえる役割を持ちます。",
    example: "Given ログイン画面を開いている\nWhen 正しいID/パスワードを入力する\nThen ダッシュボードに遷移する",
    related: ["user-story"],
  },

  // ---- 設計: 設計原則 ----
  {
    id: "srp",
    term: "SRP",
    reading: "単一責任の原則",
    category: "design",
    shortDesc: "1つのクラスは1つの責任だけを持つべきという原則",
    detail: "SOLID原則の1つで、「クラスを変更する理由は1つだけであるべき」という考え方です。責任が複数あると、片方の変更がもう片方に予期せぬ影響を与えやすくなります。",
    related: ["cohesion", "coupling"],
  },
  {
    id: "dry",
    term: "DRY原則",
    reading: "Don't Repeat Yourself",
    category: "design",
    shortDesc: "同じ知識を重複して書かないという原則",
    detail: "「すべての知識はシステム内で単一・曖昧さのない権威ある表現を持つべき」という原則です。コードの重複だけでなく、仕様やドキュメントの重複も含めた考え方です。",
    related: ["srp"],
  },
  {
    id: "loose-coupling",
    term: "疎結合",
    reading: "そけつごう",
    category: "design",
    shortDesc: "モジュール間の依存が弱く保たれている状態",
    detail: "あるモジュールを変更しても他のモジュールへの影響が少ない状態を指します。インターフェースを介した依存や、イベントを使った連携などで実現され、変更に強い設計の基盤になります。",
    related: ["srp"],
  },

  // ---- 設計: アーキテクチャ ----
  {
    id: "layered-architecture-term",
    term: "レイヤードアーキテクチャ",
    reading: "れいやーどあーきてくちゃ",
    category: "design",
    shortDesc: "役割ごとに層を分けるアーキテクチャスタイル",
    detail: "プレゼンテーション層・ビジネスロジック層・データアクセス層のように役割ごとに層を分け、各層は隣接する層としか通信しないようにする構成です。関心の分離がしやすい一方、層を跨ぐ変更のコストが高くなることがあります。",
    related: ["microservices"],
  },
  {
    id: "microservices",
    term: "マイクロサービス",
    reading: "まいくろさーびす",
    category: "design",
    shortDesc: "小さな独立したサービス群でシステムを構成する手法",
    detail: "1つの大きなアプリケーション(モノリス)を、独立してデプロイ可能な小さなサービスの集合として構築するアーキテクチャです。サービスごとにスケールやデプロイができる一方、サービス間通信や運用の複雑さが増します。",
    related: ["layered-architecture-term"],
  },
  {
    id: "adr",
    term: "ADR",
    reading: "Architecture Decision Record",
    category: "design",
    shortDesc: "アーキテクチャ上の意思決定を記録する文書",
    detail: "「なぜその設計を選んだのか」という背景・選択肢・トレードオフを短く記録するドキュメントです。後から設計を見直す際や、新しくチームに参加したメンバーが経緯を理解する助けになります。",
    example: "# ADR-003: メッセージキューにSQSを採用\n## ステータス: 承認済み\n## コンテキスト: 非同期処理基盤が必要\n## 決定: Amazon SQSを採用\n## 結果: 運用コストが下がる一方、順序保証は諦める",
  },

  // ---- 設計: システムデザイン ----
  {
    id: "load-balancer",
    term: "ロードバランサー",
    reading: "ろーどばらんさー",
    category: "design",
    shortDesc: "複数サーバーへリクエストを分散する仕組み",
    detail: "受け取ったリクエストをラウンドロビンや最少接続数などのアルゴリズムで複数のサーバーへ振り分ける装置・ソフトウェアです。可用性の向上とスケールアウトの実現に欠かせません。",
    related: ["caching-term"],
  },
  {
    id: "caching-term",
    term: "キャッシュ",
    reading: "きゃっしゅ",
    category: "design",
    shortDesc: "計算結果やデータを一時的に保存して再利用する仕組み",
    detail: "時間のかかる計算やDBアクセスの結果を保存しておき、再度必要になったときに高速に返す仕組みです。速度は向上しますが、元データとの整合性(キャッシュの無効化)が課題になります。",
    related: ["load-balancer"],
  },
  {
    id: "cap-theorem",
    term: "CAP定理",
    reading: "きゃっぷていり",
    category: "design",
    shortDesc: "分断時に一貫性(C)と可用性(A)のどちらを優先するかのトレードオフを示す定理",
    detail: "整合性(Consistency)・可用性(Availability)・分断耐性(Partition tolerance)の3つを、分散システムは同時にすべて満たすことはできないという定理です。実際にはネットワーク分断は避けられないため、CとAのどちらを優先するかの設計判断が求められます。",
  },

  // ---- 開発: Git運用 ----
  {
    id: "pull-request",
    term: "プルリクエスト(PR)",
    reading: "ぷるりくえすと",
    category: "development",
    shortDesc: "変更をレビューしてもらうための提案",
    detail: "ブランチでの変更をメインブランチに取り込む前に、他のメンバーにレビューしてもらうための仕組みです。差分・議論・CIの結果が1つの単位にまとまり、変更の履歴として残ります。",
    related: ["merge-conflict"],
  },
  {
    id: "merge-conflict",
    term: "マージコンフリクト",
    reading: "まーじこんふりくと",
    category: "development",
    shortDesc: "複数の変更が同じ箇所を編集して衝突する状態",
    detail: "異なるブランチで同じ行や近い箇所を変更したときに、Gitがどちらを採用すべきか自動判断できず発生します。手動で差分を確認し、意図した内容にマージすることで解消します。",
    related: ["pull-request"],
  },
  {
    id: "semver",
    term: "セマンティックバージョニング",
    reading: "Semantic Versioning",
    category: "development",
    shortDesc: "メジャー.マイナー.パッチの形式でバージョンを管理する規約",
    detail: "破壊的変更でメジャー番号、後方互換のある機能追加でマイナー番号、バグ修正でパッチ番号を上げるという規約です。利用者はバージョン番号を見るだけで変更の影響範囲を予測できます。",
    example: "2.5.1 → 2.6.0 (機能追加) → 3.0.0 (破壊的変更)",
  },

  // ---- 開発: コード品質 ----
  {
    id: "refactoring-term",
    term: "リファクタリング",
    reading: "りふぁくたりんぐ",
    category: "development",
    shortDesc: "外部の振る舞いを変えずに内部構造を改善すること",
    detail: "動作は変えないまま、コードの構造を読みやすく・変更しやすく整理する作業です。テストで振る舞いが変わっていないことを確認しながら、小さな手順で進めるのが安全です。",
    related: ["code-smell"],
  },
  {
    id: "code-smell",
    term: "コードスメル",
    reading: "こーどすめる",
    category: "development",
    shortDesc: "設計上の問題を示唆するコードの兆候",
    detail: "バグではないものの、長すぎるメソッドや重複したコード、深すぎるネストなど「将来問題を起こしやすい」ことを示す兆候です。リファクタリングの着手ポイントを見つける手がかりになります。",
    related: ["refactoring-term"],
  },
  {
    id: "static-analysis-term",
    term: "静的解析",
    reading: "せいてきかいせき",
    category: "development",
    shortDesc: "コードを実行せずに問題を検出する手法",
    detail: "リンターや型チェッカーなどのツールを使い、コードを実行する前に文法ミスや潜在的なバグ、コーディング規約違反を検出する手法です。CIに組み込むことで問題の早期発見につながります。",
  },

  // ---- 開発: テスト戦略 ----
  {
    id: "test-pyramid-term",
    term: "テストピラミッド",
    reading: "てすとぴらみっど",
    category: "development",
    shortDesc: "テストの種類ごとの理想的な量のバランスを示す図",
    detail: "実行が速く安価な単体テストを土台に多く配置し、結合テスト、さらに実行コストの高いE2Eテストを頂点に少なく配置するというバランスの考え方です。逆三角形になると実行時間とメンテナンスコストが増大します。",
  },
  {
    id: "tdd",
    term: "TDD",
    reading: "テスト駆動開発",
    category: "development",
    shortDesc: "テストを先に書いてから実装を進める開発手法",
    detail: "Red(失敗するテストを書く)→Green(テストが通る最小限の実装をする)→Refactor(コードを整理する)というサイクルを繰り返す開発手法です。仕様の明確化と回帰バグの防止に役立ちます。",
  },
  {
    id: "mock",
    term: "モック",
    reading: "もっく",
    category: "development",
    shortDesc: "呼び出しの記録・検証に使うテストダブル",
    detail: "外部APIやデータベースなど、テストを不安定・低速にする依存を置き換える代役です。呼び出されたかどうかの検証に重点を置く点で、値を返すことに重点を置くスタブと区別されます。",
  },

  // ---- 開発: CI/CD ----
  {
    id: "ci",
    term: "CI",
    reading: "継続的インテグレーション",
    category: "development",
    shortDesc: "変更を頻繁に統合し自動で検証する仕組み",
    detail: "開発者がコードを共有リポジトリに頻繁に統合し、その都度ビルドとテストを自動実行する仕組みです。統合の間隔を短くすることで、コンフリクトや不具合を早期に発見できます。",
    related: ["canary-release"],
  },
  {
    id: "canary-release",
    term: "カナリアリリース",
    reading: "かなりありりーす",
    category: "development",
    shortDesc: "新バージョンを一部のユーザーだけに段階的に公開する手法",
    detail: "新しいバージョンをまず少数のユーザーやサーバーにだけ公開し、問題がないことを確認しながら段階的に対象を広げていくデプロイ手法です。障害が起きた際の影響範囲を小さく抑えられます。",
    related: ["feature-flag"],
  },
  {
    id: "feature-flag",
    term: "フィーチャーフラグ",
    reading: "ふぃーちゃーふらぐ",
    category: "development",
    shortDesc: "コードのデプロイと機能の公開タイミングを分離する仕組み",
    detail: "設定値のON/OFFで機能の有効・無効を切り替えられるようにする仕組みです。コードは先にデプロイしておき、準備が整ってから機能だけを公開する、といった運用が可能になります。",
    related: ["canary-release"],
  },

  // ---- 運用・保守: 運用・監視 ----
  {
    id: "observability-term",
    term: "オブザーバビリティ",
    reading: "おぶざーばびりてぃ",
    category: "operations",
    shortDesc: "システム内部の状態を外部から把握できる度合い",
    detail: "ログ・メトリクス・トレースという3種類のデータを通じて、システムの内部で何が起きているかを外部から推測・把握できる性質です。未知の障害パターンにも対応しやすくなります。",
    related: ["slo"],
  },
  {
    id: "slo",
    term: "SLO",
    reading: "Service Level Objective",
    category: "operations",
    shortDesc: "サービスレベルの達成目標",
    detail: "「99.9%の可用性」のように、サービスが満たすべき品質の目標値です。実測値であるSLI(Service Level Indicator)と対にして使い、目標未達のリスク許容量をエラーバジェットとして管理します。",
    related: ["observability-term", "postmortem"],
  },
  {
    id: "postmortem",
    term: "ポストモーテム",
    reading: "ぽすともーてむ",
    category: "operations",
    shortDesc: "障害後に非難なく振り返りを行う文書・プロセス",
    detail: "障害の時系列・根本原因・再発防止策を、個人を責めることなくまとめる振り返りです。「誰が悪かったか」ではなく「なぜ起きたか」「どう防ぐか」に焦点を当てることで、率直な報告と学習を促します。",
    related: ["slo"],
  },

  // ---- 運用・保守: 保守 ----
  {
    id: "technical-debt-term",
    term: "技術的負債",
    reading: "ぎじゅつてきふさい",
    category: "operations",
    shortDesc: "短期的な近道が将来のコストとして積み上がったもの",
    detail: "納期優先で妥協した設計や実装が、後になって変更を難しくするコストとして返ってくることを、金融の負債になぞらえた表現です。すべてを一度に返済するのではなく、影響の大きい箇所から優先的に解消します。",
    related: ["legacy-code-term"],
  },
  {
    id: "legacy-code-term",
    term: "レガシーコード",
    reading: "れがしーこーど",
    category: "operations",
    shortDesc: "テストが無く安全に変更しづらい既存コード",
    detail: "「テストのないコード」と定義されることが多く、動作の裏付けがないまま変更するとどこに影響が出るか分からない状態を指します。まずテストを追加して安全網を作ってから、少しずつ改善していきます。",
    related: ["technical-debt-term"],
  },
  {
    id: "backward-compatibility-term",
    term: "後方互換性",
    reading: "こうほうごかんせい",
    category: "operations",
    shortDesc: "新しいバージョンが古い利用方法を壊さない性質",
    detail: "APIやファイル形式を変更しても、既存の利用者のコードやデータがそのまま動き続けられる性質です。破壊的変更を行う場合は、メジャーバージョンを上げるなど利用者に明確に伝える必要があります。",
    related: ["semver"],
  },
];
