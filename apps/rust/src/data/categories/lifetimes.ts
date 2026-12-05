import type { CategoryContent } from "../types";

export const lifetimesCategory: CategoryContent = {
  id: "lifetimes",
  intro:
    "ライフタイムは「参照が有効である期間」を型システム上で表現する仕組みです。借用チェッカーがライフタイムを検証することで、解放済みメモリを指すダングリング参照（Use-After-Free）をコンパイル時に完全に防ぎます。",
  overviewExamples: [
    {
      title: "ライフタイム注釈 'a で参照間の関係を明示する",
      description:
        "2つの文字列スライスのうち長い方を返す関数です。戻り値の参照が両方の引数と少なくとも同じ期間有効であることを 'a で示します。",
      code: `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() >= y.len() {
        x
    } else {
        y
    }
}

fn main() {
    let s1 = String::from("Rust言語");
    {
        let s2 = String::from("安全なシステムプログラミング");
        let result = longest(s1.as_str(), s2.as_str());
        println!("長い方: {}", result);
    }
}`,
      expectedOutput: `長い方: 安全なシステムプログラミング`,
      height: "280px",
    },
  ],
  quiz: [
    {
      question: "Rustのライフタイム注釈（例: `'a`）の本来の役割として正しいものはどれですか？",
      options: [
        "変数のメモリ解放タイミングを実行時に延長すること",
        "複数の参照の有効期間どうしの関係性をコンパイラに伝え、ダングリング参照を防ぐこと",
        "ガベージコレクタの回収対象から変数を除外すること",
        "参照を自動で Clone して所有権を複製すること",
      ],
      answer: 1,
      explanation:
        "ライフタイム注釈は値の実際の寿命を変えるものではなく、参照間の制約をコンパイラ（借用チェッカー）に明示するための仕組みです。",
    },
    {
      question: "`fn longest<'a>(x: &'a str, y: &'a str) -> &'a str` における `'a` の具体的な期間はどう決まりますか？",
      options: [
        "x と y のうち、より長い方のライフタイム",
        "x と y の両方が同時に有効である期間（短い方のライフタイム）",
        "常にプログラム全体（'static）",
        "関数 longest が呼び出された瞬間の1行だけ",
      ],
      answer: 1,
      explanation:
        "戻り値は x と y のどちらを返すかコンパイル時に決まらないため、どちらが返っても安全な「両方の共通部分（短い方）」が `'a` として推論されます。",
    },
    {
      question: "ライフタイム省略規則（Lifetime Elision Rules）において、メソッドの引数に `&self` または `&mut self` が含まれる場合、戻り値のライフタイムはどう推論されますか？",
      options: [
        "常に 'static になる",
        "省略できず必ずコンパイルエラーになる",
        "&self（または &mut self）と同じライフタイムが戻り値に割り当てられる",
        "最後の引数のライフタイムが割り当てられる",
      ],
      answer: 2,
      explanation:
        "省略規則の第3ルールにより、`&self` や `&mut self` を持つメソッドでは、戻り値の省略されたライフタイムは自動的に `self` のライフタイムと同一視されます。",
    },
    {
      question: "構造体が参照フィールドを持つ場合（例: `struct Excerpt<'a> { part: &'a str }`）、コンパイラが保証することはどれですか？",
      options: [
        "Excerpt のインスタンスが、参照しているデータより長く生存しないこと",
        "part フィールドが自動的にヒープへコピーされること",
        "Excerpt が Drop されたときに参照先データも同時に解放されること",
        "part フィールドが 'static 文字列リテラルに限定されること",
      ],
      answer: 0,
      explanation:
        "構造体に `'a` を付けることで、「この構造体インスタンスは `part` が指す元のデータより先に破棄されなければならない」という安全条件がコンパイル時に検証されます。",
    },
    {
      question: "ジェネリック境界 `T: 'static` の正確な意味はどれですか？",
      options: [
        "T は必ず文字列リテラル `&'static str` でなければならない",
        "T は静的なグローバル変数でなければならない",
        "T は非 `'static` な借用参照を含まない（String や i32 などの所有型、または `'static` 参照である）",
        "T はプログラム終了まで絶対に drop できない",
      ],
      answer: 2,
      explanation:
        "`T: 'static` は「T の中に短命な参照が含まれていない」ことを意味します。そのため `String` や `Vec<i32>` のような所有型も `T: 'static` を満たします。",
    },
  ],
  lessons: {
    "lifetime-basics": {
      id: "lifetime-basics",
      summaryTitle: "ライフタイムとは何か・借用チェッカーの仕組み",
      summaryBody:
        "Rustのすべての参照には「ライフタイム（有効期間）」があり、通常はコンパイラが暗黙的に推論します。借用チェッカーは「参照が、その参照先のデータより長く生きないこと」をスコープ単位で検証し、さらに非字句ライフタイム（NLL）により参照の最終使用時点で借用を終了します。",
      keyPoints: [
        "ライフタイムは参照が有効な範囲を表し、ダングリング参照（解放済みデータへの参照）を防ぐ",
        "参照元の変数がスコープを抜けて drop された後にその参照を使うコードはコンパイルエラーになる",
        "NLL（Non-Lexical Lifetimes）により、不変参照の借用はスコープ末尾ではなく「最後に使われた行」で終了する",
        "多くの場合はコンパイラが自動推論するため、プログラマが明示的に `'a` を書く必要はない",
      ],
      examples: [
        {
          title: "スコープと参照の有効期間",
          description:
            "参照元の変数が十分に長く生きているため、内側のスコープで作った参照を安全に利用できる例です。",
          code: `fn main() {
    let message = String::from("Hello, lifetime!");
    let r;
    {
        // message は外側のスコープで生きているため参照を作成して外側へ渡せる
        r = &message;
        println!("内側スコープ: {}", r);
    }
    println!("外側スコープ: {}", r);
}`,
          expectedOutput: `内側スコープ: Hello, lifetime!
外側スコープ: Hello, lifetime!`,
          height: "240px",
        },
        {
          title: "NLL（非字句ライフタイム）による柔軟な借用",
          description:
            "不変参照 r1・r2 の最終使用が終わった直後であれば、同じスコープ内でも可変参照 r3 を安全に作成できます。",
          code: `fn main() {
    let mut text = String::from("Rust");

    let r1 = &text;
    let r2 = &text;
    println!("不変参照: {} / {}", r1, r2);
    // ここで r1, r2 のライフタイムは終了する（NLL）

    let r3 = &mut text;
    r3.push_str(" 2024");
    println!("可変参照後: {}", r3);
}`,
          expectedOutput: `不変参照: Rust / Rust
可変参照後: Rust 2024`,
          height: "260px",
        },
      ],
    },
    "lifetime-annotations": {
      id: "lifetime-annotations",
      summaryTitle: "関数シグネチャでのライフタイム注釈 'a",
      summaryBody:
        "複数の参照を引数に取り、参照を戻り値として返す関数では、「戻り値がどの引数の参照に紐づくのか」をコンパイラが単独で判断できないことがあります。そのときに `'a` のようなライフタイムパラメータを明示して関係性を宣言します。",
      keyPoints: [
        "ライフタイム名はアポストロフィで始める小文字が慣例（`'a`, `'b` や意味のある名前 `'input` 等）",
        "`fn f<'a>(x: &'a str, y: &'a str) -> &'a str` は、戻り値が `x` と `y` の短い方の期間だけ有効であることを表す",
        "戻り値と無関係な引数には同じ `'a` を付けないことで、不要な制約を避けられる",
        "関数内で作成したローカル変数への参照は返せない（代わりに `String` などの所有型を返す）",
      ],
      examples: [
        {
          title: "戻り値に関係する引数だけに 'a を付ける",
          description:
            "第1引数だけを返す関数では、第2引数に 'a を付けないことで第2引数の寿命に縛られなくなります。",
          code: `fn first_only<'a>(first: &'a str, _ignored: &str) -> &'a str {
    first
}

fn main() {
    let outer = String::from("外側のデータ");
    let chosen;
    {
        let inner = String::from("内側の短いデータ");
        chosen = first_only(&outer, &inner);
    }
    // inner はすでに drop されているが、chosen は outer 由来なので安全
    println!("結果: {}", chosen);
}`,
          expectedOutput: `結果: 外側のデータ`,
          height: "270px",
        },
        {
          title: "ジェネリクス・トレイト境界・ライフタイムの併用",
          description:
            "型パラメータとライフタイムパラメータを同時に宣言するときは、ライフタイムを先に書きます。",
          code: `use std::fmt::Display;

fn longest_with_announcement<'a, T>(x: &'a str, y: &'a str, ann: T) -> &'a str
where
    T: Display,
{
    println!("お知らせ: {}", ann);
    if x.len() >= y.len() { x } else { y }
}

fn main() {
    let res = longest_with_announcement("short", "longer text", "比較を開始します");
    println!("選択: {}", res);
}`,
          expectedOutput: `お知らせ: 比較を開始します
選択: longer text`,
          height: "260px",
        },
      ],
    },
    "lifetime-elision": {
      id: "lifetime-elision",
      summaryTitle: "ライフタイム省略規則（3つのルール）",
      summaryBody:
        "初期のRustではあらゆる参照関数に `'a` を書く必要がありましたが、頻出パターンはコンパイラが自動補完できるようになりました。これを「ライフタイム省略規則（Lifetime Elision Rules）」と呼び、3つのルールで決まります。",
      keyPoints: [
        "ルール1: 各参照引数には、それぞれ独立した別々のライフタイムパラメータが割り当てられる",
        "ルール2: 入力ライフタイムパラメータがちょうど1つなら、すべての出力ライフタイムにそれが割り当てられる",
        "ルール3: 引数に `&self` または `&mut self` がある場合、すべての出力ライフタイムに `self` のライフタイムが割り当てられる",
        "3つのルールを適用しても戻り値のライフタイムが決まらない場合のみ、明示的な `'a` の記述が必要になる",
      ],
      notes: [
        {
          title: "省略規則の適用ステップ例",
          body: "コンパイラは関数のシグネチャを機械的に変換して検証します。",
          bullets: [
            "fn first_word(s: &str) -> &str  ==>  ルール1&2により fn first_word<'a>(s: &'a str) -> &'a str",
            "fn get(&self, key: &str) -> Option<&str>  ==>  ルール3により戻り値は &self と同じライフタイム",
            "fn longest(x: &str, y: &str) -> &str  ==>  入力が2つで &self もないため推論不能（明示が必要）",
          ],
        },
      ],
      examples: [
        {
          title: "ルール1・2により省略できる関数",
          description:
            "入力参照が1つだけの関数は、戻り値が参照であってもライフタイム注釈を省略できます。",
          code: `// コンパイラは fn first_word<'a>(s: &'a str) -> &'a str と推論する
fn first_word(s: &str) -> &str {
    match s.find(' ') {
        Some(idx) => &s[..idx],
        None => s,
    }
}

fn main() {
    let sentence = String::from("Rust makes systems programming safe");
    println!("最初の単語: {}", first_word(&sentence));
}`,
          expectedOutput: `最初の単語: Rust`,
          height: "240px",
        },
        {
          title: "ルール3（&self メソッド）による省略",
          description:
            "&self を持つメソッドでは、他に参照引数があっても戻り値は自動的に self のライフタイムに紐づきます。",
          code: `struct Config {
    name: String,
}

impl Config {
    // 戻り値の &str は &self と同じライフタイムと推論される
    fn name_or_log(&self, prefix: &str) -> &str {
        println!("[{}] 設定名を参照します", prefix);
        &self.name
    }
}

fn main() {
    let cfg = Config { name: "production".to_string() };
    let name;
    {
        let tag = String::from("INFO");
        name = cfg.name_or_log(&tag);
    }
    println!("環境: {}", name);
}`,
          expectedOutput: `[INFO] 設定名を参照します
環境: production`,
          height: "280px",
        },
      ],
    },
    "struct-lifetimes": {
      id: "struct-lifetimes",
      summaryTitle: "参照を保持する構造体と impl ブロック",
      summaryBody:
        "構造体が所有型（`String` など）ではなく参照（`&str` や `&[T]` など）をフィールドに持つ場合、構造体定義にライフタイムパラメータ `<'a>` が必要になります。これにより、ゼロコピーで元データの一部を指す軽量なラッパーやパーサーを安全に設計できます。",
      keyPoints: [
        "`struct Excerpt<'a> { part: &'a str }` のように構造体名の後ろに `<'a>` を宣言する",
        "`impl<'a> Excerpt<'a>` のように `impl` ブロックでもライフタイムパラメータを宣言する",
        "参照を保持する構造体は、参照先データより長生きできないため、所有権が必要な場面では `String` などの所有型を選ぶ判断も重要",
        "複数の独立した参照を持つときは `<'a, 'b>` のように別々のライフタイムを分けることもできる",
      ],
      examples: [
        {
          title: "ゼロコピーで文字列の一部を保持する構造体",
          description:
            "元のテキストをコピーせず、先頭行だけを参照として保持する LineView<'a> を実装します。",
          code: `struct LineView<'a> {
    header: &'a str,
    line_no: usize,
}

impl<'a> LineView<'a> {
    fn from_first_line(text: &'a str) -> Self {
        let header = text.lines().next().unwrap_or("");
        Self { header, line_no: 1 }
    }

    fn summary(&self) -> String {
        format!("L{}: {}", self.line_no, self.header)
    }
}

fn main() {
    let document = String::from("タイトル: ライフタイム入門\\n本文が続きます...");
    let view = LineView::from_first_line(&document);
    println!("{}", view.summary());
}`,
          expectedOutput: `L1: タイトル: ライフタイム入門`,
          height: "300px",
        },
        {
          title: "複数のライフタイムパラメータを持つ構造体",
          description:
            "設定名と一時的なコンテキスト文字列など、寿命の異なる2つの参照を別々のライフタイム 'a, 'b で保持します。",
          code: `struct Context<'a, 'b> {
    app_name: &'a str,
    request_id: &'b str,
}

impl<'a, 'b> Context<'a, 'b> {
    fn app_name(&self) -> &'a str {
        self.app_name
    }
}

fn main() {
    let app = String::from("rust-learn");
    let saved_app_name;
    {
        let req = String::from("req-001");
        let ctx = Context {
            app_name: &app,
            request_id: &req,
        };
        println!("処理中: {} ({})", ctx.app_name, ctx.request_id);
        // 'a を明示的に返すため req が drop した後も app への参照を保持できる
        saved_app_name = ctx.app_name();
    }
    println!("完了: {}", saved_app_name);
}`,
          expectedOutput: `処理中: rust-learn (req-001)
完了: rust-learn`,
          height: "320px",
        },
      ],
    },
    "static-lifetime": {
      id: "static-lifetime",
      summaryTitle: "'static ライフタイムの正しい理解",
      summaryBody:
        "`'static` は「プログラムの実行終了まで有効であり得る」ことを表す特別なライフタイムです。参照型 `&'static T` と、トレイト境界 `T: 'static` では意味合いが異なるため、混同しないことが実務で非常に重要です。",
      keyPoints: [
        "文字列リテラル（`\"hello\"`）はバイナリに埋め込まれるため、自動的に `&'static str` 型になる",
        "トレイト境界 `T: 'static` は「非 `'static` な参照を含まない」という意味で、`String` や `i32` などの所有型もすべて満たす",
        "`std::thread::spawn` が `F: 'static` を要求するのは、別スレッドが呼び出し元スコープより長く生きても安全にするため",
        "コンパイラエラーの提案で安易に `'static` を付ける前に、本当に所有型（`String`）にすべきか設計を見直すのが鉄則",
      ],
      examples: [
        {
          title: "&'static str と T: 'static 境界の違い",
          description:
            "T: 'static を要求する関数には、&'static str だけでなく動的に作成した String（所有型）も渡せることを確認します。",
          code: `use std::fmt::Display;

fn print_static<T: Display + 'static>(value: T) {
    println!("'static境界を満たす値: {}", value);
}

fn main() {
    let literal: &'static str = "バイナリに埋め込まれた文字列";
    let owned = String::from("ヒープ上の所有文字列");

    print_static(literal);
    print_static(owned);
    print_static(2025);
}`,
          expectedOutput: `'static境界を満たす値: バイナリに埋め込まれた文字列
'static境界を満たす値: ヒープ上の所有文字列
'static境界を満たす値: 2025`,
          height: "260px",
        },
        {
          title: "スレッドへのデータ受け渡しと 'static（move クロージャ）",
          description:
            "std::thread::spawn はクロージャに 'static を要求するため、所有権を move して渡すことで安全に実行できます。",
          code: `use std::thread;

fn main() {
    let label = String::from("worker-1");
    let handle = thread::spawn(move || {
        format!("[{}] タスク完了", label)
    });

    let result = handle.join().expect("スレッド実行に失敗");
    println!("{}", result);
}`,
          expectedOutput: `[worker-1] タスク完了`,
          height: "240px",
        },
      ],
    },
  },
};
