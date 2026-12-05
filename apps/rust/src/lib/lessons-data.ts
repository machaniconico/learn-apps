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

// === 1. Rust基礎 ===
const basicsLessons: Lesson[] = [
  { id: "hello-world", title: "Hello World", description: "最初のRustプログラムとprintln!マクロ", category: "basics", order: 1 },
  { id: "variables", title: "変数と不変性", description: "let・mut・シャドーイング・定数const", category: "basics", order: 2 },
  { id: "data-types", title: "データ型", description: "整数・浮動小数点・bool・char型", category: "basics", order: 3 },
  { id: "strings", title: "文字列の基本", description: "&strとStringの違いと基本操作", category: "basics", order: 4 },
  { id: "tuples-arrays", title: "タプルと配列", description: "複合型・固定長配列・インデックスアクセス", category: "basics", order: 5 },
  { id: "operators", title: "演算子と型変換", description: "算術・比較・論理演算子とasキャスト", category: "basics", order: 6 },
  { id: "comments-docs", title: "コメントとドキュメント", description: "通常コメントと///ドキュメントコメント", category: "basics", order: 7 },
  { id: "formatting", title: "フォーマット出力", description: "{}・{:?}・{:#?}・format!の活用", category: "basics", order: 8 },
];

// === 2. 制御構文 ===
const controlLessons: Lesson[] = [
  { id: "if-expressions", title: "if式", description: "式として値を返すif・else if・else", category: "control", order: 1 },
  { id: "loop-while", title: "loopとwhile", description: "無限ループ・breakでの値返却・while", category: "control", order: 2 },
  { id: "for-ranges", title: "forループとレンジ", description: "1..5・1..=5・イテレータ走査", category: "control", order: 3 },
  { id: "match-basics", title: "match式", description: "網羅性チェック付きの強力なパターンマッチ", category: "control", order: 4 },
  { id: "if-let-while-let", title: "if letとwhile let", description: "単一パターンの簡潔な分岐とループ", category: "control", order: 5 },
  { id: "expressions-statements", title: "式と文の違い", description: "セミコロンの有無とブロックの戻り値", category: "control", order: 6 },
];

// === 3. 関数 ===
const functionsLessons: Lesson[] = [
  { id: "basics", title: "関数の基本", description: "fnによる定義・スネークケース命名", category: "functions", order: 1 },
  { id: "parameters-returns", title: "引数と戻り値", description: "型注釈・暗黙の戻り値・ユニット型()", category: "functions", order: 2 },
  { id: "closures", title: "クロージャの基本", description: "|x|による無名関数と環境キャプチャ", category: "functions", order: 3 },
  { id: "higher-order", title: "高階関数", description: "関数ポインタfnとクロージャを引数に取る", category: "functions", order: 4 },
  { id: "diverging-functions", title: "発散関数と再帰", description: "never型(!)と再帰関数の書き方", category: "functions", order: 5 },
];

// === 4. 所有権と借用 ===
const ownershipLessons: Lesson[] = [
  { id: "ownership-rules", title: "所有権の3ルール", description: "GCなしでメモリ安全を実現する仕組み", category: "ownership", order: 1 },
  { id: "move-clone-copy", title: "ムーブ・Clone・Copy", description: "所有権の移動とスタック/ヒープの違い", category: "ownership", order: 2 },
  { id: "references-borrowing", title: "参照と借用", description: "&Tによる所有権を移さない値の共有", category: "ownership", order: 3 },
  { id: "mutable-references", title: "可変参照と排他ルール", description: "&mut Tとデータ競合をコンパイル時に防ぐ規則", category: "ownership", order: 4 },
  { id: "slices", title: "スライス型", description: "&strと&[T]によるコレクション部分の参照", category: "ownership", order: 5 },
  { id: "dangling-prevention", title: "ダングリング参照の防止", description: "コンパイラが不正な参照を拒否する仕組み", category: "ownership", order: 6 },
  { id: "ownership-patterns", title: "実践所有権パターン", description: "関数設計での所有権・参照・Cloneの使い分け", category: "ownership", order: 7 },
];

// === 5. 構造体と列挙型 ===
const structsEnumsLessons: Lesson[] = [
  { id: "structs-basics", title: "構造体の基本", description: "struct定義・フィールド初期化省略・更新構文", category: "structs-enums", order: 1 },
  { id: "methods-impl", title: "メソッドとimpl", description: "&self・&mut self・関連関数new()", category: "structs-enums", order: 2 },
  { id: "enums-basics", title: "列挙型（Enum）", description: "データを持つ代数的データ型としてのenum", category: "structs-enums", order: 3 },
  { id: "option-enum", title: "Option型", description: "nullの代わりにSome/Noneで安全に扱う", category: "structs-enums", order: 4 },
  { id: "pattern-matching", title: "高度なパターンマッチ", description: "ガード条件・@束縛・範囲パターン", category: "structs-enums", order: 5 },
  { id: "destructuring", title: "分配束縛", description: "構造体・タプル・enumのフィールド分解", category: "structs-enums", order: 6 },
];

// === 6. コレクション ===
const collectionsLessons: Lesson[] = [
  { id: "vec-basics", title: "Vec（ベクタ）の基本", description: "vec!マクロ・push/pop・安全なget()", category: "collections", order: 1 },
  { id: "vec-operations", title: "ベクタの操作", description: "ソート・フィルタ・スライス変換・容量管理", category: "collections", order: 2 },
  { id: "string-utf8", title: "StringとUTF-8", description: "chars()・bytes()・文字列連結と日本語処理", category: "collections", order: 3 },
  { id: "hashmap", title: "HashMap", description: "insert・entry API・or_insertによる集計", category: "collections", order: 4 },
  { id: "hashset-btreemap", title: "HashSetとBTreeMap", description: "集合演算とキー順を保つ順序付きマップ", category: "collections", order: 5 },
  { id: "iterators-basics", title: "コレクションの走査", description: "iter()・iter_mut()・into_iter()の違い", category: "collections", order: 6 },
];

// === 7. エラー処理 ===
const errorHandlingLessons: Lesson[] = [
  { id: "panic", title: "panic!と回復不能エラー", description: "panic!・unwrap・expectの使いどころ", category: "error-handling", order: 1 },
  { id: "result-enum", title: "Result型", description: "Ok(T)とErr(E)による明示的なエラー表現", category: "error-handling", order: 2 },
  { id: "question-operator", title: "?演算子による伝播", description: "簡潔なエラー委譲とFromトレイト変換", category: "error-handling", order: 3 },
  { id: "combinators", title: "コンビネータ", description: "map・and_then・unwrap_or_else・ok_or", category: "error-handling", order: 4 },
  { id: "custom-errors", title: "カスタムエラー型", description: "enumによる独自エラーとDisplay/Error実装", category: "error-handling", order: 5 },
  { id: "error-best-practices", title: "実務のエラー設計", description: "thiserror・anyhowの使い分けと考え方", category: "error-handling", order: 6 },
];

// === 8. ジェネリクスとトレイト ===
const genericsTraitsLessons: Lesson[] = [
  { id: "generics-basics", title: "ジェネリクスの基本", description: "関数・構造体・enumの型パラメータ<T>", category: "generics-traits", order: 1 },
  { id: "traits-basics", title: "トレイトの基本", description: "traitによる振る舞い定義とデフォルト実装", category: "generics-traits", order: 2 },
  { id: "trait-bounds", title: "トレイト境界", description: "impl Trait・where句による制約の記述", category: "generics-traits", order: 3 },
  { id: "standard-traits", title: "標準トレイト", description: "Debug・Display・Clone・PartialEq・From", category: "generics-traits", order: 4 },
  { id: "trait-objects", title: "トレイトオブジェクト", description: "Box<dyn Trait>による動的ディスパッチ", category: "generics-traits", order: 5 },
  { id: "associated-types", title: "関連型と演算子オーバーロード", description: "type Itemとstd::ops::Addなどの実装", category: "generics-traits", order: 6 },
  { id: "derive-macros", title: "#[derive]マクロ", description: "トレイトの自動導出とよく使う組み合わせ", category: "generics-traits", order: 7 },
];

// === 9. ライフタイム ===
const lifetimesLessons: Lesson[] = [
  { id: "lifetime-basics", title: "ライフタイムとは", description: "参照の有効期間と借用チェッカーの役割", category: "lifetimes", order: 1 },
  { id: "lifetime-annotations", title: "ライフタイム注釈 'a", description: "関数シグネチャでの参照関係明示", category: "lifetimes", order: 2 },
  { id: "lifetime-elision", title: "ライフタイム省略規則", description: "コンパイラが自動で推論する3つのルール", category: "lifetimes", order: 3 },
  { id: "struct-lifetimes", title: "構造体とライフタイム", description: "参照を保持する構造体とimplブロック", category: "lifetimes", order: 4 },
  { id: "static-lifetime", title: "'staticライフタイム", description: "プログラム全体で有効な参照と所有型の違い", category: "lifetimes", order: 5 },
];

// === 10. イテレータと関数型 ===
const iteratorsClosuresLessons: Lesson[] = [
  { id: "iterator-trait", title: "Iteratorトレイト", description: "next()メソッドと遅延評価の仕組み", category: "iterators-closures", order: 1 },
  { id: "map-filter-fold", title: "map・filter・fold", description: "宣言的なデータ変換と畳み込み処理", category: "iterators-closures", order: 2 },
  { id: "collect-chains", title: "collectとメソッドチェーン", description: "turbofish ::<Vec<_>> と Result の集約", category: "iterators-closures", order: 3 },
  { id: "custom-iterators", title: "自作イテレータ", description: "独自構造体にIteratorを実装する", category: "iterators-closures", order: 4 },
  { id: "closure-traits", title: "Fn・FnMut・FnOnce", description: "クロージャのキャプチャ方式と3つのトレイト", category: "iterators-closures", order: 5 },
  { id: "zero-cost-abstractions", title: "ゼロコスト抽象化", description: "高水準なイテレータと手書きループの性能比較", category: "iterators-closures", order: 6 },
];

// === 11. モジュールとCargo ===
const modulesCargoLessons: Lesson[] = [
  { id: "cargo-basics", title: "CargoとCargo.toml", description: "プロジェクト管理・build・run・testコマンド", category: "modules-cargo", order: 1 },
  { id: "modules-pub", title: "モジュールと可視性", description: "mod・pub・pub(crate)によるカプセル化", category: "modules-cargo", order: 2 },
  { id: "use-paths", title: "useとパス解決", description: "crate::・super::・self::・asエイリアス", category: "modules-cargo", order: 3 },
  { id: "crates-io", title: "クレートと依存管理", description: "crates.io・セマンティックバージョニング・feature", category: "modules-cargo", order: 4 },
  { id: "workspaces", title: "Cargoワークスペース", description: "複数クレートを統合管理するモノレポ構成", category: "modules-cargo", order: 5 },
];

// === 12. スマートポインタ ===
const smartPointersLessons: Lesson[] = [
  { id: "box-pointer", title: "Box<T>", description: "ヒープ確保と再帰的データ構造の定義", category: "smart-pointers", order: 1 },
  { id: "deref-drop", title: "DerefとDrop", description: "参照外し型強制とRAIIによる自動解放", category: "smart-pointers", order: 2 },
  { id: "rc-arc", title: "Rc<T>とArc<T>", description: "参照カウントによる複数所有者モデル", category: "smart-pointers", order: 3 },
  { id: "refcell-interior", title: "RefCell<T>と内部可変性", description: "実行時借用チェックとRc<RefCell<T>>", category: "smart-pointers", order: 4 },
  { id: "memory-leaks", title: "循環参照とWeak<T>", description: "Weakポインタでメモリリークを防ぐ", category: "smart-pointers", order: 5 },
];

// === 13. 並行・非同期処理 ===
const concurrencyLessons: Lesson[] = [
  { id: "threads-spawn", title: "スレッドの生成", description: "std::thread::spawn・join・moveクロージャ", category: "concurrency", order: 1 },
  { id: "channels-mpsc", title: "チャネル（mpsc）", description: "メッセージパッシングによる安全なスレッド間通信", category: "concurrency", order: 2 },
  { id: "mutex-arc", title: "MutexとArc", description: "共有状態の排他制御とデッドロック回避", category: "concurrency", order: 3 },
  { id: "send-sync", title: "SendとSyncトレイト", description: "スレッド安全性を型システムで保証するマーカー", category: "concurrency", order: 4 },
  { id: "async-await", title: "async / awaitとFuture", description: "非同期処理の仕組みと状態機械", category: "concurrency", order: 5 },
  { id: "tokio-basics", title: "Tokioランタイム入門", description: "非同期タスク・tokio::spawn・select!の概要", category: "concurrency", order: 6 },
];

// === 14. テストとマクロ ===
const testingMacrosLessons: Lesson[] = [
  { id: "unit-tests", title: "単体テスト", description: "#[test]・#[cfg(test)]・cargo testの基本", category: "testing-macros", order: 1 },
  { id: "assertions-panic", title: "アサーションとパニック検証", description: "assert_eq!・#[should_panic]・Resultテスト", category: "testing-macros", order: 2 },
  { id: "integration-tests", title: "結合テストとDocテスト", description: "tests/ディレクトリとドキュメント内コード検証", category: "testing-macros", order: 3 },
  { id: "declarative-macros", title: "宣言的マクロ（macro_rules!）", description: "パターンマッチングによるコード生成", category: "testing-macros", order: 4 },
  { id: "procedural-macros", title: "手続き型マクロの概要", description: "derive・属性・関数風マクロの仕組みと活用例", category: "testing-macros", order: 5 },
];

// === 15. Rustエコシステム ===
const ecosystemLessons: Lesson[] = [
  { id: "serde-json", title: "SerdeとJSON処理", description: "Serialize/Deserializeによる高速なデータ変換", category: "ecosystem", order: 1 },
  { id: "cli-clap", title: "CLI開発とclap", description: "derive APIによる型安全な引数パーサー", category: "ecosystem", order: 2 },
  { id: "web-axum", title: "Web開発とAxum", description: "TokioベースのモジュラーなWeb APIフレームワーク", category: "ecosystem", order: 3 },
  { id: "ffi-unsafe", title: "unsafeとFFI", description: "unsafeブロックの5つの能力とC連携の基本", category: "ecosystem", order: 4 },
  { id: "toolchain-clippy", title: "rustfmt・Clippy・開発ツール", description: "品質を高める標準ツールチェーンの活用", category: "ecosystem", order: 5 },
];

// === 16. Tauriフレームワーク ===
const tauriLessons: Lesson[] = [
  { id: "tauri-overview", title: "Tauri v2の全体像", description: "WebViewフロントエンド＋Rustバックエンドの軽量アーキテクチャ", category: "tauri", order: 1 },
  { id: "project-structure", title: "プロジェクト構成と設定", description: "src-tauri/・Cargo.toml・tauri.conf.jsonの役割", category: "tauri", order: 2 },
  { id: "commands-ipc", title: "コマンド定義とIPC通信", description: "#[tauri::command]とフロントエンドからのinvoke()", category: "tauri", order: 3 },
  { id: "state-management", title: "状態管理（AppState）", description: "tauri::StateとMutexによる安全なバックエンド状態共有", category: "tauri", order: 4 },
  { id: "events-channels", title: "イベントとChannel", description: "双方向イベントemit/listenと進捗ストリーミング", category: "tauri", order: 5 },
  { id: "permissions-security", title: "Capabilitiesとセキュリティ", description: "最小権限の原則・ACL・CSPによる堅牢な設計", category: "tauri", order: 6 },
  { id: "plugins-native", title: "公式プラグインとOS連携", description: "fs・dialog・store・notification等の活用", category: "tauri", order: 7 },
  { id: "build-distribution", title: "ビルド・配布・モバイル対応", description: "Windows/macOS/Linux・iOS/Androidビルドと自動更新", category: "tauri", order: 8 },
];

export const CATEGORIES: CategoryInfo[] = [
  { id: "basics", name: "Rust基礎", path: "/learn/basics", color: "orange", difficulty: "beginner", lessons: basicsLessons },
  { id: "control", name: "制御構文", path: "/learn/control", color: "yellow", difficulty: "beginner", lessons: controlLessons },
  { id: "functions", name: "関数", path: "/learn/functions", color: "green", difficulty: "beginner", lessons: functionsLessons },
  { id: "ownership", name: "所有権と借用", path: "/learn/ownership", color: "red", difficulty: "intermediate", lessons: ownershipLessons },
  { id: "structs-enums", name: "構造体と列挙型", path: "/learn/structs-enums", color: "indigo", difficulty: "intermediate", lessons: structsEnumsLessons },
  { id: "collections", name: "コレクション", path: "/learn/collections", color: "teal", difficulty: "beginner", lessons: collectionsLessons },
  { id: "error-handling", name: "エラー処理", path: "/learn/error-handling", color: "pink", difficulty: "intermediate", lessons: errorHandlingLessons },
  { id: "generics-traits", name: "ジェネリクスとトレイト", path: "/learn/generics-traits", color: "violet", difficulty: "intermediate", lessons: genericsTraitsLessons },
  { id: "lifetimes", name: "ライフタイム", path: "/learn/lifetimes", color: "purple", difficulty: "advanced", lessons: lifetimesLessons },
  { id: "iterators-closures", name: "イテレータと関数型", path: "/learn/iterators-closures", color: "cyan", difficulty: "intermediate", lessons: iteratorsClosuresLessons },
  { id: "modules-cargo", name: "モジュールとCargo", path: "/learn/modules-cargo", color: "green", difficulty: "beginner", lessons: modulesCargoLessons },
  { id: "smart-pointers", name: "スマートポインタ", path: "/learn/smart-pointers", color: "purple", difficulty: "advanced", lessons: smartPointersLessons },
  { id: "concurrency", name: "並行・非同期処理", path: "/learn/concurrency", color: "blue", difficulty: "advanced", lessons: concurrencyLessons },
  { id: "testing-macros", name: "テストとマクロ", path: "/learn/testing-macros", color: "indigo", difficulty: "intermediate", lessons: testingMacrosLessons },
  { id: "ecosystem", name: "Rustエコシステム", path: "/learn/ecosystem", color: "cyan", difficulty: "advanced", lessons: ecosystemLessons },
  { id: "tauri", name: "Tauriフレームワーク", path: "/learn/tauri", color: "yellow", difficulty: "advanced", lessons: tauriLessons },
];

export function getAllLessons(categoryId: string): Lesson[] {
  const cat = CATEGORIES.find((c) => c.id === categoryId);
  return cat ? cat.lessons : [];
}

export function getDifficultyLabel(d: Difficulty): string {
  return d === "beginner" ? "初級" : d === "intermediate" ? "中級" : "上級";
}
