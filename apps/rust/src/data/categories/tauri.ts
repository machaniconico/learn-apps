import type { CategoryContent } from "../types";

export const tauriCategory: CategoryContent = {
  id: "tauri",
  intro:
    "Tauri v2は、HTML/CSS/TypeScript（React・Vue・Svelteなど）でUIを構築し、Rustで高速・安全なバックエンドを実装するクロスプラットフォームアプリフレームワークです。OS標準のWebViewを活用するためバイナリが小さく、v2からはWindows/macOS/Linuxに加えてiOS/Androidにも対応しています。",
  overviewExamples: [
    {
      title: "Tauri v2の特徴をRustコードで確認する",
      description:
        "Electronとの構造的な違いと、Tauri v2が選ばれる主な理由を整理して出力してみましょう。",
      code: `struct FrameworkSpec {
    name: &'static str,
    renderer: &'static str,
    backend: &'static str,
    typical_size: &'static str,
}

fn main() {
    let frameworks = [
        FrameworkSpec {
            name: "Tauri v2",
            renderer: "OS標準 WebView (WRY)",
            backend: "Rust (メモリ安全・ネイティブ速度)",
            typical_size: "数MB〜10MB程度",
        },
        FrameworkSpec {
            name: "Electron",
            renderer: "同梱 Chromium",
            backend: "Node.js",
            typical_size: "100MB前後〜",
        },
    ];

    println!("=== デスクトップ/クロスプラットフォーム比較 ===");
    for f in &frameworks {
        println!("[{}]", f.name);
        println!("  UI描画 : {}", f.renderer);
        println!("  バックエンド: {}", f.backend);
        println!("  バンドル規模: {}", f.typical_size);
    }
}`,
      expectedOutput: `=== デスクトップ/クロスプラットフォーム比較 ===
[Tauri v2]
  UI描画 : OS標準 WebView (WRY)
  バックエンド: Rust (メモリ安全・ネイティブ速度)
  バンドル規模: 数MB〜10MB程度
[Electron]
  UI描画 : 同梱 Chromium
  バックエンド: Node.js
  バンドル規模: 100MB前後〜`,
    },
  ],
  quiz: [
    {
      question: "TauriアプリがElectronと比べてバイナリサイズとメモリ消費を大幅に抑えられる主な理由は？",
      options: [
        "Chromiumをアプリごとに同梱せず、OS標準のWebViewを利用するため",
        "HTMLやCSSを使わず独自GUIを描画するため",
        "JavaScriptを完全に禁止しているため",
        "クラウド上でUIをレンダリングしているため",
      ],
      answer: 0,
      explanation:
        "TauriはWindowsのWebView2、macOSのWKWebView、LinuxのWebKitGTKなどOS標準のWebView（WRY）を使うため、ブラウザ本体を同梱する必要がありません。",
    },
    {
      question: "Rustの関数をフロントエンドの `invoke()` から呼び出せるようにする属性マクロは？",
      options: ["#[tauri::export]", "#[tauri::command]", "#[tauri::ipc]", "#[tauri::route]"],
      answer: 1,
      explanation:
        "`#[tauri::command]` を付与し、`tauri::Builder::default().invoke_handler(tauri::generate_handler![...])` に登録することでフロントエンドから呼び出せます。",
    },
    {
      question: "Tauriバックエンドで複数のコマンドから安全に可変状態を共有する定番パターンは？",
      options: [
        "static mut 変数に直接書き込む",
        "`.manage(Mutex::new(AppState::default()))` と `tauri::State<'_, Mutex<AppState>>`",
        "毎コマンドごとにファイルへ保存する",
        "Rc<RefCell<AppState>> を `.manage()` に渡す",
      ],
      answer: 1,
      explanation:
        "Tauriの状態は複数スレッドからアクセスされる可能性があるため、`Send + Sync` を満たす `Mutex<T>`（または `RwLock<T>`）と `tauri::State` を組み合わせます。",
    },
    {
      question: "Tauri v2でダウンロード進捗やログ出力など、順序保証が必要な高頻度ストリーミング通信に推奨される仕組みは？",
      options: ["グローバルイベントのみ", "ipc::Channel", "ポーリング専用のタイマー", "localStorage"],
      answer: 1,
      explanation:
        "Tauri v2の `tauri::ipc::Channel<T>` はイベントよりも高速で順序が保証されており、ストリーミングデータ送信に最適です。",
    },
    {
      question: "Tauri v2でウィンドウごとに許可するコマンドやプラグイン権限を宣言する仕組みは？",
      options: [
        "src-tauri/capabilities/*.json（Capabilities / Permissions）",
        "Cargo.lock の自動生成ルール",
        "ブラウザの Cookie 設定",
        "環境変数 TAURI_ALLOW_ALL",
      ],
      answer: 0,
      explanation:
        "Tauri v2では Capabilities で「どのウィンドウに、どの権限・スコープを許可するか」を最小権限の原則で明示します。",
    },
    {
      question: "Tauri v2で新たに追加された主要なターゲットプラットフォームは？",
      options: [
        "iOS および Android（モバイル対応）",
        "MS-DOS のみ",
        "WebAssembly サーバーのみ",
        "BIOS ファームウェア",
      ],
      answer: 0,
      explanation:
        "Tauri v2ではデスクトップ（Windows/macOS/Linux）に加えて iOS / Android のビルドとモバイルプラグイン体系が公式サポートされました。",
    },
  ],
  lessons: {
    "tauri-overview": {
      id: "tauri-overview",
      summaryTitle: "Tauri v2のアーキテクチャ",
      summaryBody:
        "Tauriは「UIは生産性の高いWeb技術（React / Vue / Svelte / Solid など）」「OS連携・重い計算・ファイル操作・セキュリティ境界はRust」という役割分担で動作します。コア部分はウィンドウ管理を担う TAO と WebView 抽象化を担う WRY の上に構築され、フロントエンドとバックエンドは IPC（プロセス間通信）を介して安全にやり取りします。",
      keyPoints: [
        "OS標準WebView（Windows: WebView2 / macOS: WKWebView / Linux: WebKitGTK）を利用",
        "フロントエンドは任意のWebフレームワーク（Vite / Next.js静的出力など）をそのまま活用可能",
        "Rustバックエンドはネイティブ速度・低メモリ・コンパイル時メモリ安全性を提供",
        "Tauri v2ではデスクトップ3OSに加え、iOS / Android へのビルドも公式サポート",
      ],
      notes: [
        {
          title: "プロセス構造とデータフロー",
          body: "Tauriアプリは「Rustコアプロセス」と「WebViewプロセス」の2層で協調動作します。フロントエンドが直接OSのファイルシステムやプロセスへアクセスすることはなく、必ずRust側のコマンドまたは許可されたプラグインを経由します。",
          codeSnippet: {
            label: "Tauri v2 アーキテクチャ概観",
            code: `┌──────────────────────────────────────────┐
│  WebView (HTML / CSS / TypeScript UI)    │
│    - React / Vue / Svelte / Vanilla      │
│    - invoke("command", args)             │
└──────────────────┬───────────────────────┘
                   │ IPC (JSON / Channel / Events)
                   │ + Capabilities 権限チェック
┌──────────────────▼───────────────────────┐
│  Rust Core Process (src-tauri/)          │
│    - #[tauri::command] ハンドラ          │
│    - tauri::State (共有状態・DB接続)     │
│    - OS API / ファイル / 暗号化 / 並列処理│
└──────────────────────────────────────────┘`,
          },
        },
      ],
      examples: [
        {
          title: "Tauriの役割分担をシミュレートする",
          description:
            "フロントエンドからのリクエストをRustバックエンドが受け取り、処理結果を返す流れを標準Rustで体験しましょう。",
          code: `fn rust_backend_process(input: &str) -> String {
    let words: Vec<&str> = input.split_whitespace().collect();
    format!("単語数: {}, 文字数: {}", words.len(), input.chars().count())
}

fn main() {
    let frontend_payload = "Tauri v2 with Rust";
    println!("[WebView -> IPC] payload: {}", frontend_payload);
    let response = rust_backend_process(frontend_payload);
    println!("[Rust -> WebView] result: {}", response);
}`,
          expectedOutput: `[WebView -> IPC] payload: Tauri v2 with Rust
[Rust -> WebView] result: 単語数: 4, 文字数: 18`,
        },
        {
          title: "ターゲットOSごとのWebViewマッピング",
          description:
            "TauriのWRYクレートが各プラットフォームでどのWebViewエンジンを使うかを一覧化します。",
          code: `fn webview_for(os: &str) -> &'static str {
    match os {
        "windows" => "WebView2 (Chromium Edge)",
        "macos" | "ios" => "WKWebView (WebKit)",
        "linux" => "WebKitGTK",
        "android" => "Android System WebView",
        _ => "Unknown",
    }
}

fn main() {
    for os in ["windows", "macos", "linux", "ios", "android"] {
        println!("{:<8} => {}", os, webview_for(os));
    }
}`,
          expectedOutput: `windows  => WebView2 (Chromium Edge)
macos    => WKWebView (WebKit)
linux    => WebKitGTK
ios      => WKWebView (WebKit)
android  => Android System WebView`,
        },
      ],
    },

    "project-structure": {
      id: "project-structure",
      summaryTitle: "プロジェクト構成と設定ファイル",
      summaryBody:
        "Tauri v2プロジェクトは `npm create tauri-app` で作成できます。フロントエンド一式（`src/`, `package.json`）と、Rustバックエンド一式（`src-tauri/`）が明確に分離されているのが特徴です。特に v2 ではモバイル対応のため、エントリポイントのロジックを `src-tauri/src/lib.rs` に集約し、`main.rs` から `run()` を呼ぶ構成が標準になっています。",
      keyPoints: [
        "`src/` — フロントエンドのソースコード（Vite + React/TypeScript など）",
        "`src-tauri/Cargo.toml` — Rustクレート依存関係とアプリメタデータ",
        "`src-tauri/tauri.conf.json` — ウィンドウサイズ・識別子（identifier）・ビルド設定・CSP",
        "`src-tauri/src/lib.rs` — `#[cfg_attr(mobile, tauri::mobile_entry_point)]` を含むアプリ本体",
      ],
      notes: [
        {
          title: "標準ディレクトリツリーと tauri.conf.json",
          body: "Tauri v2では `identifier` が設定ルート直下に配置され、`app.windows` で初期ウィンドウを定義します。",
          codeSnippet: {
            label: "ディレクトリ構成",
            code: `my-tauri-app/
├── package.json
├── vite.config.ts
├── src/                        # Webフロントエンド
│   ├── main.tsx
│   └── App.tsx
└── src-tauri/                  # Rustバックエンド
    ├── Cargo.toml
    ├── tauri.conf.json         # アプリ全体設定
    ├── capabilities/
    │   └── default.json        # 権限設定 (ACL)
    └── src/
        ├── lib.rs              # 共通エントリポイント (Desktop + Mobile)
        └── main.rs             # デスクトップ用 main()`,
          },
        },
        {
          title: "tauri.conf.json と lib.rs の最小例",
          body: "開発時は `devUrl` にVite開発サーバーを接続し、本番ビルド時は `frontendDist` の静的アセットをバイナリへ埋め込みます。",
          codeSnippet: {
            label: "src-tauri/tauri.conf.json",
            code: `{
  "productName": "my-tauri-app",
  "version": "0.1.0",
  "identifier": "com.example.my-tauri-app",
  "build": {
    "beforeDevCommand": "npm run dev",
    "devUrl": "http://localhost:5173",
    "beforeBuildCommand": "npm run build",
    "frontendDist": "../dist"
  },
  "app": {
    "windows": [
      { "title": "My Tauri App", "width": 960, "height": 640 }
    ]
  }
}`,
          },
        },
      ],
      examples: [
        {
          title: "設定構造体のバリデーション例",
          description:
            "Tauriの `identifier`（逆ドメイン形式）やウィンドウ寸法をRustで検証するイメージを確認しましょう。",
          code: `struct WindowConfig {
    title: String,
    width: u32,
    height: u32,
}

fn validate_identifier(id: &str) -> bool {
    let parts: Vec<&str> = id.split('.').collect();
    parts.len() >= 3
        && parts.iter().all(|p| {
            !p.is_empty()
                && p.bytes()
                    .all(|b| b.is_ascii_alphanumeric() || b == b'-')
        })
}

fn main() {
    let id = "com.example.rustlearn";
    let bad = "com.example.bad_name";
    let win = WindowConfig {
        title: "RustLearn Desktop".to_string(),
        width: 960,
        height: 640,
    };
    println!("identifier valid: {}", validate_identifier(id));
    println!("bad_name valid  : {}", validate_identifier(bad));
    println!("window: {} ({}x{})", win.title, win.width, win.height);
}`,
          expectedOutput: `identifier valid: true
bad_name valid  : false
window: RustLearn Desktop (960x640)`,
        },
        {
          title: "lib.rs と main.rs の分離パターン",
          description:
            "デスクトップとモバイルで共通ロジックを再利用するための `run()` 関数分割パターンです。",
          code: `mod app_lib {
    pub fn run(target: &str) {
        println!("Tauriアプリ起動 (target: {})", target);
    }
}

fn main() {
    // src-tauri/src/main.rs は lib.rs の run() を呼ぶだけに保つ
    app_lib::run("desktop");
}`,
          expectedOutput: `Tauriアプリ起動 (target: desktop)`,
        },
      ],
    },

    "commands-ipc": {
      id: "commands-ipc",
      summaryTitle: "コマンド定義とIPC通信",
      summaryBody:
        "フロントエンドからRustの機能を実行する最も基本的な方法が「Tauriコマンド」です。Rust関数に `#[tauri::command]` を付け、`tauri::generate_handler![]` に登録すると、TypeScript側からは `@tauri-apps/api/core` の `invoke()` で型付きPromiseとして呼び出せます。引数と戻り値は Serde を通じて自動的にJSONへ変換されます。",
      keyPoints: [
        "Rust側のスネークケース引数（例: `user_name`）はJS側でキャメルケース（`userName`）として渡せる",
        "エラーを返すコマンドは `Result<T, E>` を返し、`E` は `Serialize`（または `String`）を実装する",
        "重い処理は `async fn` にすることでUIスレッドをブロックせずに実行できる",
        "コマンド名や引数名が一致しないと実行時にIPCエラーとなるため、型定義の整合性が重要",
      ],
      notes: [
        {
          title: "Rust側コマンド定義とTypeScript側invoke",
          body: "実際のTauri v2アプリでは以下のようにバックエンドとフロントエンドを接続します。",
          codeSnippet: {
            label: "src-tauri/src/lib.rs & src/App.tsx",
            code: `// --- Rust (src-tauri/src/lib.rs) ---
#[tauri::command]
fn greet(name: &str) -> Result<String, String> {
    if name.trim().is_empty() {
        return Err("名前を入力してください".into());
    }
    Ok(format!("こんにちは、{}さん！", name))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![greet])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

// --- TypeScript (src/App.tsx) ---
// import { invoke } from "@tauri-apps/api/core";
// const msg = await invoke<string>("greet", { name: "Rustacean" });`,
          },
        },
      ],
      examples: [
        {
          title: "Resultを返すコマンドハンドラの実装",
          description:
            "`#[tauri::command]` の本体ロジックは通常のRust関数と同じく単体でテスト・実行できます。",
          code: `fn greet(name: &str) -> Result<String, String> {
    let trimmed = name.trim();
    if trimmed.is_empty() {
        return Err("名前を入力してください".to_string());
    }
    Ok(format!("こんにちは、{}さん！", trimmed))
}

fn main() {
    for input in ["Tauri", "   "] {
        match greet(input) {
            Ok(msg) => println!("OK : {}", msg),
            Err(err) => println!("ERR: {}", err),
        }
    }
}`,
          expectedOutput: `OK : こんにちは、Tauriさん！
ERR: 名前を入力してください`,
        },
        {
          title: "IPCコマンドディスパッチャの仕組みを体験",
          description:
            "`invoke(cmd, arg)` がバックエンド側でコマンド名に応じてハンドラへ振り分ける構造を再現します。",
          code: `fn dispatch_ipc(cmd: &str, arg: &str) -> Result<String, String> {
    match cmd {
        "uppercase" => Ok(arg.to_uppercase()),
        "char_count" => Ok(arg.chars().count().to_string()),
        _ => Err(format!("未知のコマンド: {}", cmd)),
    }
}

fn main() {
    let calls = [
        ("uppercase", "tauri"),
        ("char_count", "日本語テスト"),
        ("unknown", ""),
    ];
    for (cmd, arg) in calls {
        println!("{}({}) => {:?}", cmd, arg, dispatch_ipc(cmd, arg));
    }
}`,
          expectedOutput: `uppercase(tauri) => Ok("TAURI")
char_count(日本語テスト) => Ok("6")
unknown() => Err("未知のコマンド: unknown")`,
        },
      ],
    },

    "state-management": {
      id: "state-management",
      summaryTitle: "tauri::Stateによるバックエンド状態管理",
      summaryBody:
        "データベース接続プール、ログイン中ユーザー情報、アプリ設定キャッシュなど、複数のコマンドで共有したいデータは `Builder::manage()` で登録します。コマンド関数の引数に `state: tauri::State<'_, Mutex<AppState>>` を宣言すると、Tauriが自動的に状態を注入してくれます。",
      keyPoints: [
        "`.manage(Mutex::new(AppState::default()))` でアプリ全体で共有する状態を登録する",
        "不変な設定値なら `Mutex` なしでそのまま `State<'_, Config>` として共有可能",
        "ロック（`.lock().unwrap()`）を保持したまま `.await` するとデッドロックの原因になるため、スコープを短く保つ",
        "非同期コマンドでロックを跨ぐ必要がある場合は `tokio::sync::Mutex` を検討する",
      ],
      notes: [
        {
          title: "TauriでのState登録と利用",
          body: "Tauriは型ごとに1つの状態を管理するため、複数の状態を持つ場合はそれぞれ専用の構造体（NewType等）にします。",
          codeSnippet: {
            label: "src-tauri/src/lib.rs",
            code: `use std::sync::Mutex;

#[derive(Default)]
struct CounterState {
    count: u32,
}

#[tauri::command]
fn increment(state: tauri::State<'_, Mutex<CounterState>>) -> u32 {
    let mut guard = state.lock().unwrap();
    guard.count += 1;
    guard.count
}

// Builder登録時:
// tauri::Builder::default()
//     .manage(Mutex::new(CounterState::default()))
//     .invoke_handler(tauri::generate_handler![increment])`,
          },
        },
      ],
      examples: [
        {
          title: "Mutexを使った状態更新（Tauri Stateの内部動作）",
          description:
            "複数回のコマンド呼び出し間で状態を安全に更新し、ロックのスコープを最小限に保つ書き方を実践します。",
          code: `use std::sync::Mutex;

#[derive(Default)]
struct TodoState {
    items: Vec<String>,
}

fn add_todo(state: &Mutex<TodoState>, title: &str) -> usize {
    let mut guard = state.lock().unwrap();
    guard.items.push(title.to_string());
    guard.items.len()
}

fn list_todos(state: &Mutex<TodoState>) -> Vec<String> {
    let guard = state.lock().unwrap();
    guard.items.clone()
}

fn main() {
    let state = Mutex::new(TodoState::default());
    println!("追加後の件数: {}", add_todo(&state, "Rustを学ぶ"));
    println!("追加後の件数: {}", add_todo(&state, "Tauriアプリを作る"));
    println!("一覧: {:?}", list_todos(&state));
}`,
          expectedOutput: `追加後の件数: 1
追加後の件数: 2
一覧: ["Rustを学ぶ", "Tauriアプリを作る"]`,
        },
        {
          title: "ロック解放のスコープ管理",
          description:
            "ブロック `{ ... }` でロックの生存期間を限定してから後続処理を行うことで、デッドロックやロック競合を防ぎます。",
          code: `use std::sync::Mutex;

fn main() {
    let shared = Mutex::new(10);

    let snapshot = {
        let mut guard = shared.lock().unwrap();
        *guard += 5;
        *guard
    }; // ここで MutexGuard が自動的に Drop されロック解放

    // ロック解放後に重い処理や再ロックを安全に行える
    let current = *shared.lock().unwrap();
    println!("snapshot={}, current={}", snapshot, current);
}`,
          expectedOutput: `snapshot=15, current=15`,
        },
      ],
    },

    "events-channels": {
      id: "events-channels",
      summaryTitle: "イベントとChannelによる双方向・ストリーミング通信",
      summaryBody:
        "リクエスト／レスポンス型の `invoke()` に加え、Tauri v2では「バックエンドからフロントエンドへ自発的に通知する」ための2つの仕組みが用意されています。低頻度の通知（テーマ変更・通知受信など）には **Events（emit / listen）** を、ダウンロード進捗やログ出力など高頻度かつ順序保証が必要なストリーミングには **Channel** を使い分けます。",
      keyPoints: [
        "Events: `use tauri::Emitter;` をインポートし `app.emit(\"event-name\", payload)` で全ウィンドウへブロードキャスト、`emit_to` で特定ウィンドウへ送信",
        "EventsはJSONシリアライズを伴うため、高頻度・大容量データには不向き",
        "Channel（Tauri v2新機能）: コマンド引数として `on_event: tauri::ipc::Channel<T>` を受け取り `on_event.send(...)` で高速配信",
        "フロントエンド側では `new Channel<T>()` の `onmessage` コールバックで順序通りに受信",
      ],
      notes: [
        {
          title: "Tauri v2 Channel の実装例",
          body: "列挙型（enum）に `#[serde(tag = \"event\", content = \"data\")]` を組み合わせると、TypeScriptの判別共用体と綺麗に連携できます。",
          codeSnippet: {
            label: "Rust側 Channel ストリーミング",
            code: `use serde::Serialize;
use tauri::ipc::Channel;

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase", rename_all_fields = "camelCase", tag = "event", content = "data")]
enum DownloadEvent {
    Started { total_bytes: u64 },
    Progress { downloaded: u64 },
    Finished,
}

#[tauri::command]
fn download(on_event: Channel<DownloadEvent>) {
    on_event.send(DownloadEvent::Started { total_bytes: 100 }).unwrap();
    on_event.send(DownloadEvent::Progress { downloaded: 50 }).unwrap();
    on_event.send(DownloadEvent::Finished).unwrap();
}`,
          },
        },
      ],
      examples: [
        {
          title: "Channelによる進捗ストリーミングの再現",
          description:
            "Rustのenumイベントとコールバック（Channel相当）を使って、順序保証された進捗通知を体験しましょう。",
          code: `#[derive(Debug)]
enum DownloadEvent {
    Started { total: u32 },
    Progress { percent: u32 },
    Finished,
}

fn run_download<F: Fn(DownloadEvent)>(on_event: F) {
    on_event(DownloadEvent::Started { total: 100 });
    for p in [25, 50, 75, 100] {
        on_event(DownloadEvent::Progress { percent: p });
    }
    on_event(DownloadEvent::Finished);
}

fn main() {
    run_download(|ev| match ev {
        DownloadEvent::Started { total } => println!("開始: {}MB", total),
        DownloadEvent::Progress { percent } => println!("進捗: {}%", percent),
        DownloadEvent::Finished => println!("完了！"),
    });
}`,
          expectedOutput: `開始: 100MB
進捗: 25%
進捗: 50%
進捗: 75%
進捗: 100%
完了！`,
        },
        {
          title: "Pub/Subイベントバスの仕組み",
          description:
            "複数のリスナーへイベントを配信する `emit / listen` の動作を標準Rustで確認します。",
          code: `struct EventBus<'a> {
    listeners: Vec<(&'a str, fn(&str))>,
}

impl<'a> EventBus<'a> {
    fn listen(&mut self, name: &'a str, cb: fn(&str)) {
        self.listeners.push((name, cb));
    }
    fn emit(&self, name: &str, payload: &str) {
        for (n, cb) in &self.listeners {
            if *n == name {
                cb(payload);
            }
        }
    }
}

fn on_theme(p: &str) { println!("[Listener1] theme -> {}", p); }
fn log_theme(p: &str) { println!("[Listener2] audit -> {}", p); }

fn main() {
    let mut bus = EventBus { listeners: vec![] };
    bus.listen("theme-changed", on_theme);
    bus.listen("theme-changed", log_theme);
    bus.emit("theme-changed", "dark");
}`,
          expectedOutput: `[Listener1] theme -> dark
[Listener2] audit -> dark`,
        },
      ],
    },

    "permissions-security": {
      id: "permissions-security",
      summaryTitle: "Capabilities・Permissionsとセキュリティモデル",
      summaryBody:
        "デスクトップアプリでWeb技術を使う場合、XSS（クロスサイトスクリプティング）が発生するとローカルファイル流出やコマンド実行につながる危険があります。Tauri v2の公式プラグイン権限は「デフォルト拒否・最小権限の原則」を採用しており、`src-tauri/capabilities/` でウィンドウごとに許可する権限（Permissions）とアクセス範囲（Scopes）を厳密に宣言します。なお、アプリ独自の `invoke_handler` コマンドはデフォルトでウィンドウから呼び出せるため、カスタムコマンドも Capabilities 管理下に置く場合は `tauri_build::AppManifest::commands` で制御します。",
      keyPoints: [
        "Capabilities: `windows: [\"main\"]` のように対象ウィンドウと許可リストを紐づける",
        "Permissions: `core:default` や `fs:allow-read-text-file` など細かい粒度で権限を付与",
        "Scopes: ファイルアクセスを `$APPDATA/**` のみに限定するなどパス単位で制限可能",
        "CSP（Content Security Policy）を `tauri.conf.json` に設定して不正スクリプト実行を防止",
      ],
      notes: [
        {
          title: "capabilities/default.json の記述例",
          body: "必要なプラグイン権限だけを明示的に追加し、不要な権限（例: shell実行など）は一切付与しないのが鉄則です。",
          codeSnippet: {
            label: "src-tauri/capabilities/default.json",
            code: `{
  "$schema": "../gen/schemas/desktop-schema.json",
  "identifier": "default",
  "description": "メインウィンドウ用の最小権限",
  "windows": ["main"],
  "permissions": [
    "core:default",
    "dialog:allow-open",
    {
      "identifier": "fs:allow-read-text-file",
      "allow": [{ "path": "$APPDATA/**" }]
    }
  ]
}`,
          },
        },
      ],
      examples: [
        {
          title: "最小権限チェック（ACL）のシミュレーション",
          description:
            "ウィンドウ名と要求された権限・パスを照合してアクセスを許可／拒否する仕組みを確認します。",
          code: `struct Capability {
    window: &'static str,
    allowed_prefix: &'static str,
}

fn check_access(cap: &Capability, window: &str, path: &str) -> Result<(), &'static str> {
    if cap.window != window {
        return Err("DENIED: ウィンドウに権限がありません");
    }
    if path.contains("..") || !path.starts_with(cap.allowed_prefix) {
        return Err("DENIED: スコープ外のパスです");
    }
    Ok(())
}

fn main() {
    let cap = Capability {
        window: "main",
        allowed_prefix: "$APPDATA/",
    };
    let tests = [
        ("main", "$APPDATA/notes.json"),
        ("main", "$APPDATA/../etc/passwd"),
        ("popup", "$APPDATA/notes.json"),
    ];
    for (win, path) in tests {
        match check_access(&cap, win, path) {
            Ok(()) => println!("ALLOW : [{}] {}", win, path),
            Err(e) => println!("{} : [{}] {}", e, win, path),
        }
    }
}`,
          expectedOutput: `ALLOW : [main] $APPDATA/notes.json
DENIED: スコープ外のパスです : [main] $APPDATA/../etc/passwd
DENIED: ウィンドウに権限がありません : [popup] $APPDATA/notes.json`,
        },
        {
          title: "安全なファイル名チェック（簡易シミュレーション）",
          description:
            "ユーザー入力由来のファイル名からパス区切り文字や親ディレクトリ参照を弾く簡易チェックの例です（実運用ではOSのパスAPIおよびTauriのスコープ付きFSプラグインを併用します）。",
          code: `fn sanitize_filename(name: &str) -> Option<String> {
    if name.is_empty() || name.contains('/') || name.contains('\\\\') || name.contains("..") {
        return None;
    }
    Some(name.to_string())
}

fn main() {
    for candidate in ["report.txt", "../secret.env", "dir/file.txt"] {
        println!("{:<15} => {:?}", candidate, sanitize_filename(candidate));
    }
}`,
          expectedOutput: `report.txt      => Some("report.txt")
../secret.env   => None
dir/file.txt    => None`,
        },
      ],
    },

    "plugins-native": {
      id: "plugins-native",
      summaryTitle: "公式プラグインによるOSネイティブ連携",
      summaryBody:
        "Tauri v2ではコアを軽量に保つため、ファイル操作・ダイアログ・通知・永続化ストア・SQLite・外部URL起動などのネイティブ機能は公式プラグイン（`tauri-plugin-*`）として分離されています。Cargoクレートとnpmパッケージの両方を追加し、`.plugin(...)` で登録して使います。",
      keyPoints: [
        "`tauri-plugin-fs` — スコープ制限付きの安全なファイル読み書き",
        "`tauri-plugin-dialog` — OS標準のファイル選択・保存・メッセージダイアログ",
        "`tauri-plugin-store` — JSONベースの軽量Key-Value設定永続化",
        "`tauri-plugin-notification` / `tauri-plugin-opener` — OS通知やデフォルトブラウザ起動",
      ],
      notes: [
        {
          title: "プラグインの登録手順（Rust側）",
          body: "`cargo tauri add dialog` のようにCLIを使うと、`Cargo.toml`・`package.json`・`capabilities` の追加を一括で行えます。",
          codeSnippet: {
            label: "src-tauri/src/lib.rs",
            code: `#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_store::Builder::default().build())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}`,
          },
        },
      ],
      examples: [
        {
          title: "プラグイン指向のビルダーパターンを体験",
          description:
            "Tauriの `.plugin(...)` チェーンと同様に、機能を後から差し込める拡張可能なビルダー構造をRustで実装してみましょう。",
          code: `struct AppBuilder {
    plugins: Vec<&'static str>,
}

impl AppBuilder {
    fn new() -> Self {
        Self { plugins: Vec::new() }
    }
    fn plugin(mut self, name: &'static str) -> Self {
        self.plugins.push(name);
        self
    }
    fn run(self) {
        println!("登録済みプラグイン ({}件):", self.plugins.len());
        for p in self.plugins {
            println!("  - {}", p);
        }
    }
}

fn main() {
    AppBuilder::new()
        .plugin("tauri-plugin-opener")
        .plugin("tauri-plugin-dialog")
        .plugin("tauri-plugin-fs")
        .plugin("tauri-plugin-store")
        .run();
}`,
          expectedOutput: `登録済みプラグイン (4件):
  - tauri-plugin-opener
  - tauri-plugin-dialog
  - tauri-plugin-fs
  - tauri-plugin-store`,
        },
        {
          title: "Key-Valueストア（tauri-plugin-store相当）の操作",
          description:
            "ユーザー設定（テーマやフォントサイズなど）をデフォルト値付きで読み書きするパターンです。",
          code: `use std::collections::HashMap;

fn main() {
    let mut store: HashMap<&str, &str> = HashMap::new();
    store.insert("theme", "dark");
    store.insert("lang", "ja");

    let theme = store.get("theme").copied().unwrap_or("system");
    let font = store.get("fontSize").copied().unwrap_or("14px");
    println!("theme={}, fontSize={}", theme, font);
}`,
          expectedOutput: `theme=dark, fontSize=14px`,
        },
      ],
    },

    "build-distribution": {
      id: "build-distribution",
      summaryTitle: "ビルド・配布・モバイル対応（iOS / Android）",
      summaryBody:
        "開発が完了したら `npm run tauri build`（または `cargo tauri build`）で各OS向けのネイティブインストーラーを生成します。TauriはOS標準ツールチェーンを使うため、原則として各OS環境（またはGitHub Actionsのマトリクスビルド）でビルドします。さらに Tauri v2 では `tauri ios` / `tauri android` コマンドでモバイルアプリも同じコードベースから生成できます。",
      keyPoints: [
        "Windows: `.msi`（WiX）/ `.exe`（NSIS）、macOS: `.dmg` / `.app`、Linux: `.deb` / `.rpm` / `.AppImage`",
        "GitHub Actions の `tauri-apps/tauri-action` を使えば3OS同時ビルド＆GitHub Releases公開を自動化可能",
        "デスクトップアプリでは `tauri-plugin-updater` で署名検証付きの安全な自動アップデートを実装可能",
        "モバイルは `cargo tauri android init` / `cargo tauri ios init` でプロジェクトを初期化してビルド",
      ],
      notes: [
        {
          title: "主要CLIコマンド一覧",
          body: "デスクトップからモバイルまで一貫したCLIコマンドで開発・ビルドできます。",
          codeSnippet: {
            label: "Tauri v2 CLI コマンド",
            code: `# プロジェクト新規作成
npm create tauri-app@latest

# デスクトップ開発起動（HMR + Rust自動再コンパイル）
npm run tauri dev

# 本番インストーラーのビルド
npm run tauri build

# モバイル初期化・開発起動（Tauri v2）
npm run tauri android init
npm run tauri android dev
npm run tauri ios init
npm run tauri ios dev`,
          },
        },
      ],
      examples: [
        {
          title: "ターゲットOSごとの配布形式マッピング",
          description:
            "Tauriのバンドラーが各プラットフォーム向けに生成するパッケージ形式を一覧表示します。",
          code: `fn bundle_formats(platform: &str) -> &'static [&'static str] {
    match platform {
        "windows" => &[".msi", ".exe (NSIS)"],
        "macos" => &[".dmg", ".app"],
        "linux" => &[".deb", ".rpm", ".AppImage"],
        "ios" => &[".ipa"],
        "android" => &[".apk", ".aab"],
        _ => &[],
    }
}

fn main() {
    for p in ["windows", "macos", "linux", "ios", "android"] {
        println!("{:<8}: {}", p, bundle_formats(p).join(", "));
    }
}`,
          expectedOutput: `windows : .msi, .exe (NSIS)
macos   : .dmg, .app
linux   : .deb, .rpm, .AppImage
ios     : .ipa
android : .apk, .aab`,
        },
        {
          title: "major.minor.patch バージョン比較（自動アップデート判定の簡易例）",
          description:
            "デスクトップ向け `tauri-plugin-updater` のように現在バージョンと最新バージョンを比較する簡易例です（プレリリースを含む完全なSemVerには `semver` クレートを使用します）。",
          code: `fn parse_version(v: &str) -> Option<(u32, u32, u32)> {
    let mut parts = v.split('.');
    let major = parts.next()?.parse().ok()?;
    let minor = parts.next()?.parse().ok()?;
    let patch = parts.next()?.parse().ok()?;
    if parts.next().is_some() {
        return None;
    }
    Some((major, minor, patch))
}

fn needs_update(current: &str, latest: &str) -> bool {
    match (parse_version(current), parse_version(latest)) {
        (Some(c), Some(l)) => l > c,
        _ => false,
    }
}

fn main() {
    println!("1.0.0 -> 1.1.0: {}", needs_update("1.0.0", "1.1.0"));
    println!("1.2.0 -> 1.2.0: {}", needs_update("1.2.0", "1.2.0"));
    println!("2.0.0 -> 1.9.9: {}", needs_update("2.0.0", "1.9.9"));
}`,
          expectedOutput: `1.0.0 -> 1.1.0: true
1.2.0 -> 1.2.0: false
2.0.0 -> 1.9.9: false`,
        },
      ],
    },
  },
};
