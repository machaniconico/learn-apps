import type { CategoryContent } from "../types";

export const genericsTraitsCategory: CategoryContent = {
  id: "generics-traits",
  intro:
    "ジェネリクスは具体的な型を抽象化してコードの重複をなくし、トレイトは型が備えるべき「振る舞い（インターフェース）」を定義します。Rustのジェネリクスはコンパイル時に具体型ごとに展開（単相化）されるため、実行時のオーバーヘッドなしで高い抽象化を実現できます。",
  overviewExamples: [
    {
      title: "トレイトとジェネリクスによる多態性",
      description:
        "面積を計算する Shape トレイトを定義し、ジェネリック関数で異なる図形型を統一的に扱います。",
      code: `trait Shape {
    fn name(&self) -> &str;
    fn area(&self) -> f64;
}

struct Rectangle {
    width: f64,
    height: f64,
}

struct Circle {
    radius: f64,
}

impl Shape for Rectangle {
    fn name(&self) -> &str { "長方形" }
    fn area(&self) -> f64 { self.width * self.height }
}

impl Shape for Circle {
    fn name(&self) -> &str { "円" }
    fn area(&self) -> f64 { std::f64::consts::PI * self.radius * self.radius }
}

fn print_area<T: Shape>(shape: &T) {
    println!("{}: 面積 = {:.2}", shape.name(), shape.area());
}

fn main() {
    let rect = Rectangle { width: 4.0, height: 3.0 };
    let circle = Circle { radius: 2.0 };
    print_area(&rect);
    print_area(&circle);
}`,
      expectedOutput: `長方形: 面積 = 12.00
円: 面積 = 12.57`,
      height: "360px",
    },
  ],
  quiz: [
    {
      question: "Rustのジェネリクスが実行時のパフォーマンス低下を引き起こさない理由（単相化：Monomorphization）として正しい説明はどれですか？",
      options: [
        "すべての型を暗黙的に Box でヒープ確保しているため",
        "コンパイル時に使用される具体型ごとに専用のコードが生成されるため",
        "実行時にJITコンパイラが型を最適化するため",
        "ジェネリクスは数値型にしか使えないため",
      ],
      answer: 1,
      explanation:
        "Rustコンパイラはジェネリックな関数や型を、実際に使われた具体型（i32やStringなど）ごとに展開して最適化するため、静的ディスパッチでは実行時コストがゼロになります。",
    },
    {
      question: "トレイト境界が複雑になったときにシグネチャを読みやすく記述するための構文はどれですか？",
      options: ["using 句", "where 句", "extends 句", "implements 句"],
      answer: 1,
      explanation:
        "`where T: Display + Clone, U: Debug` のように `where` 句を使うと、関数名・引数・戻り値と境界条件を分離して見通しよく書けます。",
    },
    {
      question: "異なる具体型を1つの `Vec` にまとめて格納し、共通のトレイトメソッドを呼び出したい場合に使う仕組みはどれですか？",
      options: [
        "Vec<impl Trait>",
        "Vec<Box<dyn Trait>>（トレイトオブジェクト）",
        "Vec<T: Trait>",
        "#[derive(Trait)]",
      ],
      answer: 1,
      explanation:
        "静的ディスパッチの `impl Trait` やジェネリクスは1つの具体型しか持てませんが、`Box<dyn Trait>` のようなトレイトオブジェクトを使うと動的ディスパッチで異種型を混在させられます。",
    },
    {
      question: "トレイトの「関連型（Associated Type）」がジェネリック型パラメータより適している典型的なケースはどれですか？",
      options: [
        "1つの型に対して、トレイトの実装が論理的に1通りに決まるとき（例: Iterator の Item）",
        "1つの型に対して、複数の異なる出力型で同じトレイトを何度も実装したいとき",
        "トレイトにメソッドを1つも定義しないとき",
        "unsafe コードを回避したいとき",
      ],
      answer: 0,
      explanation:
        "`Iterator` の要素型 `type Item;` のように、実装する型ごとに一意に決まる型は関連型にすると呼び出し側の型注釈が不要になり簡潔になります。",
    },
    {
      question: "`#[derive(Debug, Clone, PartialEq)]` を使うための前提条件として正しいものはどれですか？",
      options: [
        "構造体のフィールドがすべてプリミティブ型であること",
        "構造体やenumに含まれるすべてのフィールドの型が、同じトレイトを実装していること",
        "pub キーワードがすべてのフィールドについていること",
        "struct だけで使え、enum には使えないこと",
      ],
      answer: 1,
      explanation:
        "`#[derive(...)]` は各フィールドに対して同じトレイトの実装を委譲するコードを生成するため、全フィールドが対象トレイトを実装している必要があります。",
    },
  ],
  lessons: {
    "generics-basics": {
      id: "generics-basics",
      summaryTitle: "関数・構造体・enum におけるジェネリクス <T>",
      summaryBody:
        "型パラメータ `<T>` を使うと、整数でも文字列でも同じロジックやデータ構造を再利用できます。Rustではコンパイル時に具体型ごとのコードが生成（単相化）されるため、手書きで型ごとに複製した場合と同等の速度で動作します。",
      keyPoints: [
        "関数は `fn swap<T>(a: T, b: T) -> (T, T)` のように関数名の直後に型パラメータを宣言する",
        "構造体や `enum` は `struct Pair<T, U>` のように複数の型パラメータを持てる",
        "`impl<T> Pair<T>` で全型共通のメソッドを、`impl Pair<f64>` のように特定型専用のメソッドも定義できる",
        "単相化（Monomorphization）により、ジェネリクスの実行時オーバーヘッドは発生しない",
      ],
      examples: [
        {
          title: "ジェネリック構造体と特定型専用メソッド",
          description:
            "任意の型 T を保持する Point<T> を定義し、f64 のときだけ原点からの距離メソッドを提供します。",
          code: `struct Point<T> {
    x: T,
    y: T,
}

impl<T> Point<T> {
    fn new(x: T, y: T) -> Self {
        Self { x, y }
    }
}

impl Point<f64> {
    fn distance_from_origin(&self) -> f64 {
        (self.x * self.x + self.y * self.y).sqrt()
    }
}

fn main() {
    let p_int = Point::new(3, 4);
    let p_float = Point::new(3.0, 4.0);
    println!("整数点: ({}, {})", p_int.x, p_int.y);
    println!("原点からの距離: {:.1}", p_float.distance_from_origin());
}`,
          expectedOutput: `整数点: (3, 4)
原点からの距離: 5.0`,
          height: "300px",
        },
        {
          title: "複数型パラメータを持つジェネリック関数",
          description:
            "2つの異なる型を混ぜて新しい構造体を返す mixup メソッドの例です。",
          code: `#[derive(Debug)]
struct Pair<T, U> {
    first: T,
    second: U,
}

impl<T, U> Pair<T, U> {
    fn mixup<V, W>(self, other: Pair<V, W>) -> Pair<T, W> {
        Pair {
            first: self.first,
            second: other.second,
        }
    }
}

fn main() {
    let p1 = Pair { first: 10, second: "hello" };
    let p2 = Pair { first: true, second: 3.14 };
    let mixed = p1.mixup(p2);
    println!("{:?}", mixed);
}`,
          expectedOutput: `Pair { first: 10, second: 3.14 }`,
          height: "280px",
        },
      ],
    },
    "traits-basics": {
      id: "traits-basics",
      summaryTitle: "トレイトによる振る舞いの定義とデフォルト実装",
      summaryBody:
        "トレイト（`trait`）は他言語のインターフェースに近い仕組みで、「この型はどんなメソッドを持つか」を契約として定義します。デフォルト実装を持たせることで、実装側の負担を減らしつつ必要に応じて上書きできます。",
      keyPoints: [
        "`trait Summary { fn summarize(&self) -> String; }` のようにメソッドシグネチャを宣言する",
        "トレイト内でメソッド本体を書くと「デフォルト実装」になり、`impl Trait for Type {}` だけで利用できる",
        "デフォルト実装の中から同じトレイト内の必須メソッドを呼び出す設計がよく使われる",
        "孤児ルール（Orphan Rule）により、トレイトか型の少なくとも一方が自分のクレートで定義されている必要がある",
      ],
      examples: [
        {
          title: "デフォルト実装を持つトレイト",
          description:
            "必須メソッド author() だけ実装すれば、デフォルト実装の summarize() が自動で動く例です。",
          code: `trait Summary {
    fn author(&self) -> &str;

    fn summarize(&self) -> String {
        format!("(詳細を読む... by {})", self.author())
    }
}

struct Article {
    title: String,
    writer: String,
}

struct Note {
    writer: String,
}

impl Summary for Article {
    fn author(&self) -> &str {
        &self.writer
    }

    fn summarize(&self) -> String {
        format!("『{}』 by {}", self.title, self.author())
    }
}

impl Summary for Note {
    fn author(&self) -> &str {
        &self.writer
    }
}

fn main() {
    let article = Article {
        title: "Rust入門".to_string(),
        writer: "Alice".to_string(),
    };
    let note = Note {
        writer: "Bob".to_string(),
    };
    println!("{}", article.summarize());
    println!("{}", note.summarize());
}`,
          expectedOutput: `『Rust入門』 by Alice
(詳細を読む... by Bob)`,
          height: "360px",
        },
        {
          title: "既存型（標準型）に独自トレイトを実装する",
          description:
            "自分のクレートで定義したトレイトであれば、i32 や &str のような標準型にも拡張メソッドのように実装できます。",
          code: `trait Truncate {
    fn truncate_chars(&self, max_chars: usize) -> String;
}

impl Truncate for str {
    fn truncate_chars(&self, max_chars: usize) -> String {
        let count = self.chars().count();
        if count <= max_chars {
            self.to_string()
        } else {
            let head: String = self.chars().take(max_chars).collect();
            format!("{}...", head)
        }
    }
}

fn main() {
    println!("{}", "Rustプログラミング".truncate_chars(4));
    println!("{}", "Rust".truncate_chars(4));
}`,
          expectedOutput: `Rust...
Rust`,
          height: "280px",
        },
      ],
    },
    "trait-bounds": {
      id: "trait-bounds",
      summaryTitle: "トレイト境界・impl Trait・where 句",
      summaryBody:
        "ジェネリック型 `T` に対して比較や表示などの操作を行うには、「`T` はこのトレイトを実装していること」という制約（トレイト境界）を指定します。簡潔な `impl Trait` 構文と、複雑な制約を整理する `where` 句を使い分けます。",
      keyPoints: [
        "`fn largest<T: PartialOrd>(list: &[T]) -> &T` のように型パラメータに境界を付ける",
        "`+` で複数境界を指定できる（例: `T: Display + Clone`）",
        "引数位置の `impl Trait` はジェネリクスの構文糖衣、戻り値位置の `impl Trait` は具体型を隠蔽する（ただし単一の具体型のみ返せる）",
        "制約が多いときは `where` 句でシグネチャの後ろに分離すると可読性が高まる",
      ],
      examples: [
        {
          title: "PartialOrd 境界で最大値を求めるジェネリック関数",
          description:
            "スライスから最大値への参照を返す関数を、コピー不要（&T 返却）かつ任意の比較可能型で動作するように実装します。",
          code: `fn largest<T: PartialOrd>(slice: &[T]) -> Option<&T> {
    let mut best = slice.first()?;
    for item in &slice[1..] {
        if item > best {
            best = item;
        }
    }
    Some(best)
}

fn main() {
    let nums = [12, 45, 7, 89, 34];
    let chars = ['r', 'u', 's', 't'];
    println!("最大数値: {:?}", largest(&nums));
    println!("最大文字: {:?}", largest(&chars));
}`,
          expectedOutput: `最大数値: Some(89)
最大文字: Some('u')`,
          height: "280px",
        },
        {
          title: "where 句と条件付き実装（ブランケット実装の考え方）",
          description:
            "where 句で複数トレイトを制約し、さらに特定の境界を満たすときだけ使えるメソッドを impl します。",
          code: `use std::fmt::{Debug, Display};

struct Wrapper<T> {
    value: T,
}

impl<T> Wrapper<T>
where
    T: Display + PartialOrd,
{
    fn compare_and_print(&self, other: &T) {
        if &self.value >= other {
            println!("{} は {} 以上", self.value, other);
        } else {
            println!("{} は {} 未満", self.value, other);
        }
    }
}

fn log_pair<T, U>(a: &T, b: &U)
where
    T: Display,
    U: Debug,
{
    println!("display={}, debug={:?}", a, b);
}

fn main() {
    let w = Wrapper { value: 42 };
    w.compare_and_print(&30);
    w.compare_and_print(&50);
    log_pair(&"Rust", &vec![1, 2, 3]);
}`,
          expectedOutput: `42 は 30 以上
42 は 50 未満
display=Rust, debug=[1, 2, 3]`,
          height: "340px",
        },
      ],
    },
    "standard-traits": {
      id: "standard-traits",
      summaryTitle: "よく使う標準トレイト（Display・From・Default 等）",
      summaryBody:
        "Rustの標準ライブラリは、`Debug`・`Display`・`Clone`・`PartialEq`・`Default`・`From`/`Into` といった基本トレイトを中心に設計されています。これらを適切に実装すると、標準機能や外部クレートとシームレスに連携できます。",
      keyPoints: [
        "`Display` はユーザー向けの整形出力（`{}`）、`Debug` は開発者向けのデバッグ出力（`{:?}`）",
        "`From<T>` を実装すると、逆方向の `Into<U>` が標準ライブラリのブランケット実装により自動で使えるようになる",
        "`Default` を実装すると `Type::default()` や構造体更新構文 `..Default::default()` が使える",
        "`PartialEq` / `Eq` / `PartialOrd` / `Ord` を実装すると比較演算子や `.sort()` が使えるようになる",
      ],
      examples: [
        {
          title: "Display と From/Into の実装",
          description:
            "RGBカラー型に Display とタプルからの From 変換を実装します。From を実装するだけで .into() も自動で有効になります。",
          code: `use std::fmt;

#[derive(Debug, PartialEq)]
struct Color {
    r: u8,
    g: u8,
    b: u8,
}

impl fmt::Display for Color {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "#{:02X}{:02X}{:02X}", self.r, self.g, self.b)
    }
}

impl From<(u8, u8, u8)> for Color {
    fn from((r, g, b): (u8, u8, u8)) -> Self {
        Self { r, g, b }
    }
}

fn main() {
    let c1 = Color::from((255, 128, 0));
    let c2: Color = (255, 128, 0).into();
    println!("hex: {}", c1);
    println!("一致: {}", c1 == c2);
}`,
          expectedOutput: `hex: #FF8000
一致: true`,
          height: "310px",
        },
        {
          title: "Default トレイトと構造体更新構文",
          description:
            "設定構造体に Default を実装し、変更したいフィールドだけ上書きしてインスタンス化します。",
          code: `#[derive(Debug)]
struct ServerConfig {
    host: String,
    port: u16,
    max_connections: usize,
}

impl Default for ServerConfig {
    fn default() -> Self {
        Self {
            host: "127.0.0.1".to_string(),
            port: 8080,
            max_connections: 100,
        }
    }
}

fn main() {
    let cfg = ServerConfig {
        port: 3000,
        ..ServerConfig::default()
    };
    println!("{}:{} (max={})", cfg.host, cfg.port, cfg.max_connections);
}`,
          expectedOutput: `127.0.0.1:3000 (max=100)`,
          height: "280px",
        },
      ],
    },
    "trait-objects": {
      id: "trait-objects",
      summaryTitle: "トレイトオブジェクト（dyn Trait）と動的ディスパッチ",
      summaryBody:
        "実行時まで具体型が決まらない場合や、異なる型を1つのコレクション（例: UIウィジェット一覧やプラグイン一覧）に混在させたいときは、`&dyn Trait` や `Box<dyn Trait>` のトレイトオブジェクトを使います。仮想関数テーブル（vtable）を介して動的ディスパッチが行われます。",
      keyPoints: [
        "`dyn Trait` はサイズ不定（DST）のため、参照 `&dyn Trait` やスマートポインタ `Box<dyn Trait>` 経由で扱う",
        "異なる具体型を `Vec<Box<dyn Trait>>` に格納して一括処理できる",
        "動的ディスパッチはわずかな間接呼び出しコストがある代わり、バイナリサイズの肥大化を抑えられる",
        "トレイトオブジェクト化できるのは「dyn互換（旧: オブジェクト安全）」なトレイトのみ（`Self` を値で返さない、ジェネリックメソッドを持たない等）",
      ],
      examples: [
        {
          title: "Vec<Box<dyn Trait>> で異種オブジェクトを一括処理",
          description:
            "異なる通知手段（Email・Slack）を1つのベクタに格納して順に送信します。",
          code: `trait Notifier {
    fn send(&self, message: &str);
}

struct Email {
    address: String,
}

struct Slack {
    channel: String,
}

impl Notifier for Email {
    fn send(&self, message: &str) {
        println!("[Email -> {}] {}", self.address, message);
    }
}

impl Notifier for Slack {
    fn send(&self, message: &str) {
        println!("[Slack -> #{}] {}", self.channel, message);
    }
}

fn main() {
    let notifiers: Vec<Box<dyn Notifier>> = vec![
        Box::new(Email { address: "ops@example.com".into() }),
        Box::new(Slack { channel: "alerts".into() }),
    ];

    for n in &notifiers {
        n.send("デプロイが完了しました");
    }
}`,
          expectedOutput: `[Email -> ops@example.com] デプロイが完了しました
[Slack -> #alerts] デプロイが完了しました`,
          height: "340px",
        },
        {
          title: "参照トレイトオブジェクト &dyn Trait を関数引数で受け取る",
          description:
            "ヒープ確保（Box）なしで、参照だけで動的ディスパッチを行う軽量なパターンです。",
          code: `trait Formatter {
    fn format(&self, text: &str) -> String;
}

struct Upper;
struct Bracket;

impl Formatter for Upper {
    fn format(&self, text: &str) -> String {
        text.to_uppercase()
    }
}

impl Formatter for Bracket {
    fn format(&self, text: &str) -> String {
        format!("[{}]", text)
    }
}

fn apply_all(text: &str, formatters: &[&dyn Formatter]) -> String {
    let mut current = text.to_string();
    for f in formatters {
        current = f.format(&current);
    }
    current
}

fn main() {
    let upper = Upper;
    let bracket = Bracket;
    let pipeline: [&dyn Formatter; 2] = [&upper, &bracket];
    println!("{}", apply_all("rust", &pipeline));
}`,
          expectedOutput: `[RUST]`,
          height: "330px",
        },
      ],
    },
    "associated-types": {
      id: "associated-types",
      summaryTitle: "関連型（type Item）と演算子オーバーロード",
      summaryBody:
        "トレイトの中で `type Output;` のように型プレースホルダを宣言する仕組みを「関連型」と呼びます。`std::ops::Add` などの演算子トレイトや `Iterator` トレイトで広く使われており、実装側が結果型を1つに決定できます。",
      keyPoints: [
        "関連型は「1つの実装に対して型が1通りに決まる」場合に使用し、呼び出し側の型注釈を不要にする",
        "`std::ops::Add`・`Sub`・`Mul` などを実装することで、`+` などの演算子を独自型に定義できる",
        "`Add<Rhs = Self>` のようにデフォルト型パラメータを組み合わせると、異種型同士の演算も可能になる",
        "トレイト境界で関連型を制約したいときは `T: Container<Item = i32>` のように書く",
      ],
      examples: [
        {
          title: "std::ops::Add による2次元ベクトルの演算子オーバーロード",
          description:
            "関連型 type Output = Self を指定して、Vec2 同士を + 演算子で加算できるようにします。",
          code: `use std::ops::Add;

#[derive(Debug, Copy, Clone, PartialEq)]
struct Vec2 {
    x: i32,
    y: i32,
}

impl Add for Vec2 {
    type Output = Self;

    fn add(self, rhs: Self) -> Self::Output {
        Self {
            x: self.x + rhs.x,
            y: self.y + rhs.y,
        }
    }
}

fn main() {
    let a = Vec2 { x: 2, y: 5 };
    let b = Vec2 { x: 3, y: -1 };
    let sum = a + b;
    println!("a + b = {:?}", sum);
}`,
          expectedOutput: `a + b = Vec2 { x: 5, y: 4 }`,
          height: "290px",
        },
        {
          title: "関連型を持つ独自トレイトと境界指定",
          description:
            "コンテナの要素型を関連型 Item として定義し、Item に Display 境界を付けて出力します。",
          code: `use std::fmt::Display;

trait Stack {
    type Item;
    fn push(&mut self, item: Self::Item);
    fn pop(&mut self) -> Option<Self::Item>;
}

struct VecStack<T>(Vec<T>);

impl<T> Stack for VecStack<T> {
    type Item = T;
    fn push(&mut self, item: T) {
        self.0.push(item);
    }
    fn pop(&mut self) -> Option<T> {
        self.0.pop()
    }
}

fn pop_and_print<S>(stack: &mut S)
where
    S: Stack,
    S::Item: Display,
{
    while let Some(v) = stack.pop() {
        println!("pop: {}", v);
    }
}

fn main() {
    let mut s = VecStack(Vec::new());
    s.push("first");
    s.push("second");
    pop_and_print(&mut s);
}`,
          expectedOutput: `pop: second
pop: first`,
          height: "340px",
        },
      ],
    },
    "derive-macros": {
      id: "derive-macros",
      summaryTitle: "#[derive] マクロによるトレイトの自動導出",
      summaryBody:
        "`#[derive(...)]` 属性を構造体や `enum` に付けると、`Debug`・`Clone`・`Copy`・`PartialEq`・`Eq`・`PartialOrd`・`Ord`・`Hash`・`Default` などの定型的なトレイト実装をコンパイラが自動生成してくれます。",
      keyPoints: [
        "`Debug` はほぼすべてのデータ型に付けておくとデバッグやテストが格段に楽になる",
        "`Copy` を導出するには `Clone` も同時に指定する必要があり、全フィールドが `Copy`（例: `String` や `Vec` を含まない）でなければならない",
        "`HashMap` のキーにする型は `#[derive(Eq, PartialEq, Hash)]` の3点セットが定番",
        "`PartialOrd` / `Ord` を自動導出すると、構造体はフィールドの宣言順、`enum` はバリアントの宣言順で辞書式比較される",
      ],
      examples: [
        {
          title: "値型での #[derive] フルセット（比較・ソート・HashMapキー）",
          description:
            "Version 構造体に Ord や Hash などを自動導出し、ソートと HashSet 重複排除を行います。",
          code: `use std::collections::HashSet;

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash)]
struct Version {
    major: u32,
    minor: u32,
    patch: u32,
}

fn main() {
    let mut versions = vec![
        Version { major: 1, minor: 10, patch: 0 },
        Version { major: 1, minor: 2, patch: 5 },
        Version { major: 2, minor: 0, patch: 0 },
        Version { major: 1, minor: 2, patch: 5 },
    ];
    versions.sort();
    println!("ソート順: {:?}", versions);

    let unique: HashSet<Version> = versions.into_iter().collect();
    println!("ユニーク数: {}", unique.len());
}`,
          expectedOutput: `ソート順: [Version { major: 1, minor: 2, patch: 5 }, Version { major: 1, minor: 2, patch: 5 }, Version { major: 1, minor: 10, patch: 0 }, Version { major: 2, minor: 0, patch: 0 }]
ユニーク数: 3`,
          height: "310px",
        },
        {
          title: "enum での #[derive(Default, PartialOrd, Ord)]",
          description:
            "Rust 1.62以降では enum にも #[default] 属性と組み合わせて Default を自動導出できます。",
          code: `#[derive(Debug, Default, PartialEq, Eq, PartialOrd, Ord)]
enum Priority {
    Low,
    #[default]
    Normal,
    High,
}

fn main() {
    let p = Priority::default();
    println!("デフォルト: {:?}", p);
    println!("Low < Normal: {}", Priority::Low < Priority::Normal);
    println!("High > Normal: {}", Priority::High > Priority::Normal);
}`,
          expectedOutput: `デフォルト: Normal
Low < Normal: true
High > Normal: true`,
          height: "260px",
        },
      ],
    },
  },
};
