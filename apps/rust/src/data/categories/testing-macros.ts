import type { CategoryContent } from "../types";

export const testingMacrosCategory: CategoryContent = {
  id: "testing-macros",
  intro:
    "Rustはテスト機能と言語レベルの強力なマクロシステムを標準で備えています。#[test]とcargo testによる高速な単体・結合・Docテストに加え、macro_rules!による宣言的マクロや手続き型マクロの仕組みを理解することで、堅牢で表現力の高いコードを書けるようになります。",
  overviewExamples: [
    {
      title: "テスト検証とアサーションマクロの基本",
      description:
        "assert!・assert_eq!・assert_ne! を使って関数の振る舞いを検証する基本パターンです。",
      code: `fn discount_price(price: u32, percent: u32) -> Result<u32, &'static str> {
    if percent > 100 {
        return Err("割引率は0〜100の範囲で指定してください");
    }
    Ok(price * (100 - percent) / 100)
}

fn main() {
    assert_eq!(discount_price(1000, 20), Ok(800));
    assert_eq!(discount_price(500, 0), Ok(500));
    assert_ne!(discount_price(1000, 10), Ok(1000));
    assert!(discount_price(1000, 120).is_err());

    println!("すべてのアサーションが成功しました");
}`,
      expectedOutput: `すべてのアサーションが成功しました`,
    },
    {
      title: "macro_rules! による独自DSL風マクロの作成",
      description:
        "可変長引数を受け取り、BTreeMapを簡潔に初期化する宣言的マクロの例です。",
      code: `use std::collections::BTreeMap;

macro_rules! btree_map {
    ( $( $key:expr => $val:expr ),* $(,)? ) => {{
        let mut map = BTreeMap::new();
        $( map.insert($key, $val); )*
        map
    }};
}

fn main() {
    let scores = btree_map! {
        "Alice" => 95,
        "Bob" => 82,
        "Carol" => 91,
    };

    for (name, score) in &scores {
        println!("{}: {}", name, score);
    }
}`,
      expectedOutput: `Alice: 95
Bob: 82
Carol: 91`,
    },
  ],
  quiz: [
    {
      question: "単体テスト用モジュールに #[cfg(test)] を付ける主な理由は何ですか？",
      options: [
        "テスト関数を並列実行できるようにするため",
        "cargo test 実行時のみコンパイルし、通常ビルド（cargo build）のバイナリに含めないため",
        "private関数へのアクセスを禁止するため",
        "パニック発生時にテストを自動で成功させるため",
      ],
      answer: 1,
      explanation:
        "#[cfg(test)] はテストビルド時のみモジュールをコンパイル対象にする条件付きコンパイル属性です。これによりリリースバイナリのサイズ肥大化やコンパイル時間増加を防ぎます。",
    },
    {
      question: "assert_eq!(left, right) を使用する型が実装している必要があるトレイトの組み合わせはどれですか？",
      options: [
        "Clone と Copy",
        "PartialEq と Debug",
        "Eq と Display",
        "Ord と Default",
      ],
      answer: 1,
      explanation:
        "assert_eq! は値の等価比較に PartialEq を使い、失敗時に両者の値を表示するために Debug を使用します。",
    },
    {
      question: "tests/ ディレクトリ配下に配置する結合テスト（Integration Tests）の特徴として正しいものはどれですか？",
      options: [
        "クレート内部の非公開（private）関数も自由に呼び出せる",
        "各ファイルが独立したクレートとしてコンパイルされ、クレートの公開API（pub）のみをテストする",
        "#[cfg(test)] 属性をファイル先頭に必ず書かなければならない",
        "cargo test では自動実行されないため手動で指定が必要",
      ],
      answer: 1,
      explanation:
        "tests/ 配下の各 .rs ファイルは外部利用者の視点で公開APIを検証する独立クレートとして扱われます。Cargoがテスト時のみコンパイルするため #[cfg(test)] は不要です。",
    },
    {
      question: "macro_rules! におけるフラグメント指定子（designator）のうち、式（expression）にマッチするものはどれですか？",
      options: ["$x:ident", "$x:ty", "$x:expr", "$x:stmt"],
      answer: 2,
      explanation:
        "$x:expr は式にマッチします。identは識別子、tyは型、stmtは文にそれぞれマッチします。",
    },
    {
      question: "Rustの手続き型マクロ（Procedural Macro）の3種類として正しい組み合わせはどれですか？",
      options: [
        "deriveマクロ・属性マクロ・関数風マクロ",
        "式マクロ・型マクロ・トレイトマクロ",
        "コンパイル時マクロ・実行時マクロ・リンク時マクロ",
        "宣言的マクロ・衛生的マクロ・非衛生的マクロ",
      ],
      answer: 0,
      explanation:
        "手続き型マクロは #[derive(...)]（カスタムderive）、#[my_attr]（属性マクロ）、my_macro!(...)（関数風マクロ）の3種類があり、専用の proc-macro クレートで定義します。",
    },
  ],
  lessons: {
    "unit-tests": {
      id: "unit-tests",
      summaryTitle: "#[test]と#[cfg(test)]による単体テストの基本",
      summaryBody:
        "Rustの単体テストはテスト対象と同じファイル内の `mod tests` に記述するのが標準的です。子モジュールは親モジュールの非公開（private）関数にもアクセスできるため、内部ロジックを直接検証できます。",
      keyPoints: [
        "#[cfg(test)] mod tests { use super::*; ... } が単体テストの標準構成",
        "#[test] を付けた関数は cargo test で自動検出・並列実行される",
        "cargo test フィルタ名 で特定テストのみ実行、-- --nocapture で println! 出力を表示できる",
        "#[ignore] を付けた重いテストは通常スキップされ、cargo test -- --ignored で実行できる",
      ],
      notes: [
        {
          title: "実務での単体テスト記述例と cargo test コマンド",
          body: "実際のクレートでは src/lib.rs や各モジュール末尾に #[cfg(test)] ブロックを配置し、cargo test で実行します。",
          codeSnippet: {
            label: "src/lib.rs（cargo test で実行）",
            code: `pub fn add(a: i32, b: i32) -> i32 {
    internal_add(a, b)
}

fn internal_add(a: i32, b: i32) -> i32 {
    a + b
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_internal_add() {
        assert_eq!(internal_add(2, 3), 5);
    }

    #[test]
    #[ignore = "外部API接続のため通常はスキップ"]
    fn expensive_test() {
        assert_eq!(add(10, 20), 30);
    }
}`,
          },
          bullets: [
            "cargo test — 全テストを実行",
            "cargo test internal_add — 名前に一致するテストのみ実行",
            "cargo test -- --test-threads=1 — 共有資源を使うテストを直列実行",
          ],
        },
      ],
      examples: [
        {
          title: "親モジュールの非公開関数を子モジュールから検証する",
          description:
            "単体テストと同じ「子モジュールは親の非公開アイテムにアクセスできる」可視性ルールを確認します。",
          code: `mod calculator {
    pub fn calc_tax(price: u32) -> u32 {
        round_down(price * 10, 100)
    }

    // 非公開のヘルパー関数
    fn round_down(numerator: u32, denominator: u32) -> u32 {
        numerator / denominator
    }

    pub mod unit_checks {
        use super::*;

        pub fn run() {
            assert_eq!(round_down(255, 100), 2);
            assert_eq!(calc_tax(1000), 100);
            assert_eq!(calc_tax(198), 19);
            println!("unit_checks: 3 passed");
        }
    }
}

fn main() {
    calculator::unit_checks::run();
}`,
          expectedOutput: `unit_checks: 3 passed`,
        },
        {
          title: "テーブル駆動テストパターン",
          description:
            "複数の入力と期待値の組み合わせを配列で定義し、ループで一括検証する実務定番のテスト手法です。",
          code: `fn classify_age(age: u8) -> &'static str {
    match age {
        0..=12 => "child",
        13..=19 => "teen",
        _ => "adult",
    }
}

fn main() {
    let cases = [
        (0, "child"),
        (12, "child"),
        (13, "teen"),
        (19, "teen"),
        (20, "adult"),
    ];

    for (age, expected) in cases {
        let actual = classify_age(age);
        assert_eq!(actual, expected, "age={} の分類が一致しません", age);
    }

    println!("全{}ケースのテーブル駆動テストに合格", cases.len());
}`,
          expectedOutput: `全5ケースのテーブル駆動テストに合格`,
        },
      ],
    },
    "assertions-panic": {
      id: "assertions-panic",
      summaryTitle: "アサーション・パニック検証・Resultテスト",
      summaryBody:
        "Rustのテストでは assert! / assert_eq! / assert_ne! にカスタム失敗メッセージを添えられます。また異常系でパニックが起きることを検証する #[should_panic] や、?演算子が使える Result<(), E> 戻り値テストも活用します。",
      keyPoints: [
        "assert_eq!(a, b, \"msg: {}\", ctx) のように第3引数以降で失敗時メッセージを書ける",
        "#[should_panic(expected = \"部分一致文字列\")] で期待通りの理由でパニックしたことを検証できる",
        "fn my_test() -> Result<(), String> のように Result を返すとテスト内で ? 演算子が使える",
        "debug_assert! 系はデバッグビルド時のみ有効になり、リリースビルドでは除去される",
      ],
      notes: [
        {
          title: "#[should_panic] と Result 戻り値テストの実務コード",
          body: "テスト関数で #[should_panic] を使う場合は、別の原因でのパニックを誤って合格としないよう必ず expected 引数を指定するのがベストプラクティスです。",
          codeSnippet: {
            label: "#[should_panic] と Result テスト",
            code: `#[cfg(test)]
mod tests {
    #[test]
    #[should_panic(expected = "0で除算")]
    fn divide_by_zero_panics() {
        let denom = 0;
        if denom == 0 {
            panic!("0で除算はできません");
        }
    }

    #[test]
    fn parse_number_works() -> Result<(), std::num::ParseIntError> {
        let n: i32 = "42".parse()?;
        assert_eq!(n, 42);
        Ok(())
    }
}`,
          },
        },
      ],
      examples: [
        {
          title: "std::panic::catch_unwind によるパニック検証の仕組み",
          description:
            "テストランナーが #[should_panic] を検出する仕組みと同じ catch_unwind を使い、パニックと正常終了の両方を検証します。",
          code: `use std::panic;

fn divide(a: i32, b: i32) -> i32 {
    if b == 0 {
        panic!("0で除算はできません");
    }
    a / b
}

fn main() {
    assert_eq!(divide(10, 2), 5);

    let result = panic::catch_unwind(|| divide(10, 0));
    assert!(result.is_err(), "0除算はパニックするはずです");

    if let Err(payload) = result {
        let msg = payload.downcast_ref::<&str>().copied().unwrap_or("");
        assert!(msg.contains("0で除算"));
        println!("期待通りパニックを捕捉: {}", msg);
    }
}`,
          expectedOutput: `期待通りパニックを捕捉: 0で除算はできません`,
        },
        {
          title: "Result戻り値と ? 演算子を使った簡潔なテスト関数",
          description:
            "テスト内で unwrap() を連発する代わりに Result<(), Box<dyn Error>> を返すことで、エラー原因をわかりやすく報告できます。",
          code: `use std::error::Error;

fn parse_port(input: &str) -> Result<u16, Box<dyn Error>> {
    let port: u16 = input.trim().parse()?;
    if port == 0 {
        return Err("ポート番号は1以上である必要があります".into());
    }
    Ok(port)
}

fn test_parse_port() -> Result<(), Box<dyn Error>> {
    let p = parse_port(" 8080 ")?;
    assert_eq!(p, 8080);
    assert!(parse_port("0").is_err());
    Ok(())
}

fn main() {
    match test_parse_port() {
        Ok(()) => println!("Resultテスト成功"),
        Err(e) => println!("テスト失敗: {}", e),
    }
}`,
          expectedOutput: `Resultテスト成功`,
        },
      ],
    },
    "integration-tests": {
      id: "integration-tests",
      summaryTitle: "結合テスト（tests/）とDocテストの活用",
      summaryBody:
        "単体テストが内部実装を検証するのに対し、tests/ ディレクトリの結合テストは外部クレートと同じ視点で公開API全体を検証します。さらに /// ドキュメントコメント内のコードブロックは Docテストとして自動検証されます。",
      keyPoints: [
        "tests/ 配下の各 .rs ファイルは独立した結合テストクレートとして実行される",
        "結合テスト間で共通ヘルパーを共有する場合は tests/common/mod.rs を使う（tests/common.rs だとテストファイル扱いになる）",
        "/// 内の ``` コードブロックは cargo test --doc でコンパイル＆実行される",
        "ドキュメント内の行頭に `# ` を付けると、テスト時は実行されるがHTMLドキュメント上は非表示にできる",
      ],
      notes: [
        {
          title: "結合テストとDocテストのディレクトリ構成例",
          body: "ライブラリクレート（src/lib.rs）を持つプロジェクトでは、以下のように単体テスト・結合テスト・Docテストを組み合わせます。",
          codeSnippet: {
            label: "プロジェクト構成とDocテストの例",
            code: `// my_crate/
// ├── Cargo.toml
// ├── src/lib.rs          <-- 単体テスト + Docテスト
// └── tests/
//     ├── common/mod.rs   <-- 共通テストヘルパー
//     └── api_test.rs     <-- 結合テスト

/// 2つの数値を加算します。
///
/// # Examples
///
/// \`\`\`
/// use my_crate::add;
/// assert_eq!(add(2, 3), 5);
/// \`\`\`
pub fn add(a: i32, b: i32) -> i32 {
    a + b
}`,
          },
        },
      ],
      examples: [
        {
          title: "公開APIの境界を意識した結合テスト風シナリオ",
          description:
            "モジュールをライブラリAPIに見立て、外部利用者の視点で複数機能を組み合わせたシナリオを検証します。",
          code: `mod inventory {
    pub struct Store {
        items: Vec<(String, u32)>,
    }

    impl Store {
        pub fn new() -> Self {
            Self { items: Vec::new() }
        }

        pub fn add(&mut self, name: &str, qty: u32) {
            self.items.push((name.to_string(), qty));
        }

        pub fn total_quantity(&self) -> u32 {
            self.items.iter().map(|(_, q)| *q).sum()
        }
    }
}

fn main() {
    // 外部利用者視点での結合シナリオテスト
    let mut store = inventory::Store::new();
    store.add("book", 3);
    store.add("pen", 5);

    assert_eq!(store.total_quantity(), 8);
    println!("結合シナリオ成功: 合計在庫 = {}", store.total_quantity());
}`,
          expectedOutput: `結合シナリオ成功: 合計在庫 = 8`,
        },
        {
          title: "テストフィクスチャ（共通セットアップ関数）の活用",
          description:
            "tests/common/mod.rs に相当するセットアップヘルパーを用意し、テスト間の重複を減らします。",
          code: `#[allow(dead_code)]
struct User {
    name: String,
    active: bool,
}

mod common {
    use super::User;

    pub fn sample_users() -> Vec<User> {
        vec![
            User { name: "Alice".into(), active: true },
            User { name: "Bob".into(), active: false },
            User { name: "Carol".into(), active: true },
        ]
    }
}

fn count_active(users: &[User]) -> usize {
    users.iter().filter(|u| u.active).count()
}

fn main() {
    let users = common::sample_users();
    let active = count_active(&users);
    assert_eq!(active, 2);
    println!("アクティブユーザー数: {}", active);
}`,
          expectedOutput: `アクティブユーザー数: 2`,
        },
      ],
    },
    "declarative-macros": {
      id: "declarative-macros",
      summaryTitle: "macro_rules! による宣言的マクロ",
      summaryBody:
        "macro_rules! は構文木（トークン列）に対してパターンマッチングを行い、コンパイル時にRustコードを展開する機能です。可変長引数・型に依存しないボイラープレート削減・DSL構築に威力を発揮します。",
      keyPoints: [
        "match式に似た (パターン) => { 展開コード }; のアームを複数定義できる",
        "主なフラグメント指定子: expr（式）、ident（識別子）、ty（型）、literal（リテラル）、tt（トークン木）",
        "$( ... ),* で0回以上、$( ... ),+ で1回以上の繰り返しにマッチする",
        "末尾カンマ許容パターン $(,)? を入れると使い勝手が大幅に向上する",
      ],
      notes: [
        {
          title: "マクロの衛生性（Hygiene）と使いどころ",
          body: "Rustの宣言的マクロは衛生的であり、マクロ内で定義したローカル変数が呼び出し側の同名変数と衝突することはありません。ただし過度なマクロはIDE補完やエラーメッセージを難解にするため、通常の関数やジェネリクスで書けない場合に限定して使うのが原則です。",
        },
      ],
      examples: [
        {
          title: "可変長引数と再帰展開による min_all! マクロ",
          description:
            "1つ以上の任意の個数の値から最小値を求める再帰マクロを定義します。",
          code: `macro_rules! min_all {
    ($x:expr) => { $x };
    ($x:expr, $($rest:expr),+ $(,)?) => {
        std::cmp::min($x, min_all!($($rest),+))
    };
}

fn main() {
    println!("最小値1: {}", min_all!(42));
    println!("最小値2: {}", min_all!(10, 3, 25, 7));
    println!("最小値3: {}", min_all!(100, 50, 80,));
}`,
          expectedOutput: `最小値1: 42
最小値2: 3
最小値3: 50`,
        },
        {
          title: "構造体メソッドのボイラープレートを生成するマクロ",
          description:
            "ident と ty を組み合わせて、複数のNewtype構造体とgetterメソッドを一括生成します。",
          code: `macro_rules! define_id {
    ($name:ident, $inner:ty) => {
        #[derive(Debug, Clone, Copy, PartialEq, Eq)]
        struct $name($inner);

        impl $name {
            fn value(&self) -> $inner {
                self.0
            }
        }
    };
}

define_id!(UserId, u64);
define_id!(OrderId, u32);

fn main() {
    let uid = UserId(1001);
    let oid = OrderId(55);
    println!("UserId={}, OrderId={}", uid.value(), oid.value());
}`,
          expectedOutput: `UserId=1001, OrderId=55`,
        },
      ],
    },
    "procedural-macros": {
      id: "procedural-macros",
      summaryTitle: "手続き型マクロ（derive・属性・関数風）の仕組み",
      summaryBody:
        "手続き型マクロはRustの関数そのものをコンパイル時に実行し、入力の TokenStream を変換して新しい TokenStream（コード）を生成します。Serdeの #[derive(Serialize)] や Tokioの #[tokio::main]、sqlx::query! などのエコシステム基盤を支えています。",
      keyPoints: [
        "カスタムderive（#[derive(MyTrait)]）、属性マクロ（#[route(GET)]）、関数風マクロ（sql!(...)）の3種類がある",
        "Cargo.toml に [lib] proc-macro = true を設定した専用クレートとして定義する必要がある",
        "実務では syn（構文解析）と quote（トークン生成）クレートを組み合わせて書くのが標準",
        "cargo expand を使うとマクロが展開された後の実際のRustコードを確認できる",
      ],
      notes: [
        {
          title: "実務でのカスタムderiveマクロの実装例（syn + quote）",
          body: "手続き型マクロクレートでは、proc_macro::TokenStream を syn で AST に変換し、quote! でトレイト実装を生成して返します。",
          codeSnippet: {
            label: "proc-macroクレートの実装例（Cargo.toml: proc-macro = true）",
            code: `use proc_macro::TokenStream;
use quote::quote;
use syn::{parse_macro_input, DeriveInput};

#[proc_macro_derive(Describe)]
pub fn derive_describe(input: TokenStream) -> TokenStream {
    let input = parse_macro_input!(input as DeriveInput);
    let name = input.ident;

    let expanded = quote! {
        impl Describe for #name {
            fn type_name() -> &'static str {
                stringify!(#name)
            }
        }
    };
    TokenStream::from(expanded)
}`,
          },
        },
      ],
      examples: [
        {
          title: "deriveマクロが自動生成するトレイト実装の仕組みを体験する",
          description:
            "#[derive(Describe)] が生成するのと同じコードを宣言的マクロで再現し、コンパイル時コード生成の動きを確認します。",
          code: `trait Describe {
    fn type_name() -> &'static str;
    fn field_names() -> &'static [&'static str];
}

macro_rules! impl_describe {
    ($name:ident { $($field:ident),* $(,)? }) => {
        impl Describe for $name {
            fn type_name() -> &'static str {
                stringify!($name)
            }
            fn field_names() -> &'static [&'static str] {
                &[$(stringify!($field)),*]
            }
        }
    };
}

#[allow(dead_code)]
struct Article {
    title: String,
    views: u32,
}

impl_describe!(Article { title, views });

fn main() {
    let _ = Article { title: "Rust".into(), views: 10 };
    println!("型名: {}", Article::type_name());
    println!("フィールド: {:?}", Article::field_names());
}`,
          expectedOutput: `型名: Article
フィールド: ["title", "views"]`,
        },
        {
          title: "属性マクロ風の関数ラッパー（実行トレース）を再現する",
          description:
            "#[trace] のような属性マクロが関数の前後にログ出力を差し込む仕組みを、宣言的マクロでシンプルに再現します。",
          code: `macro_rules! traced_fn {
    (fn $name:ident ( $($arg:ident : $ty:ty),* ) -> $ret:ty $body:block) => {
        fn $name($($arg: $ty),*) -> $ret {
            println!("[enter] {}", stringify!($name));
            let result = (|| $body)();
            println!("[exit]  {} => {:?}", stringify!($name), result);
            result
        }
    };
}

traced_fn! {
    fn multiply(a: i32, b: i32) -> i32 {
        a * b
    }
}

fn main() {
    let ans = multiply(6, 7);
    println!("戻り値: {}", ans);
}`,
          expectedOutput: `[enter] multiply
[exit]  multiply => 42
戻り値: 42`,
        },
      ],
    },
  },
};
