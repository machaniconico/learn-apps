import type { CategoryContent } from "../types";

export const structsEnumsCategory: CategoryContent = {
  id: "structs-enums",
  intro:
    "構造体（struct）は関連するデータをひとまとめにする型、列挙型（enum）は「いくつかの状態のうちの1つ」をデータ付きで表現する代数的データ型です。Rustではこの2つとパターンマッチを組み合わせることで、不正な状態を型レベルで表現できない堅牢なドメインモデリングができます。",
  overviewExamples: [
    {
      title: "構造体・メソッド・Enumを組み合わせたモデリング",
      description:
        "注文（Order）とステータス（OrderStatus）を型安全に表現し、状態に応じた処理を行います。",
      code: `#[derive(Debug)]
enum OrderStatus {
    Pending,
    Shipped { tracking_id: String },
    Cancelled(String),
}

struct Order {
    id: u32,
    amount: u32,
    status: OrderStatus,
}

impl Order {
    fn describe(&self) -> String {
        match &self.status {
            OrderStatus::Pending => format!("#{} ({}円): 準備中", self.id, self.amount),
            OrderStatus::Shipped { tracking_id } => {
                format!("#{} ({}円): 発送済み [{}]", self.id, self.amount, tracking_id)
            }
            OrderStatus::Cancelled(reason) => {
                format!("#{} ({}円): キャンセル ({})", self.id, self.amount, reason)
            }
        }
    }
}

fn main() {
    let orders = [
        Order { id: 1, amount: 3200, status: OrderStatus::Pending },
        Order {
            id: 2,
            amount: 5800,
            status: OrderStatus::Shipped { tracking_id: String::from("JP-1024") },
        },
        Order {
            id: 3,
            amount: 1500,
            status: OrderStatus::Cancelled(String::from("在庫切れ")),
        },
    ];

    for order in &orders {
        println!("{}", order.describe());
    }
}`,
      expectedOutput: `#1 (3200円): 準備中
#2 (5800円): 発送済み [JP-1024]
#3 (1500円): キャンセル (在庫切れ)`,
      height: "420px",
    },
  ],
  quiz: [
    {
      question: "構造体のインスタンスの一部フィールドだけを変更した新しいインスタンスを作る「構造体更新構文」の正しい書き方はどれですか？",
      options: [
        "User { email: new_email, ...user1 }",
        "User { email: new_email, ..user1 }",
        "User { email: new_email, *user1 }",
        "User { email: new_email, extends: user1 }",
      ],
      answer: 1,
      explanation:
        "Rustの構造体更新構文はドット2つの `..user1` を使います。なお、残りのフィールドに String のような非Copy型が含まれる場合は、そのフィールドがムーブされる点に注意が必要です。",
    },
    {
      question: "impl ブロック内で定義するメソッドの引数 `&self`, `&mut self`, `self` の違いとして正しいものはどれですか？",
      options: [
        "&self は所有権を奪い、self は不変借用する",
        "&self は不変借用、&mut self は可変借用、self は所有権を消費する",
        "すべて同じ動作で、書き方の違いだけである",
        "&mut self は関連関数（コンストラクタ）でのみ使える",
      ],
      answer: 1,
      explanation:
        "読み取り専用なら `&self`、状態変更なら `&mut self`、ビルダーの最終変換やリソース消費など元の値を使えなくしたい場合は `self` を選びます。self を取らない関数は `Type::new()` のような関連関数になります。",
    },
    {
      question: "Rust に null が存在せず Option<T> を使う最大の利点は何ですか？",
      options: [
        "メモリの使用量が常に0バイトになる",
        "値が無い可能性（None）を型システムで明示し、処理漏れをコンパイル時に検出できる",
        "すべての変数が自動的にデフォルト値で初期化される",
        "実行時に自動で例外をキャッチして無視してくれる",
      ],
      answer: 1,
      explanation:
        "Option<T> は `Some(T)` と `None` の2つのバリアントを持つ enum であり、`T` とは異なる型です。値を取り出す前に必ず None のケースを扱う必要があるため、null参照エラーをコンパイル時に防げます。",
    },
    {
      question: "match 式における `@` 束縛（例：`n @ 1..=10`）の役割は何ですか？",
      options: [
        "参照を外して値をコピーする",
        "条件パターンに一致するか検証しつつ、一致した値そのものを変数に束縛する",
        "変数を不変から可変に変更する",
        "残りのフィールドをすべて無視する",
      ],
      answer: 1,
      explanation:
        "`n @ 1..=10` のように書くと、値が 1〜10 の範囲にあることをチェックしながら、その具体的な値を変数 `n` としてアーム内で利用できます。",
    },
    {
      question: "構造体の分配束縛（デストラクチャリング）で、使わない残りのフィールドをまとめて無視する記法はどれですか？",
      options: ["_", "..", "*", "ignore"],
      answer: 1,
      explanation:
        "`let Point { x, .. } = p;` のように `..` を使うと、必要なフィールドだけを取り出して他のフィールドを簡潔に無視できます。",
    },
  ],
  lessons: {
    "structs-basics": {
      id: "structs-basics",
      summaryTitle: "構造体の基本：名前付きフィールド・タプル構造体・更新構文",
      summaryBody:
        "構造体（struct）は複数のフィールドを1つの型にまとめる仕組みです。Rustではフィールド単位ではなくインスタンス単位で `mut` を指定します。また、変数名とフィールド名が同じ場合の初期化省略や、既存インスタンスから一部だけ変えた新しいインスタンスを作る更新構文（`..base`）も用意されています。",
      keyPoints: [
        "通常の名前付き構造体のほか、タプル構造体（`struct Color(u8, u8, u8);`）やユニット様構造体がある",
        "変数名とフィールド名が一致する場合は `{ name, age }` のように省略記法が使える",
        "構造体更新構文 `..other` で指定していないフィールドを既存インスタンスから引き継げる",
        "`#[derive(Debug)]` を付けると `{:?}` や `{:#?}` で中身を簡単に表示できる",
      ],
      examples: [
        {
          title: "構造体の定義・初期化省略・更新構文",
          description:
            "フィールド初期化省略と `..user1` による更新構文を使ってユーザーデータを作成します。",
          code: `#[derive(Debug)]
struct User {
    username: String,
    active: bool,
    sign_in_count: u64,
}

fn build_user(username: String) -> User {
    User {
        username, // username: username の省略記法
        active: true,
        sign_in_count: 1,
    }
}

fn main() {
    let user1 = build_user(String::from("alice"));
    let user2 = User {
        username: String::from("bob"),
        ..user1 // active と sign_in_count（どちらも Copy 型）を引き継ぐ
    };

    println!("user1: {} (active={})", user1.username, user1.active);
    println!("user2: {} (count={})", user2.username, user2.sign_in_count);
}`,
          expectedOutput: `user1: alice (active=true)
user2: bob (count=1)`,
          height: "330px",
        },
        {
          title: "タプル構造体で型安全なラッパー（Newtypeパターン）を作る",
          description:
            "同じ `f64` でもメートルと秒を別々の型として区別できるため、引数の取り違えをコンパイル時に防げます。",
          code: `struct Meters(f64);
struct Seconds(f64);

fn speed_mps(distance: Meters, time: Seconds) -> f64 {
    distance.0 / time.0
}

fn main() {
    let dist = Meters(100.0);
    let time = Seconds(12.5);
    println!("速度: {:.1} m/s", speed_mps(dist, time));
}`,
          expectedOutput: `速度: 8.0 m/s`,
          height: "240px",
        },
      ],
    },
    "methods-impl": {
      id: "methods-impl",
      summaryTitle: "メソッドと impl：データと振る舞いを結びつける",
      summaryBody:
        "`impl` ブロックを使うと、構造体や列挙型に紐づくメソッドと関連関数を定義できます。第1引数に `&self` / `&mut self` / `self` を取るのがメソッド、取らないのが関連関数（`Rectangle::new(...)` のようなコンストラクタ）です。",
      keyPoints: [
        "`&self` は不変参照（読み取り専用メソッド）、`&mut self` は可変参照（状態変更メソッド）",
        "`self` は所有権を消費するメソッド（型変換やビルダーの最終ステップなどに使用）",
        "`self` を取らない関数は「関連関数」と呼ばれ、`型名::関数名()` で呼び出す",
        "同じ型に対して複数の `impl` ブロックを分けて書くこともできる",
      ],
      examples: [
        {
          title: "関連関数 new() と &self / &mut self メソッド",
          description:
            "長方形（Rectangle）の面積計算・拡大・包含判定を impl ブロックに実装します。",
          code: `struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    // 関連関数（コンストラクタ）
    fn new(width: u32, height: u32) -> Self {
        Self { width, height }
    }

    fn square(size: u32) -> Self {
        Self { width: size, height: size }
    }

    // 不変メソッド
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }

    // 可変メソッド
    fn scale(&mut self, factor: u32) {
        self.width *= factor;
        self.height *= factor;
    }
}

fn main() {
    let mut rect = Rectangle::new(10, 20);
    let sq = Rectangle::square(15);

    println!("面積: {}", rect.area());
    println!("正方形が入るか: {}", rect.can_hold(&sq));

    rect.scale(2);
    println!("拡大後の面積: {}", rect.area());
    println!("拡大後に正方形が入るか: {}", rect.can_hold(&sq));
}`,
          expectedOutput: `面積: 200
正方形が入るか: false
拡大後の面積: 800
拡大後に正方形が入るか: true`,
          height: "420px",
        },
        {
          title: "self を消費するビルダー風メソッドチェーン",
          description:
            "`mut self -> Self` の形で所有権を受け渡すことで、流れるようなメソッドチェーンを構成できます。",
          code: `struct QueryBuilder {
    table: String,
    limit: Option<usize>,
}

impl QueryBuilder {
    fn from_table(table: &str) -> Self {
        Self {
            table: table.to_string(),
            limit: None,
        }
    }

    fn limit(mut self, n: usize) -> Self {
        self.limit = Some(n);
        self
    }

    fn build(self) -> String {
        match self.limit {
            Some(n) => format!("SELECT * FROM {} LIMIT {}", self.table, n),
            None => format!("SELECT * FROM {}", self.table),
        }
    }
}

fn main() {
    let sql = QueryBuilder::from_table("users").limit(10).build();
    println!("{}", sql);
}`,
          expectedOutput: `SELECT * FROM users LIMIT 10`,
          height: "360px",
        },
      ],
    },
    "enums-basics": {
      id: "enums-basics",
      summaryTitle: "列挙型（Enum）：データを持てる強力な代数的データ型",
      summaryBody:
        "Rustの `enum` は他言語の単なる定数一覧にとどまらず、各バリアントごとに異なる型・異なる個数のデータを直接格納できます。さらに `enum` にも `impl` ブロックでメソッドを定義できるため、状態機械やイベント表現に最適です。",
      keyPoints: [
        "各バリアントはデータなし・タプル形式・名前付き構造体形式のいずれも自由に混在できる",
        "`match` と組み合わせると、全バリアントの網羅性チェックがコンパイラによって強制される",
        "`enum` にも `impl` でメソッドを定義できる",
        "不正なフィールドの組み合わせを型設計の段階で排除できる",
      ],
      examples: [
        {
          title: "異なるデータを持つバリアントとメソッド定義",
          description:
            "UIイベントを表す enum を定義し、バリアントごとの処理とメソッドを実装します。",
          code: `enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(u8, u8, u8),
}

impl Message {
    fn describe(&self) -> String {
        match self {
            Message::Quit => String::from("終了します"),
            Message::Move { x, y } => format!("座標 ({}, {}) へ移動", x, y),
            Message::Write(text) => format!("テキスト出力: {}", text),
            Message::ChangeColor(r, g, b) => format!("色変更: rgb({}, {}, {})", r, g, b),
        }
    }
}

fn main() {
    let events = [
        Message::Move { x: 10, y: -5 },
        Message::Write(String::from("Hello Enum")),
        Message::ChangeColor(255, 128, 0),
        Message::Quit,
    ];

    for ev in &events {
        println!("{}", ev.describe());
    }
}`,
          expectedOutput: `座標 (10, -5) へ移動
テキスト出力: Hello Enum
色変更: rgb(255, 128, 0)
終了します`,
          height: "390px",
        },
        {
          title: "enum を使ったシンプルな状態遷移",
          description:
            "信号機の状態を enum で表現し、次の状態へ確実に遷移させます。",
          code: `enum TrafficLight {
    Red,
    Yellow,
    Green,
}

impl TrafficLight {
    fn next(&self) -> Self {
        match self {
            TrafficLight::Red => TrafficLight::Green,
            TrafficLight::Green => TrafficLight::Yellow,
            TrafficLight::Yellow => TrafficLight::Red,
        }
    }

    fn label(&self) -> &'static str {
        match self {
            TrafficLight::Red => "赤（止まれ）",
            TrafficLight::Yellow => "黄（注意）",
            TrafficLight::Green => "青（進め）",
        }
    }
}

fn main() {
    let mut light = TrafficLight::Red;
    for _ in 0..4 {
        println!("{}", light.label());
        light = light.next();
    }
}`,
          expectedOutput: `赤（止まれ）
青（進め）
黄（注意）
赤（止まれ）`,
          height: "360px",
        },
      ],
    },
    "option-enum": {
      id: "option-enum",
      summaryTitle: "Option型：nullのない世界で「値の有無」を安全に扱う",
      summaryBody:
        "Rustには `null` がありません。代わりに標準ライブラリの `Option<T>`（`Some(T)` と `None`）で「値が存在しない可能性」を型として表現します。値を使う前に必ず `None` のケースに対処する必要があるため、実行時の NullPointerException を根絶できます。",
      keyPoints: [
        "`Option<T>` はプレリュードに含まれており、`Some(v)` と `None` をそのまま書ける",
        "`match` や `if let` で安全に中身を取り出せる",
        "`unwrap_or(default)`・`unwrap_or_else(|| ...)`・`map(...)`・`and_then(...)` などの便利メソッドが豊富",
        "`unwrap()` は `None` のときにパニックするため、本番コードでは極力避ける",
      ],
      examples: [
        {
          title: "安全な検索関数と match / if let での処理",
          description:
            "配列から条件に合う要素を探し、見つかった場合と見つからない場合を安全に分岐します。",
          code: `fn find_even(nums: &[i32]) -> Option<i32> {
    for &n in nums {
        if n % 2 == 0 {
            return Some(n);
        }
    }
    None
}

fn main() {
    let a = [1, 3, 4, 7];
    let b = [1, 3, 5];

    match find_even(&a) {
        Some(v) => println!("aの最初の偶数: {}", v),
        None => println!("aに偶数はありません"),
    }

    if let Some(v) = find_even(&b) {
        println!("bの最初の偶数: {}", v);
    } else {
        println!("bに偶数はありません");
    }
}`,
          expectedOutput: `aの最初の偶数: 4
bに偶数はありません`,
          height: "330px",
        },
        {
          title: "Option のコンビネータ（map / filter / unwrap_or）",
          description:
            "match を何重にも書かずに、メソッドチェーンでスマートに値を変換・フォールバックできます。",
          code: `fn parse_port(input: Option<&str>) -> u16 {
    input
        .and_then(|s| s.parse::<u16>().ok())
        .filter(|&p| p > 0)
        .unwrap_or(8080)
}

fn main() {
    println!("指定あり: {}", parse_port(Some("3000")));
    println!("不正文字列: {}", parse_port(Some("abc")));
    println!("未指定: {}", parse_port(None));

    let name: Option<&str> = Some("rust");
    let upper = name.map(|s| s.to_uppercase());
    println!("map結果: {:?}", upper);
}`,
          expectedOutput: `指定あり: 3000
不正文字列: 8080
未指定: 8080
map結果: Some("RUST")`,
          height: "280px",
        },
      ],
    },
    "pattern-matching": {
      id: "pattern-matching",
      summaryTitle: "高度なパターンマッチ：ガード・範囲・複数パターン・@束縛",
      summaryBody:
        "Rustの `match` は単純な値比較だけでなく、複数パターンの OR（`|`）、範囲パターン（`..=`）、追加条件を付けるマッチガード（`if 条件`）、さらにパターン一致と同時に値を変数へ束縛する `@` 束縛までサポートしています。",
      keyPoints: [
        "`1 | 2 | 3` で複数パターンを1つのアームにまとめられる",
        "`1..=5` や `'a'..='z'` のような包含範囲パターンが使える",
        "マッチガード `Some(x) if x > 10 => ...` で複雑な条件分岐を簡潔に書ける",
        "`id @ 100..=199 => ...` で範囲チェックと変数束縛を同時に行える",
      ],
      examples: [
        {
          title: "範囲パターン・ORパターン・マッチガード",
          description:
            "HTTPステータスコードと点数の分類を、読みやすい match 式で表現します。",
          code: `fn classify_status(code: u16) -> &'static str {
    match code {
        200 | 201 | 204 => "成功",
        300..=399 => "リダイレクト",
        400..=499 => "クライアントエラー",
        500..=599 => "サーバーエラー",
        _ => "その他",
    }
}

fn check_temp(reading: Option<i32>) -> &'static str {
    match reading {
        Some(t) if t >= 30 => "猛暑",
        Some(t) if t >= 20 => "快適",
        Some(_) => "肌寒い",
        None => "センサー未接続",
    }
}

fn main() {
    println!("201 -> {}", classify_status(201));
    println!("404 -> {}", classify_status(404));
    println!("32℃ -> {}", check_temp(Some(32)));
    println!("None -> {}", check_temp(None));
}`,
          expectedOutput: `201 -> 成功
404 -> クライアントエラー
32℃ -> 猛暑
None -> センサー未接続`,
          height: "360px",
        },
        {
          title: "@束縛で範囲チェックと値の取得を同時に行う",
          description:
            "構造体のフィールドが特定範囲に収まるか検証しつつ、その値をそのまま出力に使います。",
          code: `struct Ticket {
    id: u32,
}

fn inspect(ticket: Ticket) {
    match ticket {
        Ticket { id: num @ 1..=99 } => {
            println!("VIPチケット #{}", num);
        }
        Ticket { id: num @ 100..=999 } => {
            println!("一般チケット #{}", num);
        }
        Ticket { id } => {
            println!("その他チケット #{}", id);
        }
    }
}

fn main() {
    inspect(Ticket { id: 7 });
    inspect(Ticket { id: 256 });
    inspect(Ticket { id: 1200 });
}`,
          expectedOutput: `VIPチケット #7
一般チケット #256
その他チケット #1200`,
          height: "330px",
        },
      ],
    },
    destructuring: {
      id: "destructuring",
      summaryTitle: "分配束縛：構造体・タプル・Enumを鮮やかに分解する",
      summaryBody:
        "分配束縛（Destructuring）を使うと、構造体・タプル・列挙型・ネストしたデータから必要な要素だけを一気に取り出して変数に束縛できます。`let` 文だけでなく `match`・関数の引数・`for` ループでも同じ構文が使えます。",
      keyPoints: [
        "`let Point { x, y } = p;` のように構造体のフィールドを直接変数化できる（別名 `x: px` も可能）",
        "不要なフィールドは `_` や `..` で無視できる",
        "タプル・配列・ネストした enum も1回のパターンで深く分解できる",
        "関数の引数や `for (i, val) in list.iter().enumerate()` でも分配束縛が活躍する",
      ],
      examples: [
        {
          title: "構造体とネストした Enum の分配束縛",
          description:
            "構造体の別名束縛・`..` による省略・ネストしたデータの分解をまとめて確認します。",
          code: `#[allow(dead_code)]
struct Point3D {
    x: i32,
    y: i32,
    z: i32,
}

enum Shape {
    Circle { center: (i32, i32), radius: u32 },
    Rect { top_left: (i32, i32), width: u32, height: u32 },
}

fn main() {
    let p = Point3D { x: 10, y: 20, z: 30 };
    let Point3D { x: px, z: pz, .. } = p;
    println!("x={}, z={}", px, pz);

    let shapes = [
        Shape::Circle { center: (0, 5), radius: 10 },
        Shape::Rect { top_left: (2, 3), width: 4, height: 6 },
    ];

    for shape in &shapes {
        match shape {
            Shape::Circle { center: (cx, cy), radius } => {
                println!("円: 中心({}, {}), 半径={}", cx, cy, radius);
            }
            Shape::Rect { top_left: (x, y), width, height } => {
                println!("長方形: 左上({}, {}), {}x{}", x, y, width, height);
            }
        }
    }
}`,
          expectedOutput: `x=10, z=30
円: 中心(0, 5), 半径=10
長方形: 左上(2, 3), 4x6`,
          height: "390px",
        },
        {
          title: "関数引数と for ループでの分配束縛",
          description:
            "タプル配列の走査や関数引数で直接分解すると、コードが非常に読みやすくなります。",
          code: `fn print_pair(&(x, y): &(i32, i32)) {
    println!("座標: ({}, {}), 距離の二乗: {}", x, y, x * x + y * y);
}

fn main() {
    let points = [(3, 4), (5, 12)];
    for pt in &points {
        print_pair(pt);
    }

    let items = [("りんご", 150), ("みかん", 80)];
    for (idx, &(name, price)) in items.iter().enumerate() {
        println!("{}: {} ({}円)", idx + 1, name, price);
    }
}`,
          expectedOutput: `座標: (3, 4), 距離の二乗: 25
座標: (5, 12), 距離の二乗: 169
1: りんご (150円)
2: みかん (80円)`,
          height: "280px",
        },
      ],
    },
  },
};
