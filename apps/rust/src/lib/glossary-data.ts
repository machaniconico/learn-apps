export interface GlossaryTerm {
  term: string;
  reading?: string;
  category: "基礎" | "所有権・型" | "トレイト・関数" | "並行処理" | "ツール・エコシステム" | "Tauri";
  description: string;
  example?: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // 基礎
  {
    term: "let / mut",
    reading: "レット・ミュート",
    category: "基礎",
    description: "Rustの変数はデフォルトで不変（immutable）。値を再代入・変更したい場合のみ `let mut` を明示する。",
    example: "let x = 5; let mut y = 10; y += 1;",
  },
  {
    term: "シャドーイング（Shadowing）",
    reading: "シャドーイング",
    category: "基礎",
    description: "同じ名前の変数を `let` で再宣言して覆い隠す仕組み。`mut` と異なり型を変更することもできる。",
    example: 'let x = "42"; let x: i32 = x.parse().unwrap();',
  },
  {
    term: "match式",
    reading: "マッチしき",
    category: "基礎",
    description: "値をパターンに照合して分岐する式。コンパイラが全パターンの網羅性をチェックするため、分岐漏れを防げる。",
    example: 'match status { 200 => "OK", 404 => "Not Found", _ => "Other" }',
  },
  {
    term: "マクロ（!）",
    reading: "マクロ",
    category: "基礎",
    description: "`println!` や `vec!` のように末尾に `!` が付く構文。コンパイル時にコードを展開・生成する。",
    example: 'println!("Hello, {}!", name); let v = vec![1, 2, 3];',
  },
  // 所有権・型
  {
    term: "所有権（Ownership）",
    reading: "しょゆうけん",
    category: "所有権・型",
    description: "Rustのメモリ管理の中核概念。各値には唯一の所有者が存在し、所有者がスコープを抜けると値が自動的に解放（Drop）される。",
    example: 'let s1 = String::from("rust"); let s2 = s1; // s1はムーブ済み',
  },
  {
    term: "借用（Borrowing）",
    reading: "しゃくよう",
    category: "所有権・型",
    description: "所有権を移動させずに参照（`&T` や `&mut T`）を通じて値を利用する仕組み。不変参照は複数同時OK、可変参照は同時に1つのみ。",
    example: "fn len(s: &String) -> usize { s.len() }",
  },
  {
    term: "ライフタイム（Lifetime）",
    reading: "ライフタイム",
    category: "所有権・型",
    description: "参照が有効であるスコープの期間。コンパイラの借用チェッカーがダングリング参照を防ぐために検証し、必要に応じて `'a` で注釈する。",
    example: "fn longest<'a>(x: &'a str, y: &'a str) -> &'a str",
  },
  {
    term: "Option<T>",
    reading: "オプション",
    category: "所有権・型",
    description: "値の有無を安全に表現する標準enum。`Some(T)` または `None` を取り、null参照エラーをコンパイル時に防ぐ。",
    example: "let maybe: Option<i32> = Some(42);",
  },
  {
    term: "Result<T, E>",
    reading: "リザルト",
    category: "所有権・型",
    description: "成功 `Ok(T)` または失敗 `Err(E)` を表現する標準enum。`?` 演算子で簡潔にエラーを呼び出し元へ伝播できる。",
    example: 'fn parse_id(s: &str) -> Result<u32, std::num::ParseIntError> { Ok(s.parse()?) }',
  },
  {
    term: "スライス（&str / &[T]）",
    reading: "スライス",
    category: "所有権・型",
    description: "文字列や配列・ベクタの連続した一部分を所有権なしで参照する型。",
    example: 'let s = String::from("hello world"); let hello: &str = &s[0..5];',
  },
  // トレイト・関数
  {
    term: "トレイト（Trait）",
    reading: "トレイト",
    category: "トレイト・関数",
    description: "型が実装すべきメソッド群（振る舞い）を定義する仕組み。他言語のインターフェースに近く、ジェネリクスの境界制約にも使われる。",
    example: "trait Greet { fn hello(&self) -> String; }",
  },
  {
    term: "トレイト境界（Trait Bound）",
    reading: "トレイトきょうかい",
    category: "トレイト・関数",
    description: "ジェネリック型パラメータ `T` が満たすべきトレイトを指定する制約。`T: Display + Clone` や `where` 句で記述する。",
    example: "fn show<T: std::fmt::Display>(v: T) { println!(\"{}\", v); }",
  },
  {
    term: "ゼロコスト抽象化",
    reading: "ゼロコストちゅうしょうか",
    category: "トレイト・関数",
    description: "イテレータやジェネリクスなどの高水準な抽象構文を使っても、コンパイル時の単相化と最適化により手書きループと同等の実行速度になる設計思想。",
    example: "let sum: i32 = (1..=100).filter(|n| n % 2 == 0).sum();",
  },
  {
    term: "#[derive(...)]",
    reading: "ディライブ",
    category: "トレイト・関数",
    description: "`Debug`・`Clone`・`PartialEq`・`Serialize` などの定型トレイト実装をコンパイル時に自動生成する属性マクロ。",
    example: "#[derive(Debug, Clone, PartialEq)] struct User { id: u32 }",
  },
  // 並行処理
  {
    term: "Arc<Mutex<T>>",
    reading: "アーク・ミューテックス",
    category: "並行処理",
    description: "複数スレッド間で可変状態を安全に共有するRustの定番パターン。`Arc` で所有権を共有し、`Mutex` で排他制御を行う。",
    example: "let counter = Arc::new(Mutex::new(0));",
  },
  {
    term: "Send / Sync",
    reading: "センド・シンク",
    category: "並行処理",
    description: "スレッド安全性を型システムで表現するマーカートレイト。`Send` は別スレッドへ所有権移動可能、`Sync` は複数スレッドから参照共有可能を意味する。",
  },
  {
    term: "async / await",
    reading: "アシンク・アウェイト",
    category: "並行処理",
    description: "`Future` トレイトに基づく非同期構文。Tokioなどの非同期ランタイム上で大量のI/O処理を軽量に並行実行できる。",
    example: "async fn fetch_data() -> Result<String, Error> { ... }",
  },
  // ツール・エコシステム
  {
    term: "Cargo",
    reading: "カーゴ",
    category: "ツール・エコシステム",
    description: "Rust公式のビルドツール兼パッケージマネージャ。`cargo new`・`cargo build`・`cargo test`・`cargo clippy` などでプロジェクトを一貫管理する。",
    example: "cargo new my_app && cd my_app && cargo run",
  },
  {
    term: "クレート（Crate）",
    reading: "クレート",
    category: "ツール・エコシステム",
    description: "Rustのコンパイル・配布単位。バイナリクレートとライブラリクレートがあり、公開レジストリ crates.io で共有される。",
  },
  {
    term: "Serde",
    reading: "サーデ",
    category: "ツール・エコシステム",
    description: "Rust標準的なシリアライズ／デシリアライズフレームワーク。JSON・TOML・YAMLなどのデータ変換を `#[derive(Serialize, Deserialize)]` で実現する。",
    example: "#[derive(Serialize, Deserialize)] struct Config { port: u16 }",
  },
  {
    term: "Clippy",
    reading: "クリッピー",
    category: "ツール・エコシステム",
    description: "Rust公式のリンター。バグの温床や非イディオマティックな記述を検出し、改善案を提示してくれる。",
    example: "cargo clippy -- -D warnings",
  },
  // Tauri
  {
    term: "Tauri v2",
    reading: "タウリ",
    category: "Tauri",
    description: "Web技術（HTML/CSS/JS/TS）でUIを、Rustでバックエンドを構築するクロスプラットフォームアプリフレームワーク。OS標準WebViewを使い軽量で、v2からはiOS/Androidにも対応。",
  },
  {
    term: "#[tauri::command]",
    reading: "タウリ・コマンド",
    category: "Tauri",
    description: "Rust関数をフロントエンドから `invoke()` で呼び出せるIPCハンドラとして公開する属性マクロ。引数・戻り値はSerdeで自動変換される。",
    example: '#[tauri::command]\nfn greet(name: &str) -> String { format!("Hello, {}!", name) }',
  },
  {
    term: "IPC（プロセス間通信）",
    reading: "アイピーシー",
    category: "Tauri",
    description: "TauriにおいてWebView（フロントエンド）とRustコア（バックエンド）間でデータやイベントをやり取りする通信レイヤー。CommandsとEventsの2種類がある。",
  },
  {
    term: "tauri::State<T>",
    reading: "タウリ・ステート",
    category: "Tauri",
    description: "Tauriアプリ全体で共有する状態（DB接続や設定など）をコマンドへDI（依存性注入）する仕組み。可変状態には `Mutex<T>` と組み合わせる。",
    example: "fn count(state: tauri::State<'_, Mutex<AppState>>) -> u32",
  },
  {
    term: "Capabilities / Permissions",
    reading: "ケイパビリティ・パーミッション",
    category: "Tauri",
    description: "Tauri v2のセキュリティモデル。`src-tauri/capabilities/*.json` でウィンドウごとに許可するコマンドやプラグイン権限を最小権限の原則で宣言する。",
  },
  {
    term: "tauri.conf.json",
    reading: "タウリ・コンフ・ジェイソン",
    category: "Tauri",
    description: "Tauriアプリのメタデータ・ウィンドウ設定・ビルドコマンド・バンドル設定・CSPなどを一元管理する設定ファイル。",
  },
  {
    term: "Channel（Tauri v2）",
    reading: "チャネル",
    category: "Tauri",
    description: "Tauri v2で導入された高速なストリーミング通信プリミティブ。ダウンロード進捗やログ出力など順序保証が必要な大量データ送信に適する。",
  },
];
