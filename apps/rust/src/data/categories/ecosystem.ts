import type { CategoryContent } from "../types";

export const ecosystemCategory: CategoryContent = {
  id: "ecosystem",
  intro:
    "Rustの魅力は言語仕様だけでなく、成熟したエコシステムと強力な標準ツールチェーンにあります。データ変換のSerde、CLIのclap、Web APIのAxum、C言語連携を担うunsafe/FFI、そしてコード品質を支えるrustfmt・Clippyまで、実務開発に欠かせない実践知識を学びます。",
  overviewExamples: [
    {
      title: "型安全なデータシリアライズ設計（Serdeの考え方をstdで体験）",
      description:
        "トレイトを通じて構造体をJSON文字列へ変換する、SerdeのSerializeトレイトの基本設計を標準ライブラリだけで再現します。",
      code: `trait ToJson {
    fn to_json(&self) -> String;
}

struct User {
    id: u32,
    name: String,
    active: bool,
}

impl ToJson for User {
    fn to_json(&self) -> String {
        format!(
            r#"{{"id":{},"name":"{}","active":{}}}"#,
            self.id, self.name, self.active
        )
    }
}

fn main() {
    let user = User {
        id: 1,
        name: String::from("Taro"),
        active: true,
    };
    println!("{}", user.to_json());
}`,
      expectedOutput: `{"id":1,"name":"Taro","active":true}`,
    },
    {
      title: "最小HTTPルーター設計（Axumのハンドラ・ルーティング構造を再現）",
      description:
        "メソッドとパスからハンドラ関数をディスパッチし、レスポンスを返すWebフレームワークの基本構造を確認します。",
      code: `use std::collections::HashMap;

type Handler = fn(&str) -> (u16, String);

struct Router {
    routes: HashMap<(&'static str, &'static str), Handler>,
}

impl Router {
    fn new() -> Self {
        Self { routes: HashMap::new() }
    }

    fn route(mut self, method: &'static str, path: &'static str, h: Handler) -> Self {
        self.routes.insert((method, path), h);
        self
    }

    fn call(&self, method: &str, path: &str, body: &str) -> (u16, String) {
        match self.routes.get(&(method, path)) {
            Some(handler) => handler(body),
            None => (404, "Not Found".to_string()),
        }
    }
}

fn health(_: &str) -> (u16, String) {
    (200, "ok".to_string())
}

fn echo(body: &str) -> (u16, String) {
    (200, format!("echo: {}", body))
}

fn main() {
    let app = Router::new()
        .route("GET", "/health", health)
        .route("POST", "/echo", echo);

    let r1 = app.call("GET", "/health", "");
    let r2 = app.call("POST", "/echo", "hello");
    let r3 = app.call("GET", "/missing", "");
    println!("{} {}", r1.0, r1.1);
    println!("{} {}", r2.0, r2.1);
    println!("{} {}", r3.0, r3.1);
}`,
      expectedOutput: `200 ok
200 echo: hello
404 Not Found`,
    },
  ],
  quiz: [
    {
      question: "Serdeで構造体をJSONへ変換（シリアライズ）かつJSONから復元（デシリアライズ）するために付与するderiveマクロはどれですか？",
      options: [
        "#[derive(JsonEncode, JsonDecode)]",
        "#[derive(Serialize, Deserialize)]",
        "#[derive(ToString, FromStr)]",
        "#[derive(Format, Parse)]",
      ],
      answer: 1,
      explanation:
        "Serdeでは #[derive(Serialize, Deserialize)] を付与することで、JSON・TOML・YAML・MessagePackなど多様なフォーマットと相互変換できます。",
    },
    {
      question: "clapのderive APIで、コマンドライン引数を解析して構造体インスタンスを得るメソッドはどれですか？",
      options: ["Args::new()", "Args::from_env()", "Args::parse()", "Args::build()"],
      answer: 2,
      explanation:
        "#[derive(Parser)] を付けた構造体では clap::Parser トレイトが実装され、Args::parse() で引数解析・バリデーション・--help生成を一括実行できます。",
    },
    {
      question: "Axumフレームワークのハンドラ引数における Extractor（例: Path<u64>, Json<T>, State<AppState>）の役割は何ですか？",
      options: [
        "データベースのマイグレーションを自動実行する",
        "HTTPリクエストのパス・ボディ・共有状態などを型安全に抽出してハンドラへ渡す",
        "フロントエンドのHTMLテンプレートを自動生成する",
        "TLS証明書を自動更新する",
      ],
      answer: 1,
      explanation:
        "AxumのExtractorは FromRequest / FromRequestParts トレイトを実装しており、リクエスト情報や共有状態を型安全に取り出し、不正な入力時は自動で400等のレスポンスを返します。",
    },
    {
      question: "unsafe ブロック内であっても解除されない（通常通り維持される）Rustのルールはどれですか？",
      options: [
        "生ポインタ（*const T / *mut T）の参照外し",
        "借用チェッカーと所有権のルール",
        "extern \"C\" 関数の呼び出し",
        "unsafeトレイトの実装",
      ],
      answer: 1,
      explanation:
        "unsafeは借用チェッカーを無効化しません。生ポインタの参照外しなど5つの特定操作のみを許可し、通常の参照に対する借用規則や型チェックはそのまま維持されます。",
    },
    {
      question: "Rustの標準ツールチェーンにおいて、より慣用的な書き方や潜在的なバグを警告してくれるリンターはどれですか？",
      options: ["rustfmt", "rustdoc", "Clippy（cargo clippy）", "rustup"],
      answer: 2,
      explanation:
        "Clippyは数百種類以上のリントルールを備えており、非効率なcloneや冗長な記述、バグになりやすいパターンを検出して改善案を提示してくれます。",
    },
  ],
  lessons: {
    "serde-json": {
      id: "serde-json",
      summaryTitle: "Serdeとserde_jsonによる高速・型安全なデータ変換",
      summaryBody:
        "Serde（SERialize / DEserialize）はRustのデータ構造とJSON・YAML・TOMLなどの外部フォーマットをゼロコピーに近い高速さで相互変換する標準的フレームワークです。",
      keyPoints: [
        "#[derive(Serialize, Deserialize)] で構造体やenumにシリアライズ・デシリアライズを自動実装",
        "#[serde(rename_all = \"camelCase\")] や #[serde(default)] などの属性で外部APIスキーマに柔軟に対応",
        "データモデル（Serde本体）とフォーマット（serde_json, toml等）が分離されているため汎用性が高い",
        "serde_json::to_string / serde_json::from_str で型安全にJSONと相互変換できる",
      ],
      notes: [
        {
          title: "実務での Serde + serde_json コード例",
          body: "Cargo.toml に `serde = { version = \"1\", features = [\"derive\"] }` と `serde_json = \"1\"` を追加して利用します。",
          codeSnippet: {
            label: "SerdeによるJSONシリアライズ・デシリアライズ（実務コード）",
            code: `use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct UserProfile {
    user_id: u64,
    display_name: String,
    #[serde(default)]
    is_admin: bool,
}

fn main() -> Result<(), serde_json::Error> {
    let raw = r#"{"userId": 42, "displayName": "Hanako"}"#;
    let user: UserProfile = serde_json::from_str(raw)?;
    let json = serde_json::to_string_pretty(&user)?;
    println!("{}", json);
    Ok(())
}`,
          },
        },
      ],
      examples: [
        {
          title: "構造体からJSONへのシリアライズとフィールド名変換（std実装）",
          description:
            "スネークケースのフィールドをキャメルケースのJSONキーへ変換する #[serde(rename_all = \"camelCase\")] の挙動を標準ライブラリで再現します。",
          code: `fn to_camel_case(snake: &str) -> String {
    let mut out = String::new();
    let mut upper_next = false;
    for ch in snake.chars() {
        if ch == '_' {
            upper_next = true;
        } else if upper_next {
            out.push(ch.to_ascii_uppercase());
            upper_next = false;
        } else {
            out.push(ch);
        }
    }
    out
}

fn main() {
    let fields = [("user_id", "42"), ("display_name", r#""Hanako""#), ("is_admin", "false")];
    let body: Vec<String> = fields
        .iter()
        .map(|(k, v)| format!(r#""{}":{}"#, to_camel_case(k), v))
        .collect();
    println!("{{{}}}", body.join(","));
}`,
          expectedOutput: `{"userId":42,"displayName":"Hanako","isAdmin":false}`,
        },
        {
          title: "キー・バリュー形式からの型安全なデシリアライズ（std実装）",
          description:
            "テキストデータからデフォルト値補完とエラーハンドリング付きで構造体を復元するデシリアライズの仕組みを確認します。",
          code: `#[derive(Debug)]
struct Config {
    host: String,
    port: u16,
    debug: bool,
}

fn parse_config(input: &str) -> Result<Config, String> {
    let mut host = None;
    let mut port = Some(8080u16); // #[serde(default)] 相当
    let mut debug = false;

    for line in input.lines() {
        let Some((k, v)) = line.split_once('=') else { continue };
        match k.trim() {
            "host" => host = Some(v.trim().to_string()),
            "port" => port = Some(v.trim().parse().map_err(|_| "portが不正です")?),
            "debug" => debug = v.trim() == "true",
            _ => {}
        }
    }

    Ok(Config {
        host: host.ok_or("hostは必須です")?,
        port: port.unwrap(),
        debug,
    })
}

fn main() {
    let raw = "host=127.0.0.1\\ndebug=true\\n";
    let cfg = parse_config(raw).unwrap();
    println!("host={} port={} debug={}", cfg.host, cfg.port, cfg.debug);
}`,
          expectedOutput: `host=127.0.0.1 port=8080 debug=true`,
        },
      ],
    },
    "cli-clap": {
      id: "cli-clap",
      summaryTitle: "clapによる型安全なCLIアプリケーション開発",
      summaryBody:
        "Rustは単一バイナリで高速に起動するためCLIツール開発と非常に相性が良いです。clapクレートのderive APIを使えば、構造体とenumの定義だけで引数パース・型変換・サブコマンド・--help生成が完結します。",
      keyPoints: [
        "#[derive(Parser)] と #[arg(short, long, default_value_t = ...)] でオプションを宣言的に定義",
        "#[derive(Subcommand)] で git commit / cargo build のようなサブコマンド構造をenumで表現",
        "/// ドキュメントコメントがそのまま --help の説明文として自動出力される",
        "不正な引数や型変換エラー時はわかりやすいエラーメッセージと終了コードで自動終了する",
      ],
      notes: [
        {
          title: "実務での clap derive API コード例",
          body: "Cargo.toml に `clap = { version = \"4\", features = [\"derive\"] }` を追加して利用します。",
          codeSnippet: {
            label: "clap によるCLI引数・サブコマンド定義（実務コード）",
            code: `use clap::{Parser, Subcommand};

/// シンプルなタスク管理CLI
#[derive(Parser, Debug)]
#[command(version, about)]
struct Cli {
    /// 詳細ログを有効にする
    #[arg(short, long)]
    verbose: bool,

    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand, Debug)]
enum Commands {
    /// タスクを追加する
    Add { title: String },
    /// タスク一覧を表示する
    List {
        #[arg(long, default_value_t = 10)]
        limit: usize,
    },
}

fn main() {
    let cli = Cli::parse();
    println!("{:?}", cli);
}`,
          },
        },
      ],
      examples: [
        {
          title: "std::env::args スタイルの引数パーサーを自作して理解する",
          description:
            "CLI引数配列からフラグ（--verbose）や値付きオプション（--count 3）を型安全な構造体へパースします。",
          code: `#[derive(Debug)]
struct CliArgs {
    name: String,
    count: usize,
    verbose: bool,
}

fn parse_args(args: &[&str]) -> Result<CliArgs, String> {
    let mut name = String::from("world");
    let mut count = 1usize;
    let mut verbose = false;
    let mut i = 0;

    while i < args.len() {
        match args[i] {
            "-v" | "--verbose" => verbose = true,
            "--name" => {
                i += 1;
                name = args.get(i).ok_or("--name には値が必要です")?.to_string();
            }
            "--count" => {
                i += 1;
                let raw = args.get(i).ok_or("--count には値が必要です")?;
                count = raw.parse().map_err(|_| "--count は正の整数を指定してください")?;
            }
            other => return Err(format!("不明なオプション: {}", other)),
        }
        i += 1;
    }

    Ok(CliArgs { name, count, verbose })
}

fn main() {
    let input = ["--name", "Rust", "--count", "2", "--verbose"];
    let parsed = parse_args(&input).unwrap();
    if parsed.verbose {
        println!("[verbose] parsed = {:?}", parsed);
    }
    for i in 1..=parsed.count {
        println!("{}: Hello, {}!", i, parsed.name);
    }
}`,
          expectedOutput: `[verbose] parsed = CliArgs { name: "Rust", count: 2, verbose: true }
1: Hello, Rust!
2: Hello, Rust!`,
        },
        {
          title: "enumによる型安全なサブコマンドディスパッチ",
          description:
            "clapの #[derive(Subcommand)] と同じ設計で、サブコマンドをenumに変換してmatchで網羅的に処理します。",
          code: `enum Command {
    Add { title: String },
    List { limit: usize },
}

fn parse_command(args: &[&str]) -> Result<Command, &'static str> {
    match args {
        ["add", title] => Ok(Command::Add { title: (*title).to_string() }),
        ["list", limit] => Ok(Command::List {
            limit: limit.parse().map_err(|_| "limitは数値で指定")?,
        }),
        _ => Err("使い方: add <title> | list <limit>"),
    }
}

fn run(cmd: Command) {
    match cmd {
        Command::Add { title } => println!("追加: {}", title),
        Command::List { limit } => println!("一覧表示: 最大{}件", limit),
    }
}

fn main() {
    run(parse_command(&["add", "Write docs"]).unwrap());
    run(parse_command(&["list", "5"]).unwrap());
}`,
          expectedOutput: `追加: Write docs
一覧表示: 最大5件`,
        },
      ],
    },
    "web-axum": {
      id: "web-axum",
      summaryTitle: "AxumによるモジュラーなWeb API開発",
      summaryBody:
        "AxumはTokioチームが開発するWebフレームワークです。マクロに頼らない型安全なルーティング、Extractorによるリクエスト抽出、Towerミドルウェアエコシステムとの完全統合が特徴です。",
      keyPoints: [
        "Router::new().route(\"/users/{id}\", get(get_user)) のように直感的にルートを定義",
        "Path<T>・Query<T>・Json<T>・State<S> などのExtractorを引数に書くだけで型安全に値を取得",
        "IntoResponseトレイトにより (StatusCode, Json<T>) や独自エラー型をそのままレスポンスにできる",
        "tower-http の CORS・ログトレース・タイムアウト等のミドルウェアを .layer(...) で簡単に組み込める",
      ],
      notes: [
        {
          title: "実務での Axum API サーバー実装例",
          body: "Cargo.toml に `axum`, `tokio`, `serde` を追加して、共有状態付きJSON APIを簡潔に構築できます。",
          codeSnippet: {
            label: "Axumによる共有状態付きJSON API（実務コード）",
            code: `use axum::{
    extract::{Path, State},
    http::StatusCode,
    routing::{get, post},
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};

#[derive(Clone, Default)]
struct AppState {
    items: Arc<Mutex<Vec<String>>>,
}

#[derive(Deserialize)]
struct CreateItem {
    name: String,
}

#[derive(Serialize)]
struct ItemResponse {
    id: usize,
    name: String,
}

async fn create_item(
    State(state): State<AppState>,
    Json(payload): Json<CreateItem>,
) -> (StatusCode, Json<ItemResponse>) {
    let mut items = state.items.lock().unwrap();
    let id = items.len();
    items.push(payload.name.clone());
    (StatusCode::CREATED, Json(ItemResponse { id, name: payload.name }))
}

async fn get_item(
    State(state): State<AppState>,
    Path(id): Path<usize>,
) -> Result<String, StatusCode> {
    let items = state.items.lock().unwrap();
    items.get(id).cloned().ok_or(StatusCode::NOT_FOUND)
}

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/items", post(create_item))
        .route("/items/{id}", get(get_item))
        .with_state(AppState::default());

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}`,
          },
        },
      ],
      examples: [
        {
          title: "IntoResponseトレイト設計（ハンドラ戻り値の統一表現）",
          description:
            "Axumの IntoResponse と同様に、異なる型や Result を統一的な HTTP Response 型へ変換する設計を標準ライブラリで実装します。",
          code: `struct Response {
    status: u16,
    body: String,
}

trait IntoResponse {
    fn into_response(self) -> Response;
}

impl IntoResponse for &'static str {
    fn into_response(self) -> Response {
        Response { status: 200, body: self.to_string() }
    }
}

impl IntoResponse for (u16, String) {
    fn into_response(self) -> Response {
        Response { status: self.0, body: self.1 }
    }
}

impl<T: IntoResponse, E: IntoResponse> IntoResponse for Result<T, E> {
    fn into_response(self) -> Response {
        match self {
            Ok(ok) => ok.into_response(),
            Err(err) => err.into_response(),
        }
    }
}

fn get_user(id: u32) -> Result<(u16, String), (u16, String)> {
    if id == 1 {
        Ok((200, r#"{"id":1,"name":"Alice"}"#.to_string()))
    } else {
        Err((404, "user not found".to_string()))
    }
}

fn main() {
    let r1 = "healthy".into_response();
    let r2 = get_user(1).into_response();
    let r3 = get_user(99).into_response();

    for r in [r1, r2, r3] {
        println!("HTTP {} -> {}", r.status, r.body);
    }
}`,
          expectedOutput: `HTTP 200 -> healthy
HTTP 200 -> {"id":1,"name":"Alice"}
HTTP 404 -> user not found`,
        },
        {
          title: "共有状態（AppState）とミドルウェアチェインの実装",
          description:
            "Arc<Mutex<T>> で共有状態を保持しつつ、リクエスト前後をラップするミドルウェアパターンを体験します。",
          code: `use std::sync::{Arc, Mutex};

#[derive(Clone)]
struct AppState {
    hits: Arc<Mutex<u32>>,
}

fn handle_request(state: &AppState, path: &str) -> String {
    let mut hits = state.hits.lock().unwrap();
    *hits += 1;
    format!("path={} (total_hits={})", path, *hits)
}

fn with_logging<F>(path: &str, next: F) -> String
where
    F: FnOnce(&str) -> String,
{
    println!("[middleware] -> {}", path);
    let res = next(path);
    println!("[middleware] <- {}", res);
    res
}

fn main() {
    let state = AppState { hits: Arc::new(Mutex::new(0)) };
    let _ = with_logging("/api/ping", |p| handle_request(&state, p));
    let _ = with_logging("/api/users", |p| handle_request(&state, p));
}`,
          expectedOutput: `[middleware] -> /api/ping
[middleware] <- path=/api/ping (total_hits=1)
[middleware] -> /api/users
[middleware] <- path=/api/users (total_hits=2)`,
        },
      ],
    },
    "ffi-unsafe": {
      id: "ffi-unsafe",
      summaryTitle: "unsafeの5つの能力とFFI（C言語連携）の基本",
      summaryBody:
        "Rustは安全性を基本としつつも、OS API・ハードウェア制御・Cライブラリ連携（FFI）のために unsafe という明確な境界を提供します。unsafeブロックを最小限に閉じ込め、安全な抽象APIで包むのがRustの設計哲学です。",
      keyPoints: [
        "unsafeで許可される5つの操作: ①生ポインタ参照外し ②unsafe関数/FFI呼び出し ③可変static変数アクセス ④unsafeトレイト実装 ⑤unionフィールドアクセス",
        "unsafe内でも借用チェッカーや型システム自体は有効のまま維持される",
        "Cライブラリとの連携には #[repr(C)] と extern \"C\" を使い、ABI（メモリレイアウト・呼び出し規約）を合わせる",
        "C文字列の受け渡しには std::ffi::CString / CStr を利用してNUL終端を安全に扱う",
      ],
      notes: [
        {
          title: "Cライブラリ呼び出しと安全なラッパーの設計例",
          body: "FFIで外部のC関数を呼び出す際は、unsafeをそのまま公開せず、事前条件チェックを含む安全なRust関数でラップします。",
          codeSnippet: {
            label: "extern \"C\" によるC標準ライブラリ関数呼び出し例",
            code: `use std::ffi::c_int;

extern "C" {
    fn abs(input: c_int) -> c_int;
}

pub fn safe_c_abs(n: i32) -> i32 {
    // SAFETY: C標準ライブラリのabsはi32::MIN以外で未定義動作を起こさない
    assert_ne!(n, i32::MIN, "i32::MINはオーバーフローするため不可");
    unsafe { abs(n) }
}`,
          },
        },
      ],
      examples: [
        {
          title: "生ポインタの生成と unsafe ブロックによる安全な抽象化",
          description:
            "生ポインタ（*const T / *mut T）の作成自体は安全であり、参照外しのみが unsafe であることを確認します。",
          code: `fn split_at_mut_custom(slice: &mut [i32], mid: usize) -> (&mut [i32], &mut [i32]) {
    let len = slice.len();
    assert!(mid <= len, "midがスライス長を超えています");
    let ptr = slice.as_mut_ptr();

    // SAFETY: mid <= len を確認済みで、2つのスライスは重複しない領域を指す
    unsafe {
        (
            std::slice::from_raw_parts_mut(ptr, mid),
            std::slice::from_raw_parts_mut(ptr.add(mid), len - mid),
        )
    }
}

fn main() {
    let mut data = [1, 2, 3, 4, 5];
    let (left, right) = split_at_mut_custom(&mut data, 2);
    left[0] = 10;
    right[0] = 30;
    println!("left: {:?}, right: {:?}", left, right);
}`,
          expectedOutput: `left: [10, 2], right: [30, 4, 5]`,
        },
        {
          title: "CString / CStr と #[repr(C)] によるFFIデータ表現",
          description:
            "C言語と互換性のある構造体レイアウト（#[repr(C)]）とNUL終端文字列（CString / CStr）の安全な変換を確認します。",
          code: `use std::ffi::{CStr, CString};

#[repr(C)]
#[derive(Debug)]
struct PointC {
    x: f64,
    y: f64,
}

fn main() {
    let pt = PointC { x: 3.0, y: 4.0 };
    println!("PointC size={} bytes, val={:?}", std::mem::size_of::<PointC>(), pt);

    let c_string = CString::new("hello_ffi").expect("NULバイトを含まないこと");
    let c_str: &CStr = c_string.as_c_str();
    println!("bytes with NUL: {:?}", c_str.to_bytes_with_nul().len());
    println!("Rust str: {}", c_str.to_str().unwrap());
}`,
          expectedOutput: `PointC size=16 bytes, val=PointC { x: 3.0, y: 4.0 }
bytes with NUL: 10
Rust str: hello_ffi`,
        },
      ],
    },
    "toolchain-clippy": {
      id: "toolchain-clippy",
      summaryTitle: "rustfmt・Clippy・rustdocによる品質自動化",
      summaryBody:
        "Rustはrustupで管理される一貫した標準ツールチェーンを備えています。rustfmtでコードスタイルを統一し、Clippyでバグや非慣用的なコードを機械的に検出し、CIに組み込むことでチーム全体の品質を高水準に保てます。",
      keyPoints: [
        "cargo fmt で公式スタイルガイドに準拠した自動整形（CIでは cargo fmt --check を実行）",
        "cargo clippy --all-targets -- -D warnings で警告をエラー扱いにして品質ゲートを構築",
        "cargo doc --open でクレートと依存先すべてのHTMLドキュメントをローカル生成して閲覧可能",
        "Cargo.toml の [lints.clippy] セクションでワークスペース共通のリント方針を宣言できる",
      ],
      notes: [
        {
          title: "実務のCIチェックとCargo.tomlでのリント設定例",
          body: "CIパイプラインではフォーマット・リント・テストの3点を自動実行するのが定番です。",
          codeSnippet: {
            label: "CIコマンドと Cargo.toml の [lints] 設定",
            code: `# CIで実行する定番チェック
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace

# Cargo.toml でのリント設定例（Rust 1.74+）
[lints.clippy]
all = { level = "warn", priority = -1 }
unwrap_used = "warn"
dbg_macro = "warn"`,
          },
        },
      ],
      examples: [
        {
          title: "Clippyが推奨する慣用的なイテレータ・Option処理",
          description:
            "手動インデックスループや冗長な match を、Clippyが推奨する簡潔かつ安全なイディオムへ書き換えた比較例です。",
          code: `fn sum_even_squares(nums: &[i32]) -> i32 {
    // 慣用的: インデックス境界チェック不要で意図が明確
    nums.iter()
        .filter(|&&n| n % 2 == 0)
        .map(|&n| n * n)
        .sum()
}

fn greeting(name: Option<&str>) -> String {
    // match の代わりに unwrap_or を使う（clippy::manual_unwrap_or 対策）
    let target = name.unwrap_or("Guest");
    format!("Welcome, {}!", target)
}

fn main() {
    println!("偶数の二乗和: {}", sum_even_squares(&[1, 2, 3, 4, 5, 6]));
    println!("{}", greeting(Some("Rustacean")));
    println!("{}", greeting(None));
}`,
          expectedOutput: `偶数の二乗和: 56
Welcome, Rustacean!
Welcome, Guest!`,
        },
        {
          title: "属性によるリント制御（#[allow] / #[must_use]）の活用",
          description:
            "#[must_use] を付けると戻り値の無視をコンパイラが警告してくれるため、重要な結果の見落としを防止できます。",
          code: `#[must_use = "計算結果を使用してください"]
fn normalize_score(raw: i32) -> i32 {
    raw.clamp(0, 100)
}

#[allow(dead_code)]
fn legacy_helper() -> i32 {
    0
}

fn main() {
    let s1 = normalize_score(120);
    let s2 = normalize_score(-15);
    let s3 = normalize_score(78);
    println!("正規化スコア: {}, {}, {}", s1, s2, s3);
}`,
          expectedOutput: `正規化スコア: 100, 0, 78`,
        },
      ],
    },
  },
};
