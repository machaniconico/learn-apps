import type { CategoryContent } from "../types";

export const basicsCategory: CategoryContent = {
  id: "basics",
  intro:
    "Rustはメモリ安全性と高い実行性能を両立するシステムプログラミング言語です。このカテゴリでは、最初のHello Worldから変数・不変性、基本データ型、文字列、タプルと配列、演算子、コメント、フォーマット出力まで、Rustプログラミングの土台となる基本文法を学びます。",
  overviewExamples: [
    {
      title: "Rustプログラムの基本構成",
      description:
        "変数束縛・型推論・フォーマット出力を使ったシンプルなRustプログラムです。",
      code: `fn main() {
    let language = "Rust";
    let edition = 2021;
    let is_fast = true;

    println!("言語: {} (Edition {})", language, edition);
    println!("高速で安全: {}", is_fast);
}`,
      expectedOutput: `言語: Rust (Edition 2021)
高速で安全: true`,
    },
    {
      title: "不変変数と可変変数・基本演算",
      description:
        "mutによる可変変数の更新と、配列の要素を使った計算の例です。",
      code: `fn main() {
    let scores = [80, 90, 85];
    let mut total = 0;

    total += scores[0];
    total += scores[1];
    total += scores[2];

    let average = total as f64 / scores.len() as f64;
    println!("合計: {}, 平均: {:.1}", total, average);
}`,
      expectedOutput: `合計: 255, 平均: 85.0`,
    },
  ],
  quiz: [
    {
      question: "Rustでprintln!の末尾に付いている「!」は何を意味しますか？",
      options: [
        "エラーを無視すること",
        "通常の関数ではなくマクロであること",
        "破壊的な変更を行う関数であること",
        "非同期関数であること",
      ],
      answer: 1,
      explanation:
        "Rustでは末尾に「!」が付くものは関数ではなくマクロ（コンパイル時にコードを展開する仕組み）を表します。",
    },
    {
      question: "Rustの変数のデフォルトの性質として正しいものはどれですか？",
      options: [
        "デフォルトで可変（変更可能）である",
        "デフォルトで不変（immutable）であり、変更するにはmutが必要",
        "すべてグローバルスコープになる",
        "型注釈を必ず書かなければならない",
      ],
      answer: 1,
      explanation:
        "Rustではletで宣言した変数はデフォルトで不変です。値を再代入したい場合はlet mutと明示します。",
    },
    {
      question: "次のうち、Rustのシャドーイング（shadowing）の説明として正しいものはどれですか？",
      options: [
        "mutを付けた変数だけ値を上書きできる機能",
        "同じ変数名をletで再宣言し、型を変えることもできる機能",
        "定数constの値を実行時に書き換える機能",
        "他モジュールの変数を自動的に隠す機能",
      ],
      answer: 1,
      explanation:
        "シャドーイングではletを使って同じ名前の変数を新しく束縛できます。mutによる再代入と異なり、別の型へ変換することも可能です。",
    },
    {
      question: "固定長で同じ型の要素を並べた複合型はどれですか？",
      options: ["タプル (T, U)", "配列 [T; N]", "文字列スライス &str", "文字型 char"],
      answer: 1,
      explanation:
        "配列 [T; N] は同じ型Tの要素を固定長N個並べた複合型です。異なる型をまとめる場合はタプルを使います。",
    },
    {
      question: "println!でデバッグ出力（構造体や配列の中身の確認など）を行うプレースホルダはどれですか？",
      options: ["{}", "{:?}", "{:d}", "%v"],
      answer: 1,
      explanation:
        "{:?}はDebugトレイトを使ったデバッグ出力、{:#?}は改行とインデント付きの見やすいデバッグ出力を行います。",
    },
  ],
  lessons: {
    "hello-world": {
      id: "hello-world",
      summaryTitle: "最初のRustプログラムとprintln!マクロ",
      summaryBody:
        "Rustプログラムは必ずfn main()関数から実行が始まります。標準出力に文字列を表示するにはprintln!マクロを使用します。末尾の「!」は通常の関数ではなくマクロであることを示しており、プレースホルダ{}を使って値を安全に埋め込めます。",
      keyPoints: [
        "実行可能プログラムのエントリーポイントは常にfn main()",
        "println!は改行付きで標準出力へ出力するマクロ（print!は改行なし）",
        "文の末尾にはセミコロン「;」を付ける",
        "文字列中の{}に後ろの引数が順番に埋め込まれる",
      ],
      notes: [
        {
          title: "関数とマクロの違い",
          body: "println!のように末尾に「!」が付くものはマクロです。マクロはコンパイル時にフォーマット文字列と引数の数や型をチェックするため、実行時のフォーマットエラーを防げます。",
        },
      ],
      examples: [
        {
          title: "Hello Worldを表示する",
          description: "最も基本的なRustプログラムで、文字列を2行出力します。",
          code: `fn main() {
    println!("Hello, world!");
    println!("Rustの世界へようこそ！");
}`,
          expectedOutput: `Hello, world!
Rustの世界へようこそ！`,
        },
        {
          title: "print!とプレースホルダの使い方",
          description:
            "改行しないprint!と、{}へ複数の値を埋め込むprintln!の動作を確認します。",
          code: `fn main() {
    print!("Rust ");
    println!("is awesome!");
    println!("{} + {} = {}", 2, 3, 2 + 3);
}`,
          expectedOutput: `Rust is awesome!
2 + 3 = 5`,
        },
      ],
    },
    variables: {
      id: "variables",
      summaryTitle: "let・mut・シャドーイング・定数const",
      summaryBody:
        "Rustの変数はデフォルトで不変（immutable）です。意図しない値の書き換えを防ぎ、安全なコードを書くための設計になっています。変更が必要な場合はmutを付けます。また、同じ変数名をletで再宣言する「シャドーイング」や、コンパイル時に値が確定する「const定数」も重要です。",
      keyPoints: [
        "let x = 5; は不変変数となり、後から再代入できない",
        "let mut x = 5; とすると値を変更できる可変変数になる",
        "シャドーイング（let x = ...の再宣言）は不変性を保ちつつ値や型を変換できる",
        "constは必ず型注釈が必要で、命名はSCREAMING_SNAKE_CASEが慣例",
      ],
      examples: [
        {
          title: "可変変数（mut）と定数（const）",
          description: "mutを付けた変数の更新と、const定数の宣言方法を確認します。",
          code: `const MAX_POINTS: u32 = 100_000;

fn main() {
    let mut score = 10;
    println!("初期スコア: {}", score);

    score += 25;
    println!("更新後スコア: {}", score);
    println!("最大スコア: {}", MAX_POINTS);
}`,
          expectedOutput: `初期スコア: 10
更新後スコア: 35
最大スコア: 100000`,
        },
        {
          title: "シャドーイングによる値と型の変換",
          description:
            "同じ変数名を再束縛することで、mutを使わずに値や型を変換できます。",
          code: `fn main() {
    let x = 5;
    let x = x + 1;
    {
        let x = x * 2;
        println!("内側スコープのx: {}", x);
    }
    println!("外側スコープのx: {}", x);

    let spaces = "   ";
    let spaces = spaces.len();
    println!("空白の文字数: {}", spaces);
}`,
          expectedOutput: `内側スコープのx: 12
外側スコープのx: 6
空白の文字数: 3`,
        },
      ],
    },
    "data-types": {
      id: "data-types",
      summaryTitle: "整数・浮動小数点・bool・char型",
      summaryBody:
        "Rustは静的型付け言語であり、コンパイル時にすべての変数の型が確定している必要があります。多くの場合は型推論が働きますが、明示的に型注釈を書くこともできます。基本的なスカラー型には整数型、浮動小数点型、真偽値型、文字型の4種類があります。",
      keyPoints: [
        "整数型は符号付き（i8〜i128, isize）と符号なし（u8〜u128, usize）があり、デフォルトはi32",
        "浮動小数点型はf32とf64があり、デフォルトは高精度なf64",
        "真偽値型boolはtrueまたはfalseの2値を取る",
        "文字型charは4バイトのUnicodeスカラー値で、シングルクォートで囲む（日本語や絵文字も1文字）",
      ],
      examples: [
        {
          title: "整数型と浮動小数点型",
          description: "型注釈やリテラルのサフィックス、桁区切りアンダースコアの例です。",
          code: `fn main() {
    let signed: i32 = -42;
    let unsigned: u64 = 1_000_000;
    let hex = 0xff;
    let pi: f64 = 3.14159;
    let ratio: f32 = 0.5;

    println!("signed={}, unsigned={}, hex={}", signed, unsigned, hex);
    println!("pi={:.2}, ratio={}", pi, ratio);
}`,
          expectedOutput: `signed=-42, unsigned=1000000, hex=255
pi=3.14, ratio=0.5`,
        },
        {
          title: "真偽値（bool）と文字型（char）",
          description: "bool型とUnicode対応のchar型の基本的な使い方を確認します。",
          code: `fn main() {
    let is_active: bool = true;
    let is_empty = false;

    let letter: char = 'R';
    let kanji: char = '鉄';
    let crab: char = '🦀';

    println!("active={}, empty={}", is_active, is_empty);
    println!("chars: {} {} {}", letter, kanji, crab);
}`,
          expectedOutput: `active=true, empty=false
chars: R 鉄 🦀`,
        },
      ],
    },
    strings: {
      id: "strings",
      summaryTitle: "&strとStringの違いと基本操作",
      summaryBody:
        "Rustには主に2種類の文字列型があります。文字列リテラルなどで使われる不変の参照型「&str（文字列スライス）」と、ヒープに確保され内容を動的に追加・変更できる所有型「String」です。UTF-8でエンコードされるため、日本語も自然に扱えます。",
      keyPoints: [
        "&strは固定の文字列データへの参照で、コピーコストが非常に低い",
        "Stringはサイズ変更可能な所有型で、String::from()やto_string()で作る",
        "push_str()で文字列を追加、push()で1文字（char）を追加できる",
        "len()はバイト長を返すため、文字数を数えるときはchars().count()を使う",
      ],
      examples: [
        {
          title: "&strとStringの作成と追加",
          description: "文字列スライスからStringを作り、文字列や文字を追加します。",
          code: `fn main() {
    let greeting: &str = "こんにちは";
    let mut message = String::from(greeting);
    message.push_str("、Rust");
    message.push('!');

    println!("{}", message);
    println!("含まれるか: {}", message.contains("Rust"));
}`,
          expectedOutput: `こんにちは、Rust!
含まれるか: true`,
        },
        {
          title: "バイト数と文字数・置換操作",
          description:
            "UTF-8文字列におけるlen()（バイト長）とchars().count()（文字数）の違いを確認します。",
          code: `fn main() {
    let text = "Rust入門";
    println!("バイト数: {}", text.len());
    println!("文字数: {}", text.chars().count());

    let updated = text.replace("入門", "基礎");
    println!("置換後: {}", updated);
}`,
          expectedOutput: `バイト数: 10
文字数: 6
置換後: Rust基礎`,
        },
      ],
    },
    "tuples-arrays": {
      id: "tuples-arrays",
      summaryTitle: "複合型・固定長配列・インデックスアクセス",
      summaryBody:
        "複数の値を1つにまとめる基本の複合型が「タプル」と「配列」です。タプルは異なる型の値をまとめられ、配列は同じ型の値を固定長で保持します。どちらもコンパイル時に長さが決まっており、スタック上に効率よく配置されます。",
      keyPoints: [
        "タプルは(i32, f64, &str)のように異なる型をまとめられる",
        "タプルの要素にはtup.0のようなドット記法か、分配束縛（destructuring）でアクセスする",
        "配列は[T; N]の型を持ち、すべての要素が同じ型で長さは固定",
        "[0; 5]のように同じ値で初期化する省略記法がある",
      ],
      examples: [
        {
          title: "タプルの作成・分配束縛・アクセス",
          description: "異なる型の値をタプルにまとめ、分配束縛とインデックスで取り出します。",
          code: `fn main() {
    let user: (&str, u32, bool) = ("Alice", 28, true);
    let (name, age, active) = user;

    println!("名前: {}, 年齢: {}, 有効: {}", name, age, active);
    println!("直接アクセス: {} ({})", user.0, user.1);
}`,
          expectedOutput: `名前: Alice, 年齢: 28, 有効: true
直接アクセス: Alice (28)`,
        },
        {
          title: "配列の初期化と要素アクセス",
          description: "固定長配列の宣言、同じ値での初期化、長さ取得を確認します。",
          code: `fn main() {
    let days = ["月", "火", "水", "木", "金"];
    let zeros = [0; 4];

    println!("最初の曜日: {}, 最後の曜日: {}", days[0], days[4]);
    println!("要素数: {}", days.len());
    println!("zeros: {:?}", zeros);
}`,
          expectedOutput: `最初の曜日: 月, 最後の曜日: 金
要素数: 5
zeros: [0, 0, 0, 0]`,
        },
      ],
    },
    operators: {
      id: "operators",
      summaryTitle: "算術・比較・論理演算子とasキャスト",
      summaryBody:
        "Rustは一般的な算術演算子（+ - * / %）、比較演算子（== != < <= > >=）、論理演算子（&& || !）を備えています。重要な特徴として、異なる数値型同士の暗黙の型変換を行わないため、明示的にas演算子でキャストする必要があります。",
      keyPoints: [
        "整数同士の除算（/）は小数点以下が切り捨てられる",
        "異なる数値型（例: i32とf64）はそのまま演算できず、asで明示的に変換する",
        "論理演算子&&と||は短絡評価（左辺で結果が決まれば右辺を評価しない）を行う",
        "複合代入演算子（+=, -=, *= など）が利用可能（対象はmutが必要）",
      ],
      examples: [
        {
          title: "算術演算子とasによる型変換",
          description: "整数除算と浮動小数点除算の違い、asキャストの使い方を確認します。",
          code: `fn main() {
    let a = 7;
    let b = 2;

    println!("整数除算: {} / {} = {} (余り {})", a, b, a / b, a % b);

    let precise = a as f64 / b as f64;
    println!("浮動小数点除算: {}", precise);

    let truncated = 3.9_f64 as i32;
    println!("切り捨てキャスト: {}", truncated);
}`,
          expectedOutput: `整数除算: 7 / 2 = 3 (余り 1)
浮動小数点除算: 3.5
切り捨てキャスト: 3`,
        },
        {
          title: "比較演算子と論理演算子",
          description: "条件判定でよく使う比較演算と論理演算の結果を確認します。",
          code: `fn main() {
    let age = 20;
    let has_ticket = true;

    let can_enter = age >= 18 && has_ticket;
    let is_discount = age < 12 || age >= 65;

    println!("入場可能: {}", can_enter);
    println!("割引対象: {}", is_discount);
    println!("反転: {}", !is_discount);
}`,
          expectedOutput: `入場可能: true
割引対象: false
反転: true`,
        },
      ],
    },
    "comments-docs": {
      id: "comments-docs",
      summaryTitle: "通常コメントと///ドキュメントコメント",
      summaryBody:
        "コードの意図を伝えるコメントは保守性を高めるために欠かせません。Rustには通常の行コメント（//）やブロックコメント（/* ... */）に加えて、cargo docでHTMLドキュメントを自動生成できるドキュメントコメント（///）が標準で用意されています。",
      keyPoints: [
        "// から行末までが1行コメント、/* ... */ が複数行コメント",
        "/// は直後の関数や構造体を説明するドキュメントコメント（Markdown記法対応）",
        "//! はファイルやモジュール全体を説明する内部ドキュメントコメント",
        "ドキュメントコメント内のコードブロックはcargo testで自動テスト（Docテスト）される",
      ],
      examples: [
        {
          title: "通常コメントの書き方",
          description: "行コメントとブロックコメントを使った基本的な記述例です。",
          code: `fn main() {
    // 商品の単価（円）
    let price = 1200;
    /*
       消費税10%を加算した
       税込価格を計算する
    */
    let tax_included = price + price / 10;

    println!("税込価格: {}円", tax_included); // 結果を出力
}`,
          expectedOutput: `税込価格: 1320円`,
        },
        {
          title: "ドキュメントコメント（///）の活用",
          description: "関数の仕様をドキュメントコメントで記述する例です。",
          code: `/// 2つの整数の合計を返します。
///
/// # 引数
/// * \`a\` - 1つ目の整数
/// * \`b\` - 2つ目の整数
fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn main() {
    let result = add(15, 27);
    println!("15 + 27 = {}", result);
}`,
          expectedOutput: `15 + 27 = 42`,
        },
      ],
    },
    formatting: {
      id: "formatting",
      summaryTitle: "{}・{:?}・{:#?}・format!の活用",
      summaryBody:
        "Rustのフォーマット機能は非常に強力で、出力先の調整やデバッグ表示、文字列の組み立てまで一貫した構文で行えます。Display出力の{}、Debug出力の{:?}、整形デバッグ出力の{:#?}、そしてStringを生成するformat!マクロを押さえておきましょう。",
      keyPoints: [
        "{}はユーザー向けの表示（Display）、{:?}は開発者向けのデバッグ表示（Debug）",
        "{:#?}を使うと配列や構造体がインデント付きで複数行に見やすく表示される",
        "{:.2}で小数点以下2桁、{:05}でゼロ埋め5桁など細かい書式指定が可能",
        "format!マクロはprintln!と同じ書式で新しいStringを生成する",
      ],
      examples: [
        {
          title: "書式指定子とformat!マクロ",
          description: "桁揃え、小数点桁数、進数変換、format!による文字列生成を確認します。",
          code: `fn main() {
    let num = 42;
    let pi = 3.141592;

    println!("ゼロ埋め: {:05}", num);
    println!("16進数: {:x} / 2進数: {:b}", num, num);
    println!("小数2桁: {:.2}", pi);

    let label = format!("ID-{:03}: {}", 7, "Rust");
    println!("{}", label);
}`,
          expectedOutput: `ゼロ埋め: 00042
16進数: 2a / 2進数: 101010
小数2桁: 3.14
ID-007: Rust`,
        },
        {
          title: "デバッグ出力（{:?}と{:#?}）",
          description: "配列やタプルをDebug形式で出力して中身を確認します。",
          code: `fn main() {
    let pair = ("Rust", 2021);
    let nums = [10, 20, 30];

    println!("1行Debug: {:?}", pair);
    println!("配列Debug: {:?}", nums);
    println!("整形Debug:\\n{:#?}", nums);
}`,
          expectedOutput: `1行Debug: ("Rust", 2021)
配列Debug: [10, 20, 30]
整形Debug:
[
    10,
    20,
    30,
]`,
        },
      ],
    },
  },
};
