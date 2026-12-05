import type { CategoryContent } from "../types";

export const functionsCategory: CategoryContent = {
  id: "functions",
  intro:
    "関数は処理を整理し再利用するための基本単位です。Rustでは通常のfnによる関数定義に加えて、周囲の変数をキャプチャできるクロージャ、関数を引数に取る高階関数、値を返さない発散関数（!）や再帰関数など、表現力豊かな関数機能を備えています。",
  overviewExamples: [
    {
      title: "関数定義とクロージャの組み合わせ",
      description:
        "通常の関数とクロージャを使って数値の変換処理を行う例です。",
      code: `fn square(n: i32) -> i32 {
    n * n
}

fn main() {
    let offset = 10;
    let add_offset = |x: i32| x + offset;

    let result = add_offset(square(4));
    println!("4^2 + 10 = {}", result);
}`,
      expectedOutput: `4^2 + 10 = 26`,
    },
    {
      title: "高階関数で処理を抽象化する",
      description: "別の関数を引数に受け取って適用する高階関数の例です。",
      code: `fn apply_twice(f: fn(i32) -> i32, x: i32) -> i32 {
    f(f(x))
}

fn double(n: i32) -> i32 {
    n * 2
}

fn main() {
    println!("doubleを2回適用: {}", apply_twice(double, 3));
}`,
      expectedOutput: `doubleを2回適用: 12`,
    },
  ],
  quiz: [
    {
      question: "Rustの関数名として推奨されている命名規則（スタイル）はどれですか？",
      options: [
        "camelCase（例: calculateTotal）",
        "PascalCase（例: CalculateTotal）",
        "snake_case（例: calculate_total）",
        "SCREAMING_SNAKE_CASE（例: CALCULATE_TOTAL）",
      ],
      answer: 2,
      explanation:
        "Rustでは関数名や変数名にスネークケース（小文字とアンダースコア区切り）を使うのが標準規約です。",
    },
    {
      question: "Rustの関数定義における引数と戻り値の型注釈について正しいものはどれですか？",
      options: [
        "引数の型注釈はすべて省略して型推論に任せられる",
        "すべての引数には必ず型注釈を書く必要がある",
        "戻り値がある場合は必ずreturnキーワードを使わなければならない",
        "戻り値がない関数はvoid型を返す",
      ],
      answer: 1,
      explanation:
        "Rustの関数シグネチャでは、すべての引数に型注釈を明記する必要があります。戻り値がない場合はユニット型()が返されます。",
    },
    {
      question: "次のクロージャのうち、周囲の変数factorをキャプチャして引数xに掛ける書き方として正しいものはどれですか？",
      options: [
        "(x) => x * factor",
        "|x| x * factor",
        "fn(x) { x * factor }",
        "lambda x: x * factor",
      ],
      answer: 1,
      explanation:
        "Rustのクロージャは縦棒「|引数| 本体」の形式で記述し、定義されたスコープの変数を自動的にキャプチャできます。",
    },
    {
      question: "キャプチャありのクロージャを関数の引数として受け取る際に使うトレイト境界はどれですか？",
      options: [
        "fn(i32) -> i32 のみ",
        "Fn / FnMut / FnOnce トレイト",
        "Copy トレイト",
        "Display トレイト",
      ],
      answer: 1,
      explanation:
        "関数ポインタfn(...)は環境をキャプチャしないクロージャしか受け取れません。環境をキャプチャするクロージャを受け取るにはimpl Fn(...)などのトレイト境界を使います。",
    },
    {
      question: "決して呼び出し元に制御を返さない発散関数（diverging function）の戻り値型はどれですか？",
      options: ["()", "None", "!", "never"],
      answer: 2,
      explanation:
        "never型は「!」で表されます。panic!や無限ループのように呼び出し元へ戻らない関数の戻り値型として使われ、任意の型に変換（型強制）できます。",
    },
  ],
  lessons: {
    basics: {
      id: "basics",
      summaryTitle: "fnによる定義・スネークケース命名",
      summaryBody:
        "Rustではfnキーワードを使って関数を定義します。関数名は小文字とアンダースコアを使うスネークケース（snake_case）が規約です。また、関数の定義位置は呼び出し元の前でも後でも構いません。",
      keyPoints: [
        "fn 関数名() { ... } の形式で定義する",
        "関数名はsnake_case（例: print_greeting）にするのがRustの標準規約",
        "同じスコープ内であれば、呼び出し元より後ろに定義しても問題なく呼び出せる",
        "処理を小さな関数に分割することで、コードの可読性と再利用性が高まる",
      ],
      examples: [
        {
          title: "関数の定義と呼び出し順序",
          description: "main関数の後ろに定義した関数を呼び出す基本的な例です。",
          code: `fn main() {
    println!("処理を開始します");
    greet_user();
    show_separator();
    println!("処理が完了しました");
}

fn greet_user() {
    println!("こんにちは、Rust学習者さん！");
}

fn show_separator() {
    println!("--------------------");
}`,
          expectedOutput: `処理を開始します
こんにちは、Rust学習者さん！
--------------------
処理が完了しました`,
        },
        {
          title: "関数から別の関数を呼び出す",
          description: "複数の小さな関数を組み合わせて処理を構造化する例です。",
          code: `fn print_header() {
    println!("=== レポート ===");
}

fn print_body() {
    println!("進捗: 100%");
}

fn print_report() {
    print_header();
    print_body();
}

fn main() {
    print_report();
}`,
          expectedOutput: `=== レポート ===
進捗: 100%`,
        },
      ],
    },
    "parameters-returns": {
      id: "parameters-returns",
      summaryTitle: "型注釈・暗黙の戻り値・ユニット型()",
      summaryBody:
        "関数の引数には必ず型注釈を付けます。戻り値がある場合は「-> 型」を書き、関数本体の最後の式（セミコロンなし）が暗黙的に戻り値になります。途中終了したい場合のみreturnキーワードを使います。戻り値型を省略した関数は暗黙的にユニット型()を返します。",
      keyPoints: [
        "すべての引数に「名前: 型」の形式で型注釈が必須",
        "戻り値は「-> 型」で宣言し、末尾の式（セミコロンなし）が返される",
        "早期リターンしたい場合はreturn 値; を使用する",
        "戻り値を返さない関数の型はユニット型 () であり、タプルを使えば複数値を返せる",
      ],
      examples: [
        {
          title: "暗黙の戻り値と早期リターン",
          description: "末尾の式による返却と、条件に応じた早期returnの使い分けを確認します。",
          code: `fn multiply(a: i32, b: i32) -> i32 {
    a * b
}

fn safe_divide(a: i32, b: i32) -> i32 {
    if b == 0 {
        return 0;
    }
    a / b
}

fn main() {
    println!("6 * 7 = {}", multiply(6, 7));
    println!("10 / 2 = {}", safe_divide(10, 2));
    println!("10 / 0 = {}", safe_divide(10, 0));
}`,
          expectedOutput: `6 * 7 = 42
10 / 2 = 5
10 / 0 = 0`,
        },
        {
          title: "タプルでの複数値返却とユニット型()",
          description: "タプルを使って商と余りを同時に返す関数と、ユニット型()を返す関数の例です。",
          code: `fn div_rem(dividend: i32, divisor: i32) -> (i32, i32) {
    (dividend / divisor, dividend % divisor)
}

fn log_message(msg: &str) {
    println!("[LOG] {}", msg);
}

fn main() {
    let (quotient, remainder) = div_rem(17, 5);
    println!("17 ÷ 5 = {} 余り {}", quotient, remainder);

    let unit = log_message("計算完了");
    println!("戻り値: {:?}", unit);
}`,
          expectedOutput: `17 ÷ 5 = 3 余り 2
[LOG] 計算完了
戻り値: ()`,
        },
      ],
    },
    closures: {
      id: "closures",
      summaryTitle: "|x|による無名関数と環境キャプチャ",
      summaryBody:
        "クロージャは変数に保存したり別の関数に渡したりできる無名関数です。通常の関数と異なり、引数や戻り値の型は多くの場合推論されるため省略でき、さらに定義されたスコープ内の変数をキャプチャ（取り込み）して利用できます。",
      keyPoints: [
        "|引数| 式 または |引数| { ... } の形式で記述する",
        "引数や戻り値の型は呼び出し方から自動推論される（明示も可能）",
        "クロージャは外側のスコープの変数を参照・可変参照・所有権移動（move）でキャプチャできる",
        "イテレータのmapやfilterなどの引数として頻繁に使われる",
      ],
      examples: [
        {
          title: "クロージャの基本と環境キャプチャ",
          description: "外側の変数tax_rateをキャプチャして税込価格を計算するクロージャです。",
          code: `fn main() {
    let tax_rate = 1.1;
    let with_tax = |price: f64| (price * tax_rate).round() as i32;

    println!("1000円の税込: {}円", with_tax(1000.0));
    println!("2500円の税込: {}円", with_tax(2500.0));
}`,
          expectedOutput: `1000円の税込: 1100円
2500円の税込: 2750円`,
        },
        {
          title: "可変キャプチャとmoveキーワード",
          description: "外側の可変変数を更新するクロージャと、moveで所有権を取り込むクロージャの例です。",
          code: `fn main() {
    let mut count = 0;
    let mut increment = || {
        count += 1;
        println!("カウント: {}", count);
    };

    increment();
    increment();

    let name = String::from("Rust");
    let greet = move || println!("Hello, {}!", name);
    greet();
}`,
          expectedOutput: `カウント: 1
カウント: 2
Hello, Rust!`,
        },
      ],
    },
    "higher-order": {
      id: "higher-order",
      summaryTitle: "関数ポインタfnとクロージャを引数に取る",
      summaryBody:
        "関数を引数として受け取ったり、関数を戻り値として返したりする関数を「高階関数」と呼びます。Rustでは通常の関数やキャプチャなしクロージャを受け取る関数ポインタ型「fn(...) -> ...」と、あらゆるクロージャを受け取れる「impl Fn(...) -> ...」を使い分けます。",
      keyPoints: [
        "関数ポインタ型 fn(i32) -> i32 は通常の関数や環境をキャプチャしないクロージャを受け取れる",
        "impl Fn(i32) -> i32 のようにトレイト境界を使うと、環境をキャプチャするクロージャも受け取れる",
        "impl Fn(...) -> ... を戻り値型に指定すると、関数からクロージャを返せる",
        "共通の枠組みと個別の処理（コールバック）を分離して柔軟な設計ができる",
      ],
      examples: [
        {
          title: "関数ポインタとimpl Fnを引数に取る",
          description: "配列の各要素に関数やクロージャを適用して結果を出力します。",
          code: `fn transform_and_print(nums: &[i32], f: impl Fn(i32) -> i32) {
    let results: Vec<i32> = nums.iter().map(|&n| f(n)).collect();
    println!("{:?}", results);
}

fn triple(n: i32) -> i32 {
    n * 3
}

fn main() {
    let data = [1, 2, 3, 4];
    let bonus = 10;

    transform_and_print(&data, triple);
    transform_and_print(&data, |x| x + bonus);
}`,
          expectedOutput: `[3, 6, 9, 12]
[11, 12, 13, 14]`,
        },
        {
          title: "クロージャを返す高階関数",
          description: "指定した倍率を掛けるクロージャを生成して返すファクトリ関数の例です。",
          code: `fn make_multiplier(factor: i32) -> impl Fn(i32) -> i32 {
    move |x| x * factor
}

fn main() {
    let times_two = make_multiplier(2);
    let times_five = make_multiplier(5);

    println!("2倍: {}", times_two(7));
    println!("5倍: {}", times_five(7));
}`,
          expectedOutput: `2倍: 14
5倍: 35`,
        },
      ],
    },
    "diverging-functions": {
      id: "diverging-functions",
      summaryTitle: "never型(!)と再帰関数の書き方",
      summaryBody:
        "panic!や無限ループのように呼び出し元へ決して制御を返さない関数を「発散関数（diverging function）」と呼び、戻り値型にnever型「!」を指定します。また、関数が自分自身を呼び出す「再帰関数」では、必ず終了条件（ベースケース）を設けて無限再帰を防ぐことが重要です。",
      keyPoints: [
        "never型「!」は「値が決して生成されない」ことを表し、任意の型に型強制できる",
        "matchやifの分岐内でpanic!やcontinue/breakが任意の型と共存できるのは「!」型のおかげ",
        "再帰関数は「ベースケース（終了条件）」と「再帰ステップ」の2つで構成する",
        "深い再帰はスタックオーバーフローを起こす可能性があるため、大きな回数ではループも検討する",
      ],
      examples: [
        {
          title: "発散関数（never型 !）の仕組み",
          description:
            "never型を返す関数がmatch式の中で数値型（i32）のブランチと共存できることを確認します。",
          code: `fn fail_with(msg: &str) -> ! {
    panic!("致命的エラー: {}", msg);
}

fn parse_positive(input: &str) -> i32 {
    match input.parse::<i32>() {
        Ok(n) if n > 0 => n,
        _ => fail_with("正の整数ではありません"),
    }
}

fn main() {
    let n = parse_positive("42");
    println!("パース成功: {}", n);
}`,
          expectedOutput: `パース成功: 42`,
        },
        {
          title: "再帰関数による階乗とフィボナッチ数",
          description: "ベースケースを明示した再帰関数で階乗とフィボナッチ数列を計算します。",
          code: `fn factorial(n: u64) -> u64 {
    if n <= 1 {
        1
    } else {
        n * factorial(n - 1)
    }
}

fn fibonacci(n: u32) -> u32 {
    match n {
        0 => 0,
        1 => 1,
        _ => fibonacci(n - 1) + fibonacci(n - 2),
    }
}

fn main() {
    println!("5! = {}", factorial(5));
    println!("fib(7) = {}", fibonacci(7));
}`,
          expectedOutput: `5! = 120
fib(7) = 13`,
        },
      ],
    },
  },
};
