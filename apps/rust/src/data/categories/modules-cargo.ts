import type { CategoryContent } from "../types";

export const modulesCargoCategory: CategoryContent = {
  id: "modules-cargo",
  intro:
    "規模が大きくなるRustプロジェクトを整理し、依存関係やビルドを一貫管理する仕組みが『モジュールシステム』とパッケージマネージャ『Cargo』です。クレート・モジュール・可視性（pub）の設計ルールと、Cargo.tomlやワークスペースの運用方法を身につけることで、実務レベルのコードベースを構築できるようになります。",
  overviewExamples: [
    {
      title: "モジュール分割と pub による公開APIの制御",
      description:
        "内部の計算ヘルパーを非公開にしつつ、必要な型と関数だけを公開するモジュール設計の基本例です。",
      code: `mod billing {
    pub struct Invoice {
        pub amount: u32,
        tax_rate: u32,
    }

    impl Invoice {
        pub fn new(amount: u32) -> Self {
            Self { amount, tax_rate: 10 }
        }

        pub fn total(&self) -> u32 {
            self.amount + calc_tax(self.amount, self.tax_rate)
        }
    }

    fn calc_tax(amount: u32, rate: u32) -> u32 {
        amount * rate / 100
    }
}

fn main() {
    let inv = billing::Invoice::new(2000);
    println!("請求額(税込): {}円", inv.total());
}`,
      expectedOutput: "請求額(税込): 2200円",
      height: "330px",
    },
    {
      title: "use と pub use（再エクスポート）で使いやすいAPIを作る",
      description:
        "深いモジュール階層を pub use でフラットに公開し、呼び出し側の記述を簡潔にします。",
      code: `mod network {
    pub mod http {
        pub fn get_status() -> &'static str {
            "200 OK"
        }
    }
    pub use http::get_status;
}

use network::get_status;

fn main() {
    println!("HTTP status: {}", get_status());
}`,
      expectedOutput: "HTTP status: 200 OK",
      height: "250px",
    },
  ],
  quiz: [
    {
      question: "Rustのモジュールにおけるデフォルトの可視性（アクセス修飾子を付けない場合）はどれですか？",
      options: [
        "外部クレートからも参照できるパブリック",
        "同じクレート内ならどこからでも参照できる",
        "プライベート（同一モジュールおよびその子モジュールからのみ参照可能）",
        "同じファイル内なら自動的にパブリック",
      ],
      answer: 2,
      explanation:
        "Rustでは関数・構造体・フィールド・モジュールすべてがデフォルトでプライベートです。外部へ公開したい要素にのみ pub や pub(crate) を明示します。",
    },
    {
      question: "親モジュールに定義された要素を子モジュールから相対パスで参照するキーワードはどれですか？",
      options: ["crate::", "super::", "self::", "parent::"],
      answer: 1,
      explanation:
        "super:: はファイルシステムの .. に相当し、1つ上の親モジュールを参照します。crate:: はクレートルートからの絶対パス、self:: は現在のモジュールを指します。",
    },
    {
      question: "Cargo.toml で `serde = \"1.2.3\"`（キャレット指定相当）と記述したとき、互換アップデートとして許容されるバージョン範囲はどれですか？",
      options: [
        "1.2.3 のみ固定",
        "1.2.3 以上 1.3.0 未満",
        "1.2.3 以上 2.0.0 未満",
        "すべてのバージョン",
      ],
      answer: 2,
      explanation:
        "Cargoではバージョン番号のみを書くとキャレット指定（^1.2.3）と同等になり、SemVerに従い破壊的変更がないとされる >=1.2.3, <2.0.0 の範囲で最新が選ばれます。",
    },
    {
      question: "Cargoワークスペース（Workspace）を使う主なメリットとして正しいものはどれですか？",
      options: [
        "すべてのクレートが自動的に1つのファイルへ結合される",
        "Cargo.lock と target/ ビルドキャッシュを複数クレートで共有でき、統一的にビルド・テストできる",
        "外部クレートを使わずに通信できるようになる",
        "Cargo.toml が不要になる",
      ],
      answer: 1,
      explanation:
        "ワークスペースを使うと、複数のバイナリ・ライブラリクレート間で Cargo.lock や target/ を共有でき、依存バージョンの不整合や重複ビルドを防げます。",
    },
    {
      question: "バイナリクレートを配布・運用する際、Cargo.lock のバージョン管理（Git）での扱いの推奨はどれですか？",
      options: [
        "アプリケーション（バイナリ）では再現可能なビルドのためコミットすることが推奨される",
        "どんなプロジェクトでも必ず .gitignore に追加する",
        "Cargo.toml の代わりに Cargo.lock だけをコミットする",
        "手動で編集して依存を追加する",
      ],
      answer: 0,
      explanation:
        "バイナリ（アプリ）ではどの環境でも同じ依存バージョンでビルドできるよう Cargo.lock をコミットします。一方、ライブラリクレートでは利用側の解決を妨げないためコミットしないのが一般的です。",
    },
  ],
  lessons: {
    "cargo-basics": {
      id: "cargo-basics",
      summaryTitle: "CargoとCargo.tomlの基本",
      summaryBody:
        "CargoはRustのビルドツール兼パッケージマネージャです。プロジェクト作成（cargo new）、型チェック（cargo check）、ビルド（cargo build）、実行（cargo run）、テスト（cargo test）までを単一のツールで完結できます。プロジェクト設定はルートの Cargo.toml に記述します。",
      keyPoints: [
        "cargo check はバイナリを生成せず高速にコンパイルエラーを検証できる",
        "cargo build --release は最適化を有効にした本番向けビルドを行う",
        "src/main.rs はバイナリクレート、src/lib.rs はライブラリクレートのエントリポイント",
        "Cargo.toml の [package]・[dependencies]・[dev-dependencies] で設定と依存を管理する",
      ],
      notes: [
        {
          title: "基本的な Cargo.toml の構成",
          body: "パッケージのメタデータ、Rustエディション、依存クレートをTOML形式で宣言します。",
          codeSnippet: {
            label: "Cargo.toml",
            code: `[package]
name = "hello_app"
version = "0.1.0"
edition = "2021"

[dependencies]
# 本番・開発共通の依存クレート

[dev-dependencies]
# テスト・ベンチマーク専用の依存クレート`,
          },
        },
        {
          title: "よく使うCargoコマンド一覧",
          body: "日常開発では以下のコマンドを頻繁に利用します。",
          bullets: [
            "cargo new my_app : 新規バイナリプロジェクトを作成（--lib でライブラリ）",
            "cargo check : バイナリ生成を省いて最速で型・借用チェックを実行",
            "cargo run -- arg1 : ビルドして引数を渡して実行",
            "cargo test / cargo doc --open : テスト実行・ドキュメント生成",
          ],
        },
      ],
      examples: [
        {
          title: "コマンドライン引数と環境情報の取得",
          description:
            "cargo run 実行時に環境変数やコンパイル時マクロ（env!）でパッケージ情報を扱う例です。",
          code: `fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let mode = if cfg!(debug_assertions) { "debug" } else { "release" };

    println!("ビルドモード: {}", mode);
    println!("追加引数の数: {}", args.len());
}`,
          expectedOutput: `ビルドモード: debug
追加引数の数: 0`,
          height: "230px",
        },
        {
          title: "cfg! マクロによるビルド条件分岐",
          description:
            "CargoのビルドプロファイルやターゲットOSに応じた条件分岐を標準マクロで記述できます。",
          code: `fn target_family() -> &'static str {
    if cfg!(unix) {
        "unix"
    } else if cfg!(windows) {
        "windows"
    } else {
        "other"
    }
}

fn main() {
    let family = target_family();
    println!("ターゲット検出OK: {}", !family.is_empty());
}`,
          expectedOutput: "ターゲット検出OK: true",
          height: "260px",
        },
      ],
    },
    "modules-pub": {
      id: "modules-pub",
      summaryTitle: "モジュール定義と可視性制御（pub / pub(crate)）",
      summaryBody:
        "mod キーワードでコードの名前空間を階層的に整理できます。Rustはデフォルトプライベートを採用しており、構造体自体を pub にしても各フィールドは個別に pub を付けない限り外部から直接変更できません。これにより不変条件を安全に守れます。",
      keyPoints: [
        "構造体のフィールドはデフォルト非公開。コンストラクタ経由での生成を強制できる",
        "enum に pub を付けると、そのすべてのバリアントが自動的に公開される",
        "pub(crate) を使うと『同じクレート内からは使えるが外部には公開しない』制御ができる",
        "子モジュールは親モジュールのプライベート要素にもアクセスできる",
      ],
      examples: [
        {
          title: "プライベートフィールドによる不変条件の保護",
          description:
            "温度を絶対零度未満にできないようフィールドを非公開にし、検証付きコンストラクタだけを公開します。",
          code: `mod thermo {
    pub struct Celsius {
        value: f64,
    }

    impl Celsius {
        pub fn new(value: f64) -> Option<Self> {
            if value >= -273.15 {
                Some(Self { value })
            } else {
                None
            }
        }

        pub fn value(&self) -> f64 {
            self.value
        }
    }
}

fn main() {
    let valid = thermo::Celsius::new(25.0);
    let invalid = thermo::Celsius::new(-300.0);
    println!("25.0℃ -> {:?}", valid.map(|c| c.value()));
    println!("-300.0℃ -> {}", invalid.is_some());
}`,
          expectedOutput: `25.0℃ -> Some(25.0)
-300.0℃ -> false`,
          height: "360px",
        },
        {
          title: "pub(crate) と pub(super) による段階的な可視性",
          description:
            "親モジュール限定（pub(super)）やクレート内限定（pub(crate)）のヘルパーを組み合わせて整理します。",
          code: `mod service {
    pub(crate) fn run() -> String {
        format!("result={}", internal::secret_code())
    }

    mod internal {
        pub(super) fn secret_code() -> i32 {
            42
        }
    }
}

fn main() {
    println!("{}", service::run());
}`,
          expectedOutput: "result=42",
          height: "260px",
        },
      ],
    },
    "use-paths": {
      id: "use-paths",
      summaryTitle: "use・パス解決・エイリアスと再エクスポート",
      summaryBody:
        "モジュール内のアイテムは crate::（絶対パス）、super::（親モジュール）、self::（現在モジュール）で参照できます。use 宣言でスコープへ持ち込むことで記述を簡潔にし、名前衝突は as エイリアスで回避します。",
      keyPoints: [
        "関数は親モジュールまで use して `module::func()` と呼び、型は直接 use するのがRustの慣習",
        "use std::collections::{HashMap, HashSet}; のようにネストパスでまとめてインポートできる",
        "同名の型を扱うときは `use a::Result as AResult;` のように as で別名を付ける",
        "pub use で内部構造を隠しつつ外部へ分かりやすいパスで再エクスポートできる",
      ],
      examples: [
        {
          title: "crate::・super::・self:: の使い分け",
          description:
            "入れ子のモジュールから親やルート定義の関数を呼び出すパス解決の例です。",
          code: `fn root_tag() -> &'static str {
    "ROOT"
}

mod app {
    fn app_tag() -> &'static str {
        "APP"
    }

    pub mod worker {
        pub fn report() -> String {
            format!("{}:{}:{}", crate::root_tag(), super::app_tag(), self::local_tag())
        }

        fn local_tag() -> &'static str {
            "WORKER"
        }
    }
}

fn main() {
    println!("{}", app::worker::report());
}`,
          expectedOutput: "ROOT:APP:WORKER",
          height: "310px",
        },
        {
          title: "as エイリアスによる同名アイテムの衝突回避",
          description:
            "異なるモジュールにある同名の Config 構造体を as で区別して利用します。",
          code: `mod db {
    pub struct Config {
        pub host: &'static str,
    }
}

mod cache {
    pub struct Config {
        pub ttl_sec: u32,
    }
}

use cache::Config as CacheConfig;
use db::Config as DbConfig;

fn main() {
    let db_cfg = DbConfig { host: "localhost" };
    let cache_cfg = CacheConfig { ttl_sec: 60 };
    println!("db={}, cache_ttl={}s", db_cfg.host, cache_cfg.ttl_sec);
}`,
          expectedOutput: "db=localhost, cache_ttl=60s",
          height: "310px",
        },
      ],
    },
    "crates-io": {
      id: "crates-io",
      summaryTitle: "クレート・依存管理・フィーチャーフラグ",
      summaryBody:
        "Rustのエコシステムでは crates.io に公開されているライブラリ（クレート）を Cargo.toml に追加するだけで利用できます。セマンティックバージョニング（SemVer）による安全なバージョン指定と、必要な機能だけを有効化する features 仕組みを理解することが重要です。",
      keyPoints: [
        "cargo add <crate> で最新バージョンの依存を Cargo.toml へ自動追加できる",
        "default-features = false と features = [...] でコンパイル時間とバイナリサイズを削減できる",
        "0.x 系ではマイナーバージョンアップ（0.1 -> 0.2）が破壊的変更とみなされる",
        "ライブラリ内部でも #[cfg(feature = \"...\")] で任意機能のコンパイルを切り替えられる",
      ],
      notes: [
        {
          title: "Cargo.toml での依存指定と feature 活用例",
          body: "最小限の feature だけを有効化し、開発時専用クレートを分離する実践的な書き方です。",
          codeSnippet: {
            label: "Cargo.toml",
            code: `[dependencies]
serde = { version = "1.0", features = ["derive"] }
tokio = { version = "1", default-features = false, features = ["rt-multi-thread", "macros"] }

[features]
default = ["json"]
json = []
metrics = []`,
          },
        },
      ],
      examples: [
        {
          title: "セマンティックバージョン構造体の比較ロジック",
          description:
            "SemVer（major.minor.patch）の互換判定ロジックを標準ライブラリのみで実装して挙動を確認します。",
          code: `#[derive(Debug)]
struct SemVer {
    major: u32,
    minor: u32,
    patch: u32,
}

impl SemVer {
    fn is_compatible_with(&self, required: &SemVer) -> bool {
        if required.major > 0 {
            self.major == required.major
                && (self.minor, self.patch) >= (required.minor, required.patch)
        } else {
            self.major == 0 && self.minor == required.minor && self.patch >= required.patch
        }
    }
}

fn main() {
    let req = SemVer { major: 1, minor: 2, patch: 0 };
    let v1 = SemVer { major: 1, minor: 5, patch: 2 };
    let v2 = SemVer { major: 2, minor: 0, patch: 0 };

    println!("1.5.2 は ^1.2.0 と互換: {}", v1.is_compatible_with(&req));
    println!("2.0.0 は ^1.2.0 と互換: {}", v2.is_compatible_with(&req));
}`,
          expectedOutput: `1.5.2 は ^1.2.0 と互換: true
2.0.0 は ^1.2.0 と互換: false`,
          height: "360px",
        },
        {
          title: "モジュールでフィーチャー構成を模した機能切り替え",
          description:
            "設定フラグによって有効な機能セットを管理し、必須機能とオプション機能を分ける設計パターンです。",
          code: `struct FeatureFlags {
    json: bool,
    metrics: bool,
}

fn describe_build(flags: &FeatureFlags) -> Vec<&'static str> {
    let mut enabled = vec!["core"];
    if flags.json {
        enabled.push("json");
    }
    if flags.metrics {
        enabled.push("metrics");
    }
    enabled
}

fn main() {
    let flags = FeatureFlags { json: true, metrics: false };
    println!("有効機能: {:?}", describe_build(&flags));
}`,
          expectedOutput: `有効機能: ["core", "json"]`,
          height: "280px",
        },
      ],
    },
    workspaces: {
      id: "workspaces",
      summaryTitle: "Cargoワークスペースによるマルチクレート管理",
      summaryBody:
        "規模が大きくなったアプリケーションは、ドメインモデル・CLI・Web API・共通ユーティリティなどを別々のクレートに分割し、1つの Cargo ワークスペースで統合管理します。共通の Cargo.lock と target/ を共有でき、依存バージョンを [workspace.dependencies] で一元管理できます。",
      keyPoints: [
        "ルートの Cargo.toml に [workspace] と members = [...] を定義する",
        "workspace.dependencies を使うと、全メンバークレートで依存バージョンを揃えられる",
        "cargo test --workspace や cargo run -p <member> で全体・個別操作を使い分けられる",
        "クレート分割により変更のないクレートの再コンパイルを避け、ビルド時間を短縮できる",
      ],
      notes: [
        {
          title: "ワークスペースの Cargo.toml 構成例",
          body: "仮想マニフェスト（[package] を持たないルート Cargo.toml）で複数クレートを束ねる構成が一般的です。",
          codeSnippet: {
            label: "Cargo.toml（ワークスペースルート）",
            code: `[workspace]
resolver = "2"
members = [
    "crates/domain",
    "crates/api",
    "crates/cli",
]

[workspace.dependencies]
serde = { version = "1.0", features = ["derive"] }`,
          },
        },
        {
          title: "メンバー側からの参照方法",
          body: "同じワークスペース内の別クレートは path 指定、共通外部依存は workspace = true で参照します。",
          codeSnippet: {
            label: "crates/cli/Cargo.toml",
            code: `[package]
name = "cli"
version = "0.1.0"
edition = "2021"

[dependencies]
domain = { path = "../domain" }
serde = { workspace = true }`,
          },
        },
      ],
      examples: [
        {
          title: "domain クレートと app クレートの責務分離イメージ",
          description:
            "純粋なビジネスロジック（domain）と入出力（app）をモジュール境界で分離する構成例です。",
          code: `mod domain {
    pub struct Task {
        pub title: String,
        pub done: bool,
    }

    impl Task {
        pub fn new(title: &str) -> Self {
            Self { title: title.to_string(), done: false }
        }

        pub fn complete(&mut self) {
            self.done = true;
        }
    }
}

mod cli {
    use crate::domain::Task;

    pub fn format_task(task: &Task) -> String {
        let mark = if task.done { "[x]" } else { "[ ]" };
        format!("{} {}", mark, task.title)
    }
}

fn main() {
    let mut t = domain::Task::new("ワークスペースを整理する");
    println!("{}", cli::format_task(&t));
    t.complete();
    println!("{}", cli::format_task(&t));
}`,
          expectedOutput: `[ ] ワークスペースを整理する
[x] ワークスペースを整理する`,
          height: "360px",
        },
        {
          title: "ワークスペース内の依存グラフ検証イメージ",
          description:
            "複数クレート間の依存関係から、各クレートが依存しているメンバー数を集計する例です。",
          code: `fn main() {
    let deps = [
        ("domain", vec![]),
        ("storage", vec!["domain"]),
        ("api", vec!["domain", "storage"]),
        ("cli", vec!["domain"]),
    ];

    for (crate_name, requires) in &deps {
        println!("{}: 依存数={}", crate_name, requires.len());
    }
}`,
          expectedOutput: `domain: 依存数=0
storage: 依存数=1
api: 依存数=2
cli: 依存数=1`,
          height: "250px",
        },
      ],
    },
  },
};
