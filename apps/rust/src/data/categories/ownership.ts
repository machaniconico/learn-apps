import type { CategoryContent } from "../types";

export const ownershipCategory: CategoryContent = {
  id: "ownership",
  intro:
    "所有権（Ownership）と借用（Borrowing）は、Rustがガベージコレクション（GC）なしでメモリ安全とデータ競合防止を実現するための最重要コンセプトです。値の「持ち主」を常に1つに限定し、スコープ終了時に自動で解放する仕組みと、参照で安全に貸し借りするルールを体得しましょう。",
  overviewExamples: [
    {
      title: "所有権の移動・借用・自動解放の全体像",
      description:
        "値の作成・不変借用・可変借用・所有権の移動（ムーブ）を1つのプログラムで確認します。",
      code: `fn print_len(s: &String) {
    // 借用（&String）なので所有権は奪わない
    println!("長さ: {} バイト（内容: {}）", s.len(), s);
}

fn append_mark(s: &mut String) {
    // 可変借用（&mut String）で元の値を直接変更
    s.push_str("!");
}

fn consume(s: String) {
    // 所有権を受け取り、関数終了時にメモリを解放する
    println!("消費しました: {}", s);
}

fn main() {
    let mut message = String::from("Rust");
    print_len(&message);      // 読むだけなら不変借用
    append_mark(&mut message); // 書き換えるなら可変借用
    print_len(&message);      // まだ message を使える
    consume(message);         // 所有権をムーブ（以降 message は使用不可）
}`,
      expectedOutput: `長さ: 4 バイト（内容: Rust）
長さ: 5 バイト（内容: Rust!）
消費しました: Rust!`,
      height: "360px",
    },
    {
      title: "スライスで所有権をコピーせず部分参照する",
      description:
        "文字列や配列の一部をコピーなしで安全に切り出すスライス（&str / &[T]）の基本例です。",
      code: `fn first_word(s: &str) -> &str {
    match s.find(' ') {
        Some(idx) => &s[..idx],
        None => s,
    }
}

fn main() {
    let text = String::from("ownership makes Rust safe");
    let word = first_word(&text);
    println!("最初の単語: {}", word);

    let nums = [10, 20, 30, 40, 50];
    let middle = &nums[1..4];
    println!("中央スライス: {:?}", middle);
}`,
      expectedOutput: `最初の単語: ownership
中央スライス: [20, 30, 40]`,
      height: "280px",
    },
  ],
  quiz: [
    {
      question: "Rustの所有権の3ルールに含まれないものはどれですか？",
      options: [
        "すべての値には所有者（オーナー）と呼ばれる変数が存在する",
        "ある時点での所有者は必ず1つだけである",
        "所有者がスコープから外れると、値は自動的に破棄（Drop）される",
        "すべての値は参照カウントが0になるまでヒープに残り続ける",
      ],
      answer: 3,
      explanation:
        "通常の所有権モデルでは参照カウントは使わず、コンパイル時の静的解析によって所有者がスコープを抜けた瞬間に解放（Drop）されます。参照カウントを使うのは明示的に Rc<T> や Arc<T> を使った場合のみです。",
    },
    {
      question: "次のうち、代入時にムーブではなくコピー（Copyトレイト）が行われる型はどれですか？",
      options: ["String", "Vec<i32>", "(i32, bool)", "Box<i32>"],
      answer: 2,
      explanation:
        "i32 や bool などのスカラー型、および Copy 型だけで構成されたタプル (i32, bool) はスタック上で完結するため Copy トレイトを実装しています。String・Vec・Box はヒープ領域を所有するためムーブされます。",
    },
    {
      question: "借用ルール（Borrowing Rules）について正しい説明はどれですか？",
      options: [
        "不変参照（&T）は同時に1つまでしか作れない",
        "可変参照（&mut T）は同時に複数作れるが、不変参照とは共存できない",
        "任意の数の不変参照（&T）か、ただ1つの可変参照（&mut T）のどちらか一方のみ同時に存在できる",
        "不変参照と可変参照は同じスコープ内で常に自由に混在できる",
      ],
      answer: 2,
      explanation:
        "Rustの借用チェッカーは「複数の読み取り専用参照（&T）」または「単独の読み書き可能参照（&mut T）」の排他制御をコンパイル時に強制し、データ競合を防ぎます。",
    },
    {
      question: "関数の引数として文字列を受け取る場合、String ではなく &str を使う主な利点は何ですか？",
      options: [
        "文字列の内容を自由に書き換えられるようになる",
        "String の参照（&String）と文字列リテラル（&str）の両方をコピーなしで受け取れる",
        "関数内で必ずヒープ領域に新しいメモリが確保される",
        "UTF-8 以外のバイト列も無条件に受け取れるようになる",
      ],
      answer: 1,
      explanation:
        "Deref型強制により &String は自動的に &str へ変換されるため、引数を &str にしておくと String・文字列リテラル・部分スライスのすべてをゼロコストで受け取れます。",
    },
    {
      question: "関数内で作成したローカル変数 String への参照（&String）を戻り値として返そうとするとどうなりますか？",
      options: [
        "実行時にnullポインタ例外が発生する",
        "ガベージコレクタが変数の寿命を自動で延長する",
        "ダングリング参照になるためコンパイルエラーになる",
        "警告は出るがコンパイルは通る",
      ],
      answer: 2,
      explanation:
        "関数終了時にローカル変数は破棄されるため、その参照を返すと解放済みメモリを指すダングリング参照になります。Rustコンパイラはこれをコンパイル時に確実に拒否します。値を返したい場合は所有権ごと String を返します。",
    },
  ],
  lessons: {
    "ownership-rules": {
      id: "ownership-rules",
      summaryTitle: "所有権の3ルール：GCなしでメモリ安全を守る核心",
      summaryBody:
        "C/C++の手動メモリ管理は解放忘れや二重解放のバグを招きやすく、Java/GoなどのGC（ガベージコレクション）は実行時の停止コストがかかります。Rustは第3の道として「所有権（Ownership）」を導入し、コンパイル時にメモリの寿命を完全に決定します。覚えるべきルールはたった3つです。",
      keyPoints: [
        "ルール1：Rustのすべての値には「所有者（オーナー）」となる変数が1つ存在する",
        "ルール2：同時に存在できる所有者は1つだけ（所有権を共有しない）",
        "ルール3：所有者がスコープ `{ ... }` を抜けると、その値は自動的に解放（Drop）される",
        "解放処理（drop）はコンパイラがスコープ末尾に自動挿入するため、実行時オーバーヘッドがゼロ",
      ],
      notes: [
        {
          title: "所有権の3ルールを図でイメージする",
          body: "ヒープ上に確保されたデータ（例：Stringの文字列本体）には、必ず1つだけ「持ち主の変数」が紐づきます。その変数がブロックを抜けたら、即座に片付けられます。",
          bullets: [
            "スタック（Stack）：サイズ固定の値を高速に出し入れする領域（i32, bool など）",
            "ヒープ（Heap）：実行時にサイズが変わるデータを置く領域（String, Vec など）",
            "所有権システムが管理する主役は、ヒープ上のリソース（メモリ・ファイル・ソケット等）の解放タイミング",
          ],
        },
      ],
      examples: [
        {
          title: "スコープと自動解放（Drop）のタイミング",
          description:
            "独自の構造体に Drop トレイトを実装すると、所有者がスコープを抜けた瞬間に解放処理が走る様子を観察できます。",
          code: `struct Resource {
    name: String,
}

impl Drop for Resource {
    fn drop(&mut self) {
        println!("[解放] {} が破棄されました", self.name);
    }
}

fn main() {
    let outer = Resource { name: String::from("外側リソース") };
    println!("外側スコープ開始: {}", outer.name);

    {
        let inner = Resource { name: String::from("内側リソース") };
        println!("内側スコープ内: {}", inner.name);
        // ここで inner がスコープを抜けて自動解放される
    }

    println!("内側スコープ終了後（{} はまだ有効）", outer.name);
    // main の終わりで outer が自動解放される
}`,
          expectedOutput: `外側スコープ開始: 外側リソース
内側スコープ内: 内側リソース
[解放] 内側リソース が破棄されました
内側スコープ終了後（外側リソース はまだ有効）
[解放] 外側リソース が破棄されました`,
          height: "360px",
        },
        {
          title: "スタックとヒープ、所有権のライフサイクル",
          description:
            "String はスタック上に「ポインタ・長さ・容量」を持ち、実データをヒープに確保します。スコープ末尾でヒープが自動解放されます。",
          code: `fn main() {
    // 文字列リテラルはバイナリに埋め込まれ、変更不可
    let literal = "hello";
    println!("リテラル: {}", literal);

    // String はヒープに領域を確保し、実行時に伸長可能
    {
        let mut owned = String::from("hello");
        owned.push_str(", ownership!");
        println!("String: {} (len={}, cap>={})", owned, owned.len(), owned.capacity() >= owned.len());
    } // ここで owned のヒープメモリが確実に解放される

    println!("スコープ外では安全に次の処理へ進める");
}`,
          expectedOutput: `リテラル: hello
String: hello, ownership! (len=17, cap>=true)
スコープ外では安全に次の処理へ進める`,
          height: "280px",
        },
      ],
    },
    "move-clone-copy": {
      id: "move-clone-copy",
      summaryTitle: "ムーブ・Clone・Copy：代入と関数呼び出しで何が起きるか",
      summaryBody:
        "Rustで変数を別の変数に代入したり関数に渡したりすると、型によって「ムーブ（所有権の移動）」または「コピー（ビット複製）」のどちらかが起きます。ヒープデータを持つ型（String や Vec）がデフォルトでムーブになるのは、同じヒープ領域を2回解放してしまう「二重解放バグ」を防ぐためです。",
      keyPoints: [
        "ムーブ（Move）：String などのヒープ所有型を代入すると所有権が移動し、元の変数は無効化される",
        "Copy：i32・f64・bool・char や Copy 型のみのタプル/配列は代入時に軽量なビットコピーが行われ、元の変数もそのまま使える",
        "Clone：ヒープデータごと明示的に複製したい場合は `.clone()` を呼ぶ（コストがコード上に可視化される）",
        "関数への引数渡しも変数代入と同じルールでムーブまたはコピーが発生する",
      ],
      notes: [
        {
          title: "なぜ Rust は自動でディープコピーしないのか？",
          body: "巨大な String や Vec を代入のたびに暗黙で複製すると性能劣化に気づけません。Rustは「安いコピーは Copy で暗黙に、重い複製は .clone() で明示的に」という設計方針をとっています。",
        },
      ],
      examples: [
        {
          title: "ムーブと Clone の違いを確認する",
          description:
            "String のムーブでは元の変数が使えなくなりますが、clone() を使えば独立した2つの所有データを作れます。",
          code: `fn main() {
    // Copy型（i32）は代入しても元の変数が使える
    let a = 42;
    let b = a;
    println!("Copy: a={}, b={}", a, b);

    // ムーブ（String）: s1 から s2 へ所有権が移動する
    let s1 = String::from("Rust");
    let s2 = s1;
    // println!("{}", s1); // ← コンパイルエラー: value borrowed here after move
    println!("Move後: s2={}", s2);

    // Clone: ヒープデータを明示的に複製する
    let mut s3 = s2.clone();
    s3.push_str("acean");
    println!("Clone後: s2={}, s3={}", s2, s3);
}`,
          expectedOutput: `Copy: a=42, b=42
Move後: s2=Rust
Clone後: s2=Rust, s3=Rustacean`,
          height: "310px",
        },
        {
          title: "関数への所有権の移動と返却",
          description:
            "関数に値を渡すと所有権が移り、戻り値として返すと再び呼び出し元へ所有権が戻ってきます。",
          code: `fn take_and_return(mut text: String) -> String {
    text.push_str(" [processed]");
    text // 所有権を呼び出し元へ返す
}

fn double_copy(n: i32) -> i32 {
    n * 2
}

fn main() {
    let original = String::from("data");
    let updated = take_and_return(original);
    // original はムーブ済みなので使えないが、updated が新しい所有者
    println!("{}", updated);

    let num = 10;
    let doubled = double_copy(num);
    // i32 は Copy 型なので num も引き続き使える
    println!("num={}, doubled={}", num, doubled);
}`,
          expectedOutput: `data [processed]
num=10, doubled=20`,
          height: "310px",
        },
      ],
    },
    "references-borrowing": {
      id: "references-borrowing",
      summaryTitle: "参照と借用：所有権を移さずに値を貸し出す",
      summaryBody:
        "関数を呼ぶたびに所有権を移動して返却し直すのは煩雑です。Rustでは `&値` で「参照（Reference）」を作ることで、所有権を元の変数に残したまま値を一時的に貸し出す「借用（Borrowing）」ができます。デフォルトの参照 `&T` は読み取り専用（不変参照）です。",
      keyPoints: [
        "`&x` で変数 `x` の不変参照（型は `&T`）を作成できる",
        "参照を受け取る関数は値を読み取れるが、所有権を持たないため関数終了時に値を解放しない",
        "不変参照 `&T` は同時にいくつでも作成・共有できる（読み取り同士は競合しないため安全）",
        "参照先の値を直接取り出すときは参照外し演算子 `*` を使う（メソッド呼び出し時は自動で行われる）",
      ],
      examples: [
        {
          title: "不変参照で複数回安全に読み取る",
          description:
            "String の所有権を main に置いたまま、複数の関数や参照から何度でも読み取れます。",
          code: `fn word_count(s: &String) -> usize {
    s.split_whitespace().count()
}

fn byte_len(s: &String) -> usize {
    s.len()
}

fn main() {
    let article = String::from("Rust borrowing is zero cost");

    // 複数の不変参照を同時に作成しても安全
    let r1 = &article;
    let r2 = &article;
    println!("r1: {}", r1);
    println!("r2: {}", r2);

    println!("単語数: {}, バイト数: {}", word_count(&article), byte_len(&article));
    println!("所有者はまだ有効: {}", article);
}`,
          expectedOutput: `r1: Rust borrowing is zero cost
r2: Rust borrowing is zero cost
単語数: 5, バイト数: 27
所有者はまだ有効: Rust borrowing is zero cost`,
          height: "330px",
        },
        {
          title: "参照外し（*）と自動参照外しの挙動",
          description:
            "数値の比較や加算では `*` で参照外しを行い、メソッド呼び出しでは Rust が自動で参照をたどります。",
          code: `fn sum_ref(a: &i32, b: &i32) -> i32 {
    *a + *b
}

fn main() {
    let x = 15;
    let y = 27;
    let rx = &x;
    let ry = &y;

    println!("合計: {}", sum_ref(rx, ry));

    let name = String::from("ferris");
    let r_name = &name;
    // メソッド呼び出しは自動で参照外しされる（(*r_name).to_uppercase() と同じ）
    println!("大文字: {}", r_name.to_uppercase());
}`,
          expectedOutput: `合計: 42
大文字: FERRIS`,
          height: "280px",
        },
      ],
    },
    "mutable-references": {
      id: "mutable-references",
      summaryTitle: "可変参照と排他ルール：データ競合をコンパイル時に根絶する",
      summaryBody:
        "借用先で値を書き換えたいときは可変参照 `&mut T` を使います。ただし Rust には厳格な排他ルールがあります。「同じデータに対して、同時に存在できるのは『任意の数の不変参照』か『ただ1つの可変参照』のどちらか一方だけ」です。このルールにより、シングルスレッドでもマルチスレッドでもデータ競合がコンパイル時に防がれます。",
      keyPoints: [
        "可変参照を作るには、元の変数が `let mut` で宣言されている必要がある",
        "同じ変数への `&mut` を同時に2つ以上持つことはできない",
        "不変参照 `&T` が生きている間は、同じ変数への可変参照 `&mut T` を作れない",
        "NLL（Non-Lexical Lifetimes）により、参照の寿命は「最後に使われた行」で終了する",
      ],
      notes: [
        {
          title: "NLL（非レキシカルライフタイム）を味方につける",
          body: "現代のRustでは、参照の有効期間はブロックの閉じ括弧 `}` までではなく「その参照が最後に使用された箇所」までです。読み取りが終わった後なら、同じブロック内でも可変参照を作れます。",
        },
      ],
      examples: [
        {
          title: "可変参照で値を直接更新する",
          description:
            "`&mut` を渡すことで、所有権を奪わずに呼び出し元の変数や Vec を更新します。",
          code: `fn add_score(scores: &mut Vec<i32>, bonus: i32) {
    for s in scores.iter_mut() {
        *s += bonus;
    }
}

fn main() {
    let mut scores = vec![70, 85, 90];
    add_score(&mut scores, 5);
    println!("加点後: {:?}", scores);

    // 1つ目の可変借用が終われば、再び可変借用できる
    add_score(&mut scores, 10);
    println!("再加点後: {:?}", scores);
}`,
          expectedOutput: `加点後: [75, 90, 95]
再加点後: [85, 100, 105]`,
          height: "280px",
        },
        {
          title: "不変参照の寿命終了後に可変参照を作る（NLL）",
          description:
            "不変参照を使い終えた後であれば、同じスコープ内でも安全に可変参照へ切り替えられます。",
          code: `fn main() {
    let mut status = String::from("draft");

    let r1 = &status;
    let r2 = &status;
    println!("確認中: {} / {}", r1, r2);
    // r1 と r2 の使用はここで終了（NLLにより借用終了）

    let w = &mut status;
    w.clear();
    w.push_str("published");
    println!("更新後: {}", w);
}`,
          expectedOutput: `確認中: draft / draft
更新後: published`,
          height: "260px",
        },
      ],
    },
    slices: {
      id: "slices",
      summaryTitle: "スライス型：コレクションの一部をゼロコピーで安全に参照する",
      summaryBody:
        "スライス（`&str` や `&[T]`）は、文字列や配列・ベクタの連続した一部を参照する型です。コピーを作らずに部分データへアクセスでき、元のデータが変更・解放されるのを借用チェッカーが防いでくれるため、インデックスのズレによるバグを未然に防止できます。",
      keyPoints: [
        "文字列スライス `&str` は UTF-8 の文字境界でスライスする必要がある（途中バイトを切るとパニック）",
        "配列スライス `&[T]` は固定長配列 `[T; N]` にも `Vec<T>` にも共通で使える",
        "可変スライス `&mut [T]` を使えば、コレクションの一部分だけをインプレースで書き換えられる",
        "関数引数は `&String` より `&str`、`&Vec<T>` より `&[T]` の方が汎用性が高く実務の標準",
      ],
      examples: [
        {
          title: "文字列スライス &str と汎用的な関数設計",
          description:
            "引数を `&str` にすると、String・文字列リテラル・部分スライスのどれでもそのまま渡せます。",
          code: `fn summarize(text: &str) -> &str {
    // 最初のカンマまでをスライスで返す
    match text.find(',') {
        Some(pos) => &text[..pos],
        None => text,
    }
}

fn main() {
    let owned = String::from("Rust,fast,safe");
    let literal = "Go,simple,concurrent";

    println!("Stringから: {}", summarize(&owned));
    println!("リテラルから: {}", summarize(literal));
    println!("部分スライスから: {}", summarize(&owned[5..]));
}`,
          expectedOutput: `Stringから: Rust
リテラルから: Go
部分スライスから: fast`,
          height: "290px",
        },
        {
          title: "配列スライス &[T] と可変スライス &mut [T]",
          description:
            "配列と Vec の両方を `&[i32]` で受け取り、さらに `&mut [i32]` で一部だけを2倍にします。",
          code: `fn sum_slice(nums: &[i32]) -> i32 {
    nums.iter().sum()
}

fn double_in_place(nums: &mut [i32]) {
    for n in nums.iter_mut() {
        *n *= 2;
    }
}

fn main() {
    let arr = [1, 2, 3, 4, 5];
    let mut vec = vec![10, 20, 30, 40];

    println!("配列の合計: {}", sum_slice(&arr));
    println!("Vec前半の合計: {}", sum_slice(&vec[..2]));

    // Vecの後半2要素だけを書き換える
    double_in_place(&mut vec[2..]);
    println!("後半を2倍: {:?}", vec);
}`,
          expectedOutput: `配列の合計: 15
Vec前半の合計: 30
後半を2倍: [10, 20, 60, 80]`,
          height: "330px",
        },
      ],
    },
    "dangling-prevention": {
      id: "dangling-prevention",
      summaryTitle: "ダングリング参照の防止：解放済みメモリを絶対に指させない",
      summaryBody:
        "ポインタを扱う言語で最も危険なバグの1つが、すでに解放されたメモリを指し続ける「ダングリング参照（宙ぶらりん参照）」です。Rustの借用チェッカーは、参照が常に参照先データより長く生きないことをコンパイル時に数学的に検証し、ダングリング参照を完全に排除します。",
      keyPoints: [
        "関数内で作成したローカル変数の参照を返すコードは、コンパイルエラーとして即座に拒否される",
        "関数内で生成したデータを返したいときは、参照ではなく所有権ごと（例：`String`）を返す",
        "外側のスコープの変数に、内側スコープの変数の参照を代入しようとしてもコンパイルエラーになる",
        "入力された参照の一部を返す場合は、入力の寿命の範囲内であることが保証されるため安全にコンパイルできる",
      ],
      notes: [
        {
          title: "ダングリング参照になる典型例（コンパイル不可）",
          body: "次のようなコードは、関数終了時に `s` が解放されるためコンパイルエラーになります。",
          codeSnippet: {
            label: "NG例（コンパイルエラー）",
            code: `fn dangle() -> &String {
    let s = String::from("hello");
    &s // s はここで解放されるため、参照を返せない！
}`,
          },
        },
      ],
      examples: [
        {
          title: "正しい解決策：所有権を返す",
          description:
            "関数内で生成した String は参照ではなく所有権ごと呼び出し元へムーブします（コピーは起きません）。",
          code: `fn create_greeting(name: &str) -> String {
    let s = format!("こんにちは、{}さん！", name);
    s // 所有権を呼び出し元へ移動するので安全かつ高速
}

fn main() {
    let msg = create_greeting("Rust学習者");
    println!("{}", msg);
}`,
          expectedOutput: `こんにちは、Rust学習者さん！`,
          height: "230px",
        },
        {
          title: "参照先の寿命が十分な場合は安全に参照を返せる",
          description:
            "呼び出し元が所有するデータを受け取り、その一部を参照で返すならダングリングにならないため許可されます。",
          code: `fn pick_longer<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let s1 = String::from("short");
    let s2 = String::from("much longer text");

    // s1 も s2 も result の使用が終わるまで生きているため安全
    let result = pick_longer(&s1, &s2);
    println!("長い方: {}", result);
}`,
          expectedOutput: `長い方: much longer text`,
          height: "250px",
        },
      ],
    },
    "ownership-patterns": {
      id: "ownership-patterns",
      summaryTitle: "実践所有権パターン：所有・借用・Cloneの判断基準",
      summaryBody:
        "実務でRustを書くときに迷いやすいのが「関数の引数や構造体フィールドを所有型にするか、参照にするか」という設計判断です。基本原則は「読むだけなら `&T`、書き換えるなら `&mut T`、消費・保持したいなら `T`」。これに加えて `std::mem::take` や `Cow` のような実践テクニックを知っておくと設計が一気に楽になります。",
      keyPoints: [
        "読み取り専用なら `&str` / `&[T]` / `&T` を第一選択にする",
        "呼び出し元のデータを更新したいだけなら `&mut T` を使う",
        "関数がデータを構造体に保存したり別スレッドへ送ったりする場合は所有型 `T` を受け取る",
        "学習初期やプロトタイプでは `.clone()` を恐れず使い、ホットパスだけ借用に最適化するのが健全な進め方",
      ],
      examples: [
        {
          title: "読み取り・更新・消費の3パターンを設計で使い分ける",
          description:
            "タスク管理の小さな構造体で、参照・可変参照・所有権消費のメソッドを適切に使い分ける例です。",
          code: `struct Task {
    title: String,
    done: bool,
}

impl Task {
    // 生成：所有権を受け取って構造体内に保持する
    fn new(title: String) -> Self {
        Self { title, done: false }
    }

    // 読み取り：&self で不変借用
    fn summary(&self) -> String {
        let mark = if self.done { "x" } else { " " };
        format!("[{}] {}", mark, self.title)
    }

    // 更新：&mut self で可変借用
    fn complete(&mut self) {
        self.done = true;
    }

    // 消費：self で所有権を奪い、内部のタイトル文字列だけ取り出す
    fn into_title(self) -> String {
        self.title
    }
}

fn main() {
    let mut task = Task::new(String::from("所有権をマスターする"));
    println!("{}", task.summary());
    task.complete();
    println!("{}", task.summary());

    let title = task.into_title();
    println!("取り出したタイトル: {}", title);
}`,
          expectedOutput: `[ ] 所有権をマスターする
[x] 所有権をマスターする
取り出したタイトル: 所有権をマスターする`,
          height: "420px",
        },
        {
          title: "所有権の入れ替え（std::mem::replace / take）",
          description:
            "可変参照しか持っていない状況でも、`std::mem::take` を使えばデフォルト値と入れ替えて安全に所有権を取り出せます。",
          code: `use std::mem;

struct Buffer {
    data: String,
}

impl Buffer {
    fn flush(&mut self) -> String {
        // self.data を空の String と入れ替え、元の所有権を返す
        mem::take(&mut self.data)
    }
}

fn main() {
    let mut buf = Buffer {
        data: String::from("ログ出力内容"),
    };

    let flushed = buf.flush();
    println!("取り出し: {}", flushed);
    println!("残りの長さ: {}", buf.data.len());
}`,
          expectedOutput: `取り出し: ログ出力内容
残りの長さ: 0`,
          height: "320px",
        },
      ],
    },
  },
};
