import type { CategoryContent } from "../types";

export const errorHandlingCategory: CategoryContent = {
  id: "error-handling",
  intro:
    "Rustには例外（try/catch）がなく、エラーを「回復可能なエラー（Result<T, E>）」と「回復不能なエラー（panic!）」に明確に区別します。エラーを戻り値の型として表現することで、処理漏れをコンパイル時に防ぎ、堅牢なプログラムを構築できます。",
  overviewExamples: [
    {
      title: "Result型と?演算子による安全なエラー処理",
      description:
        "文字列を数値にパースして割り算を行う例です。失敗しうる処理をResultで表現し、?演算子で簡潔にエラーを伝播します。",
      code: `fn parse_and_divide(a: &str, b: &str) -> Result<i32, String> {
    let x: i32 = a.parse().map_err(|_| format!("'{}' は数値ではありません", a))?;
    let y: i32 = b.parse().map_err(|_| format!("'{}' は数値ではありません", b))?;
    if y == 0 {
        return Err("0で割ることはできません".to_string());
    }
    Ok(x / y)
}

fn main() {
    for (a, b) in [("20", "4"), ("10", "0"), ("abc", "2")] {
        match parse_and_divide(a, b) {
            Ok(v) => println!("{} / {} = {}", a, b, v),
            Err(e) => println!("エラー: {}", e),
        }
    }
}`,
      expectedOutput: `20 / 4 = 5
エラー: 0で割ることはできません
エラー: 'abc' は数値ではありません`,
      height: "300px",
    },
  ],
  quiz: [
    {
      question: "Rustで回復可能なエラーを表現するために標準ライブラリで用意されている型はどれですか？",
      options: ["Option<T>", "Result<T, E>", "Error<T>", "Try<T, E>"],
      answer: 1,
      explanation:
        "回復可能なエラーは Ok(T) と Err(E) の2つのバリアントを持つ Result<T, E> で表現します。Option<T> は値の有無を表します。",
    },
    {
      question: "`?` 演算子を関数内で使用できる条件として正しいものはどれですか？",
      options: [
        "どんな関数でも使用でき、失敗時は自動で panic! する",
        "関数の戻り値が Result や Option など、互換性のある型であること",
        "関数の引数がすべて参照であること",
        "unsafe ブロックの中でのみ使用できる",
      ],
      answer: 1,
      explanation:
        "`?` 演算子は Err や None の場合に早期リターンするため、呼び出し元の関数の戻り値型が Result や Option など互換性のある型である必要があります。",
    },
    {
      question: "本番コードにおいて `unwrap()` より `expect(\"理由\")` が好まれる主な理由はどれですか？",
      options: [
        "expect() はパニックせずにデフォルト値を返すため",
        "expect() はコンパイル時の最適化が効きやすいため",
        "万が一パニックした際に、なぜ成功する前提だったのかメッセージをログに残せるため",
        "expect() は Result だけでなく任意の型に使えるため",
      ],
      answer: 2,
      explanation:
        "どちらも失敗時にパニックしますが、expect() はカスタムメッセージを出力できるため、原因調査や前提条件の文書化に役立ちます。",
    },
    {
      question: "異なるエラー型を返す複数の処理を `?` 演算子でまとめて扱うために実装される標準トレイトはどれですか？",
      options: ["Clone", "Default", "From", "Copy"],
      answer: 2,
      explanation:
        "`?` 演算子は内部的に `From::from` を呼び出してエラー型を自動的に変換するため、カスタムエラー型に `From<元エラー>` を実装すると透過的に伝播できます。",
    },
    {
      question: "実務のRust開発における `thiserror` と `anyhow` の一般的な使い分けはどれですか？",
      options: [
        "ライブラリでは構造化されたエラー型に thiserror、アプリケーション層では文脈付きエラー集約に anyhow を使う",
        "ライブラリでは anyhow、アプリケーション層では thiserror を使う",
        "両方とも標準ライブラリに含まれているため使い分けは不要",
        "thiserror は非同期処理専用、anyhow は同期処理専用",
      ],
      answer: 0,
      explanation:
        "呼び出し側がエラー種別で分岐する必要があるライブラリでは thiserror で明確な enum エラーを定義し、最終的にログ出力・表示するアプリケーション側では anyhow を使うのが定番です。",
    },
  ],
  lessons: {
    panic: {
      id: "panic",
      summaryTitle: "回復不能なエラーと panic! の使いどころ",
      summaryBody:
        "配列の範囲外アクセスや不変条件の違反など、プログラムの継続が不可能なバグに遭遇したとき、Rustは `panic!` によってスレッドを安全に停止（アンワインド）させます。`unwrap()` や `expect()` はテストやプロトタイプ、あるいは論理的に失敗しないと保証できる箇所に限定して使います。",
      keyPoints: [
        "`panic!(\"メッセージ\")` は回復不能なエラーを通知し、スタックを巻き戻してプログラムを終了する",
        "`unwrap()` は `Some`/`Ok` の中身を取り出し、`None`/`Err` ならパニックする",
        "`expect(\"前提条件\")` はパニック時のメッセージを指定でき、`unwrap()` より意図が明確になる",
        "`std::panic::catch_unwind` を使うとパニックを境界で捕捉できるが、通常のエラー処理には使わず `Result` を使うべき",
      ],
      examples: [
        {
          title: "unwrap と expect の安全な利用例",
          description:
            "値が必ず存在・成功すると分かっている場面での unwrap と expect の動作を確認します。",
          code: `fn main() {
    let port_str = "8080";
    let port: u16 = port_str.parse().expect("ハードコードされたポート番号は有効な数値");
    println!("ポート番号: {}", port);

    let items = vec!["Rust", "Cargo", "Clippy"];
    let first = items.first().unwrap();
    println!("最初の要素: {}", first);
}`,
          expectedOutput: `ポート番号: 8080
最初の要素: Rust`,
          height: "240px",
        },
        {
          title: "catch_unwind でパニックの挙動を確認する",
          description:
            "通常パニックするとプログラム全体が終了しますが、catch_unwind を使うとパニックが発生した事実を捕捉して確認できます。",
          code: `use std::panic;

fn checked_index(slice: &[i32], idx: usize) -> i32 {
    if idx >= slice.len() {
        panic!("インデックス {} は範囲外です（長さ: {}）", idx, slice.len());
    }
    slice[idx]
}

fn main() {
    let nums = [10, 20, 30];
    println!("正常取得: {}", checked_index(&nums, 1));

    // デフォルトのパニックフック出力を抑えて捕捉する例
    let prev_hook = panic::take_hook();
    panic::set_hook(Box::new(|_| {}));
    let result = panic::catch_unwind(|| checked_index(&nums, 5));
    panic::set_hook(prev_hook);

    println!("パニックが発生したか: {}", result.is_err());
}`,
          expectedOutput: `正常取得: 20
パニックが発生したか: true`,
          height: "320px",
        },
      ],
    },
    "result-enum": {
      id: "result-enum",
      summaryTitle: "Result<T, E> による明示的なエラー表現",
      summaryBody:
        "ファイル読み込みやユーザー入力のパースなど、実行時に失敗しうる処理はすべて `Result<T, E>` を返します。成功時は `Ok(T)`、失敗時は `Err(E)` を返すことで、呼び出し側にエラー処理を強制し、見落としをコンパイル時に防ぎます。",
      keyPoints: [
        "`enum Result<T, E> { Ok(T), Err(E) }` はプレリュードに含まれ、インポート不要で使える",
        "`match` で `Ok` と `Err` の両方を網羅的に処理するのが基本",
        "`is_ok()` / `is_err()` で成否だけを判定できる",
        "`Result` を返り値のまま無視するとコンパイラが `#[must_use]` 警告を出してくれる",
      ],
      examples: [
        {
          title: "Result を返す関数と match による分岐",
          description:
            "年齢文字列のバリデーションを Result<u8, String> で実装し、成功と失敗の両方をハンドリングします。",
          code: `fn parse_age(input: &str) -> Result<u8, String> {
    let age: i32 = input
        .trim()
        .parse()
        .map_err(|_| format!("数値に変換できません: '{}'", input))?;
    if !(0..=150).contains(&age) {
        return Err(format!("年齢の範囲外です: {}", age));
    }
    Ok(age as u8)
}

fn main() {
    for raw in ["28", "200", "abc"] {
        match parse_age(raw) {
            Ok(age) => println!("OK: {}歳", age),
            Err(msg) => println!("NG: {}", msg),
        }
    }
}`,
          expectedOutput: `OK: 28歳
NG: 年齢の範囲外です: 200
NG: 数値に変換できません: 'abc'`,
          height: "310px",
        },
        {
          title: "unwrap_or と if let による簡潔なハンドリング",
          description:
            "失敗時にデフォルト値を採用したい場合や、成功時だけ処理したい場合の書き方です。",
          code: `fn parse_port(s: &str) -> Result<u16, std::num::ParseIntError> {
    s.parse::<u16>()
}

fn main() {
    let port1 = parse_port("3000").unwrap_or(8080);
    let port2 = parse_port("invalid").unwrap_or(8080);
    println!("port1 = {}, port2 = {}", port1, port2);

    if let Err(e) = parse_port("99999") {
        println!("パース失敗を検知: {}", e);
    }
}`,
          expectedOutput: `port1 = 3000, port2 = 8080
パース失敗を検知: number too large to fit in target type`,
          height: "260px",
        },
      ],
    },
    "question-operator": {
      id: "question-operator",
      summaryTitle: "? 演算子によるエラー伝播と自動型変換",
      summaryBody:
        "`?` 演算子は、`Result` が `Ok(v)` なら中身の `v` を取り出し、`Err(e)` なら即座に現在の関数から `Err(From::from(e))` を返します。ネストした `match` を書く必要がなくなり、正常系のロジックをまっすぐ読みやすく保てます。",
      keyPoints: [
        "`expr?` は `Err(e)` のときに `return Err(e.into())` を行う構文糖衣",
        "`From` トレイト経由でエラー型が自動変換されるため、複数種類のエラーを1つの戻り値型にまとめられる",
        "`Option<T>` を返す関数内でも `?` を使って `None` を早期リターンできる",
        "`fn main() -> Result<(), Box<dyn std::error::Error>>` と書けば `main` 関数内でも `?` が使える",
      ],
      examples: [
        {
          title: "複数のパース処理を ? 演算子で連結する",
          description:
            "\"x,y\" 形式の座標文字列をパースし、エラーがあれば即座に呼び出し元へ返します。",
          code: `use std::num::ParseIntError;

fn parse_point(s: &str) -> Result<(i32, i32), String> {
    let mut parts = s.split(',');
    let x_str = parts.next().ok_or("x座標がありません")?;
    let y_str = parts.next().ok_or("y座標がありません")?;

    let x: i32 = x_str.trim().parse().map_err(|e: ParseIntError| e.to_string())?;
    let y: i32 = y_str.trim().parse().map_err(|e: ParseIntError| e.to_string())?;
    Ok((x, y))
}

fn main() {
    for input in ["10, 20", "42", "5, foo"] {
        match parse_point(input) {
            Ok((x, y)) => println!("座標: ({}, {})", x, y),
            Err(e) => println!("エラー [{}]: {}", input, e),
        }
    }
}`,
          expectedOutput: `座標: (10, 20)
エラー [42]: y座標がありません
エラー [5, foo]: invalid digit found in string`,
          height: "320px",
        },
        {
          title: "Option を返す関数での ? 演算子",
          description:
            "`?` 演算子は Option<T> にも使え、途中で None になった瞬間に None を返します。",
          code: `fn last_char_of_first_line(text: &str) -> Option<char> {
    text.lines().next()?.chars().last()
}

fn main() {
    println!("{:?}", last_char_of_first_line("Hello Rust\\nSecond line"));
    println!("{:?}", last_char_of_first_line(""));
}`,
          expectedOutput: `Some('t')
None`,
          height: "220px",
        },
      ],
    },
    combinators: {
      id: "combinators",
      summaryTitle: "コンビネータによる宣言的なエラー処理",
      summaryBody:
        "`Result` と `Option` には `map`、`and_then`、`map_err`、`unwrap_or_else`、`ok_or` などの豊富なコンビネータメソッドが用意されています。これらをメソッドチェーンで組み合わせることで、`match` のボイラープレートを減らし意図を簡潔に表現できます。",
      keyPoints: [
        "`map` は成功値（`Ok`/`Some`）だけを変換し、エラー側はそのまま素通しする",
        "`and_then` は変換結果自体が `Result`/`Option` を返す処理（フラットマップ）を連結する",
        "`map_err` はエラー型だけを変換する（`?` 演算子の前後でよく使う）",
        "`ok_or` / `ok_or_else` で `Option<T>` を `Result<T, E>` に変換でき、`unwrap_or_else` は遅延評価でフォールバック値を生成する",
      ],
      examples: [
        {
          title: "map・and_then・unwrap_or_else の連携",
          description:
            "文字列のパース、偶数チェック、2倍変換をコンビネータでつなげて処理します。",
          code: `fn double_if_even(input: &str) -> Result<i32, String> {
    input
        .parse::<i32>()
        .map_err(|_| format!("数値エラー: {}", input))
        .and_then(|n| {
            if n % 2 == 0 {
                Ok(n)
            } else {
                Err(format!("{} は奇数です", n))
            }
        })
        .map(|n| n * 2)
}

fn main() {
    for s in ["6", "7", "xyz"] {
        let out = double_if_even(s).unwrap_or_else(|e| {
            println!("フォールバック発動 ({})", e);
            0
        });
        println!("入力 '{}' => {}", s, out);
    }
}`,
          expectedOutput: `入力 '6' => 12
フォールバック発動 (7 は奇数です)
入力 '7' => 0
フォールバック発動 (数値エラー: xyz)
入力 'xyz' => 0`,
          height: "330px",
        },
        {
          title: "Option と Result の相互変換（ok_or / ok）",
          description:
            "スライスの検索結果（Option）を ok_or で Result に変換し、エラーメッセージ付きで扱います。",
          code: `fn find_user<'a>(users: &'a [&'a str], id: usize) -> Result<&'a str, String> {
    users
        .get(id)
        .copied()
        .ok_or_else(|| format!("ユーザーID {} は見つかりません", id))
}

fn main() {
    let users = ["Alice", "Bob"];
    println!("{:?}", find_user(&users, 1));
    println!("{:?}", find_user(&users, 5));

    // Result から Option への変換（エラー詳細が不要な場合）
    let maybe_name: Option<&str> = find_user(&users, 0).ok();
    println!("Option変換: {:?}", maybe_name);
}`,
          expectedOutput: `Ok("Bob")
Err("ユーザーID 5 は見つかりません")
Option変換: Some("Alice")`,
          height: "280px",
        },
      ],
    },
    "custom-errors": {
      id: "custom-errors",
      summaryTitle: "カスタムエラー型の設計と Display / Error 実装",
      summaryBody:
        "規模が大きくなると `Result<T, String>` では呼び出し側がエラー種別ごとに分岐しにくくなります。独自の `enum` エラー型を定義し、`std::fmt::Display`・`std::error::Error`・`From` を実装することで、型安全で拡張しやすいエラー階層を作れます。",
      keyPoints: [
        "エラーの原因ごとに `enum` のバリアントを分けると、呼び出し側で `match` による分岐が可能になる",
        "`std::error::Error` トレイトを実装するには `Debug` と `Display` の両方の実装が必要",
        "`Error::source()` を実装すると、根本原因となる下位エラーのチェーンを辿れる",
        "`From<下位エラー>` を実装しておけば、`?` 演算子だけで自動的に独自エラーへ変換される",
      ],
      examples: [
        {
          title: "独自 enum エラーと Display / Error / From の実装",
          description:
            "設定値のパースと範囲検証をまとめた ConfigError を定義し、? 演算子で自動変換します。",
          code: `use std::error::Error;
use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum ConfigError {
    MissingKey(String),
    InvalidNumber(ParseIntError),
    OutOfRange { key: String, value: i32 },
}

impl fmt::Display for ConfigError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ConfigError::MissingKey(k) => write!(f, "設定キー '{}' がありません", k),
            ConfigError::InvalidNumber(e) => write!(f, "数値の解析に失敗しました: {}", e),
            ConfigError::OutOfRange { key, value } => {
                write!(f, "キー '{}' の値 {} は許可範囲外です", key, value)
            }
        }
    }
}

impl Error for ConfigError {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        match self {
            ConfigError::InvalidNumber(e) => Some(e),
            _ => None,
        }
    }
}

impl From<ParseIntError> for ConfigError {
    fn from(err: ParseIntError) -> Self {
        ConfigError::InvalidNumber(err)
    }
}

fn load_workers(raw: Option<&str>) -> Result<u32, ConfigError> {
    let text = raw.ok_or_else(|| ConfigError::MissingKey("workers".into()))?;
    let n: i32 = text.parse()?; // From<ParseIntError> で自動変換
    if !(1..=64).contains(&n) {
        return Err(ConfigError::OutOfRange {
            key: "workers".into(),
            value: n,
        });
    }
    Ok(n as u32)
}

fn main() {
    for input in [Some("8"), None, Some("abc"), Some("128")] {
        match load_workers(input) {
            Ok(w) => println!("ワーカー数: {}", w),
            Err(e) => println!("設定エラー: {}", e),
        }
    }
}`,
          expectedOutput: `ワーカー数: 8
設定エラー: 設定キー 'workers' がありません
設定エラー: 数値の解析に失敗しました: invalid digit found in string
設定エラー: キー 'workers' の値 128 は許可範囲外です`,
          height: "440px",
        },
        {
          title: "Box<dyn Error> で複数エラー型を手軽にまとめる",
          description:
            "プロトタイプや小規模なCLIツールでは、型エイリアスと Box<dyn Error> を使うと複数エラーを素早く統一できます。",
          code: `use std::error::Error;

type AppResult<T> = Result<T, Box<dyn Error>>;

fn parse_ratio(a: &str, b: &str) -> AppResult<f64> {
    let x: f64 = a.parse()?;
    let y: f64 = b.parse()?;
    if y == 0.0 {
        return Err("分母に0は指定できません".into());
    }
    Ok(x / y)
}

fn main() {
    println!("{:?}", parse_ratio("9", "2"));
    println!("{}", parse_ratio("9", "0").unwrap_err());
    println!("{}", parse_ratio("nan?", "2").unwrap_err());
}`,
          expectedOutput: `Ok(4.5)
分母に0は指定できません
invalid float literal`,
          height: "280px",
        },
      ],
    },
    "error-best-practices": {
      id: "error-best-practices",
      summaryTitle: "実務のエラー設計：thiserror と anyhow の使い分け",
      summaryBody:
        "実務のRustプロジェクトでは、標準の `std::error::Error` のボイラープレートを削減するために、ライブラリ層では `thiserror`、アプリケーション層では `anyhow` を使うのがデファクトスタンダードです。まずは標準ライブラリだけで同じ設計思想（エラーの構造化と文脈付与）を理解しておくと応用が効きます。",
      keyPoints: [
        "ライブラリクレートでは `thiserror` を使い、呼び出し側が `match` で判別できる構造化 `enum` エラーを公開する",
        "アプリケーション（CLI・Webサーバー）では `anyhow::Result<T>` を使い、`.context(\"...\")` で失敗の文脈を積み上げる",
        "エラーメッセージは「何が失敗したか」を簡潔に書き、大文字始まりや末尾の句点に頼らずチェーン表示しやすい文体にする",
        "回復不能なバグ（不変条件違反）には `panic!`、想定される失敗（I/O・ネットワーク・入力不正）には `Result` を使う境界を明確にする",
      ],
      notes: [
        {
          title: "実務定番クレート: thiserror と anyhow の比較",
          body: "Cargoプロジェクトでは用途に応じて2つのクレートを使い分けます。どちらも標準の std::error::Error と完全互換です。",
          bullets: [
            "thiserror: #[derive(Error)] と #[error(\"...\")] / #[from] により、Display・Error・From の実装を自動生成（ライブラリ向け）",
            "anyhow: 任意の Error 型を統一的に保持し、.context(\"設定ファイルの読込に失敗\") で診断情報を付加（アプリ向け）",
          ],
          codeSnippet: {
            label: "Cargo.toml での利用イメージ（参考）",
            code: `// ライブラリ側 (thiserror)
#[derive(thiserror::Error, Debug)]
pub enum StorageError {
    #[error("データが見つかりません: id={0}")]
    NotFound(u64),
    #[error("I/Oエラーが発生しました")]
    Io(#[from] std::io::Error),
}

// アプリケーション側 (anyhow)
use anyhow::{Context, Result};
fn run() -> Result<()> {
    let text = std::fs::read_to_string("config.toml")
        .context("config.toml の読み込みに失敗しました")?;
    println!("{}", text);
    Ok(())
}`,
          },
        },
      ],
      examples: [
        {
          title: "標準ライブラリだけでエラーに文脈（Context）を付与するパターン",
          description:
            "anyhow の .context() に相当する「原因エラー＋文脈メッセージ」を標準ライブラリのみで表現する例です。",
          code: `use std::error::Error;
use std::fmt;

#[derive(Debug)]
struct ContextError {
    context: String,
    source: Box<dyn Error>,
}

impl fmt::Display for ContextError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}: {}", self.context, self.source)
    }
}

impl Error for ContextError {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        Some(self.source.as_ref())
    }
}

fn with_context<T, E: Error + 'static>(
    res: Result<T, E>,
    ctx: &str,
) -> Result<T, ContextError> {
    res.map_err(|e| ContextError {
        context: ctx.to_string(),
        source: Box::new(e),
    })
}

fn load_timeout(raw: &str) -> Result<u64, ContextError> {
    with_context(raw.parse::<u64>(), "timeout_ms の解析に失敗")
}

fn main() {
    match load_timeout("not_a_number") {
        Ok(ms) => println!("timeout = {}ms", ms),
        Err(e) => {
            println!("エラー: {}", e);
            if let Some(src) = e.source() {
                println!("根本原因: {}", src);
            }
        }
    }
}`,
          expectedOutput: `エラー: timeout_ms の解析に失敗: invalid digit found in string
根本原因: invalid digit found in string`,
          height: "400px",
        },
        {
          title: "バッチ処理で成功とエラーを分離して集計する",
          description:
            "1件の失敗で全体を止めず、すべての結果を収集してレポートする実務的なパターンです。",
          code: `fn parse_score(line: &str) -> Result<u32, String> {
    let n: i32 = line.parse().map_err(|_| format!("数値不正: '{}'", line))?;
    if !(0..=100).contains(&n) {
        return Err(format!("範囲外(0..=100): {}", n));
    }
    Ok(n as u32)
}

fn main() {
    let inputs = ["85", "120", "92", "abc", "78"];
    let mut scores = Vec::new();
    let mut errors = Vec::new();

    for (idx, line) in inputs.iter().enumerate() {
        match parse_score(line) {
            Ok(s) => scores.push(s),
            Err(e) => errors.push(format!("{}行目: {}", idx + 1, e)),
        }
    }

    println!("有効件数: {}, 合計: {}", scores.len(), scores.iter().sum::<u32>());
    println!("エラー件数: {}", errors.len());
    for err in &errors {
        println!("  - {}", err);
    }
}`,
          expectedOutput: `有効件数: 3, 合計: 255
エラー件数: 2
  - 2行目: 範囲外(0..=100): 120
  - 4行目: 数値不正: 'abc'`,
          height: "340px",
        },
      ],
    },
  },
};
