import type { CategoryContent } from "../types";

export const collectionsCategory: CategoryContent = {
  id: "collections",
  intro:
    "Rust標準ライブラリのコレクション（Vec・String・HashMap・HashSet・BTreeMap）はヒープ上にデータを格納し、実行時にサイズを柔軟に増減できます。所有権・借用・UTF-8の仕組みと結びついたRustらしい安全な操作方法を身につけましょう。",
  overviewExamples: [
    {
      title: "Vec と HashMap を使った単語カウント",
      description:
        "ベクタでデータを扱い、HashMap の entry API で単語の出現回数を集計する定番パターンです。",
      code: `use std::collections::HashMap;

fn main() {
    let words = vec!["rust", "safe", "rust", "fast", "safe", "rust"];
    let mut counts: HashMap<&str, usize> = HashMap::new();

    for word in &words {
        *counts.entry(word).or_insert(0) += 1;
    }

    // 出力順を確定させるためキーでソート
    let mut pairs: Vec<(&&str, &usize)> = counts.iter().collect();
    pairs.sort_by_key(|&(k, _)| *k);

    for (word, count) in pairs {
        println!("{}: {}回", word, count);
    }
}`,
      expectedOutput: `fast: 1回
rust: 3回
safe: 2回`,
      height: "310px",
    },
  ],
  quiz: [
    {
      question: "Vec<T> の要素にアクセスするとき、`v[10]` と `v.get(10)` の違いとして正しいものはどれですか？",
      options: [
        "どちらも範囲外のときにパニックする",
        "`v[10]` は範囲外でパニックするが、`v.get(10)` は `None` を返す",
        "`v[10]` は `Option<&T>` を返し、`v.get(10)` は所有権を返す",
        "`v.get(10)` は範囲外の場合にデフォルト値を自動挿入する",
      ],
      answer: 1,
      explanation:
        "インデックス演算子 `v[i]` は範囲外アクセスで即座にパニックします。範囲外になり得る場面では `Option<&T>` を返す `v.get(i)` を使うのが安全です。",
    },
    {
      question: "Rust の `String` で `s[0]` のような直接インデックスアクセスが禁止されている理由は何ですか？",
      options: [
        "String は内部的に連結リストだから",
        "String は UTF-8 エンコードであり、1文字のバイト数が可変（1〜4バイト）なため、バイト位置と文字位置が一致しないから",
        "String は常に不変で読み取れないから",
        "ASCII 文字しか格納できないから",
      ],
      answer: 1,
      explanation:
        "日本語などのマルチバイト文字は UTF-8 で 3〜4 バイトを占めます。`s[0]` を許すと文字の途中バイトを返してしまったり、O(1) で文字位置を引けなかったりするため、Rust は `.chars()` や `.bytes()` で意図を明示させます。",
    },
    {
      question: "HashMap で「キーが存在しない場合だけ初期値 0 を挿入し、その可変参照を得る」ためのイディオムはどれですか？",
      options: [
        "map.get_or_default(key, 0)",
        "map.insert_if_absent(key, 0)",
        "map.entry(key).or_insert(0)",
        "map.fetch(key).unwrap_or(0)",
      ],
      answer: 2,
      explanation:
        "HashMap の `entry(key).or_insert(value)` は、キーがなければ値を挿入し、既存でも新規でも値への `&mut V` を返すため、カウント集計やグルーピングに非常に便利です。",
    },
    {
      question: "キーの昇順（ソート順）で常に要素を取り出したい場合、最も適した標準コレクションはどれですか？",
      options: ["HashMap", "BTreeMap", "VecDeque", "HashSet"],
      answer: 1,
      explanation:
        "HashMap はハッシュベースのため走査順が実行ごとに不定ですが、BTreeMap は B木で実装されており、常にキーの昇順で走査や範囲検索（range）が行えます。",
    },
    {
      question: "コレクションの3つのイテレータメソッド `iter()`, `iter_mut()`, `into_iter()` の違いとして正しいものはどれですか？",
      options: [
        "`iter()` は `&T`、`iter_mut()` は `&mut T`、`into_iter()` は所有権 `T` を返す",
        "`iter()` は所有権を奪い、`into_iter()` は不変参照を返す",
        "すべて `&T` を返すが速度が異なる",
        "`iter_mut()` はコレクションを消費して新しい Vec を返す",
      ],
      answer: 0,
      explanation:
        "`iter()` は不変借用（`&T`）、`iter_mut()` は可変借用（`&mut T`）、`into_iter()` はコレクション自体を消費して各要素の所有権（`T`）をムーブします。",
    },
  ],
  lessons: {
    "vec-basics": {
      id: "vec-basics",
      summaryTitle: "Vec<T> の基本：可変長配列の生成・追加・安全なアクセス",
      summaryBody:
        "`Vec<T>`（ベクタ）は、同じ型の要素を連続したヒープメモリ上に並べて保持する可変長配列です。`vec!` マクロや `Vec::new()` で作成し、`push` / `pop` で末尾操作、`get()` でパニックしない安全な要素参照ができます。",
      keyPoints: [
        "`Vec::new()` または `vec![1, 2, 3]` マクロでベクタを作成できる",
        "`push(val)` で末尾に追加、`pop()` で末尾を `Option<T>` として取り出せる",
        "`v[i]` は範囲外でパニックするため、安全性が重要な場面では `v.get(i)`（`Option<&T>`）を使う",
        "ベクタ要素への参照を持っている間は、`push` による再確保を防ぐため可変借用できない",
      ],
      examples: [
        {
          title: "Vec の作成・push/pop・安全な get()",
          description:
            "要素の追加・取り出しと、`get()` を使った安全な範囲外チェックを確認します。",
          code: `fn main() {
    let mut nums = Vec::new();
    nums.push(10);
    nums.push(20);
    nums.push(30);
    println!("初期状態: {:?} (len={})", nums, nums.len());

    // pop() は Option<T> を返す
    if let Some(last) = nums.pop() {
        println!("popした値: {}", last);
    }

    // get() なら範囲外でもパニックしない
    println!("index 1: {:?}", nums.get(1));
    println!("index 99: {:?}", nums.get(99));
}`,
          expectedOutput: `初期状態: [10, 20, 30] (len=3)
popした値: 30
index 1: Some(20)
index 99: None`,
          height: "300px",
        },
        {
          title: "Enum を使って異なる型のデータを1つの Vec に格納する",
          description:
            "Vec は単一型しか保持できませんが、Enum で包むことで異種データを型安全に混在させられます。",
          code: `enum Cell {
    Int(i32),
    Text(String),
    Flag(bool),
}

fn main() {
    let row = vec![
        Cell::Int(42),
        Cell::Text(String::from("Rust")),
        Cell::Flag(true),
    ];

    for cell in &row {
        match cell {
            Cell::Int(n) => println!("整数: {}", n),
            Cell::Text(s) => println!("文字列: {}", s),
            Cell::Flag(b) => println!("真偽値: {}", b),
        }
    }
}`,
          expectedOutput: `整数: 42
文字列: Rust
真偽値: true`,
          height: "310px",
        },
      ],
    },
    "vec-operations": {
      id: "vec-operations",
      summaryTitle: "ベクタの操作：ソート・フィルタ・重複排除・容量管理",
      summaryBody:
        "`Vec<T>` にはソート（`sort` / `sort_by`）、条件付き削除（`retain`）、重複削除（`dedup`）、事前メモリ確保（`Vec::with_capacity`）など実務で頻出する操作が標準で揃っています。",
      keyPoints: [
        "`sort()` で昇順ソート、`sort_by` や `sort_by_key` でカスタム基準のソートができる",
        "`retain(|x| 条件)` は条件を満たす要素だけを残すインプレースフィルタ",
        "`dedup()` は隣接する重複を削除するため、全体の一意化には `sort()` の後に `dedup()` を呼ぶ",
        "要素数が見積もれる場合は `Vec::with_capacity(n)` でヒープ再確保の回数を減らせる",
      ],
      examples: [
        {
          title: "ソート・dedup・retain によるインプレース加工",
          description:
            "重複を含む数値ベクタをソート・重複排除し、さらに条件に合う要素だけに絞り込みます。",
          code: `fn main() {
    let mut nums = vec![5, 2, 8, 2, 1, 5, 9, 4];
    nums.sort();
    nums.dedup();
    println!("ソート＋重複排除: {:?}", nums);

    // 偶数だけを残す
    nums.retain(|&n| n % 2 == 0);
    println!("偶数のみ: {:?}", nums);

    // 降順に並び替え
    nums.sort_by(|a, b| b.cmp(a));
    println!("降順: {:?}", nums);
}`,
          expectedOutput: `ソート＋重複排除: [1, 2, 4, 5, 8, 9]
偶数のみ: [2, 4, 8]
降順: [8, 4, 2]`,
          height: "280px",
        },
        {
          title: "with_capacity による事前確保とスライス変換",
          description:
            "あらかじめ容量を確保して再確保を防ぎ、最後にスライスとして関数へ渡します。",
          code: `fn average(slice: &[f64]) -> f64 {
    if slice.is_empty() {
        return 0.0;
    }
    slice.iter().sum::<f64>() / slice.len() as f64
}

fn main() {
    let mut values = Vec::with_capacity(4);
    println!("初期: len={}, cap={}", values.len(), values.capacity());

    values.extend_from_slice(&[10.0, 20.0, 30.0, 40.0]);
    println!("追加後: len={}, cap={}", values.len(), values.capacity());
    println!("平均値: {:.1}", average(&values));
}`,
          expectedOutput: `初期: len=0, cap=4
追加後: len=4, cap=4
平均値: 25.0`,
          height: "280px",
        },
      ],
    },
    "string-utf8": {
      id: "string-utf8",
      summaryTitle: "String と UTF-8：日本語を安全に扱うための基礎知識",
      summaryBody:
        "Rustの `String` と `&str` は常に有効な UTF-8 であることが保証されています。日本語の1文字は UTF-8 で3バイト（絵文字は4バイト）を占めるため、「バイト数（`.len()`）」と「文字数（`.chars().count()`）」の違いを明確に意識することが重要です。",
      keyPoints: [
        "`s.len()` は文字数ではなく「UTF-8 のバイト数」を返す",
        "Unicode スカラー値（文字）単位で扱うには `.chars()`、バイト単位なら `.bytes()` を使う",
        "文字列連結は `push_str` / `push` / `format!` が安全でわかりやすい（`+` は左辺をムーブする）",
        "バイトインデックスでスライスするときは文字境界をまたぐとパニックするため、`.chars().take(n)` 等が安全",
      ],
      examples: [
        {
          title: "日本語文字列のバイト数・文字数・chars() 走査",
          description:
            "ASCIIと日本語が混在する文字列で、バイト長と文字数の違いや文字単位の切り出しを確認します。",
          code: `fn main() {
    let s = String::from("Rust入門");
    println!("文字列: {}", s);
    println!("バイト数 (len): {}", s.len());
    println!("文字数 (chars): {}", s.chars().count());

    // 先頭から4文字・残り2文字を安全に取得
    let head: String = s.chars().take(4).collect();
    let tail: String = s.chars().skip(4).collect();
    println!("前半: {}, 後半: {}", head, tail);
}`,
          expectedOutput: `文字列: Rust入門
バイト数 (len): 10
文字数 (chars): 6
前半: Rust, 後半: 入門`,
          height: "280px",
        },
        {
          title: "文字列連結（push_str・format!・join）の使い分け",
          description:
            "所有権を保ったまま連結できる `format!` や、可変文字列への追記 `push_str` を比較します。",
          code: `fn main() {
    let mut greeting = String::from("こんにちは");
    greeting.push('、');
    greeting.push_str("世界！");
    println!("push系: {}", greeting);

    // format! は引数の所有権を奪わずに新しい String を作る
    let lang = String::from("Rust");
    let ver = "2024";
    let label = format!("{} Edition {}", lang, ver);
    println!("format!: {} (元: {})", label, lang);

    // 配列や Vec の結合には join が便利
    let tags = ["rust", "utf8", "safe"];
    println!("join: {}", tags.join(" / "));
}`,
          expectedOutput: `push系: こんにちは、世界！
format!: Rust Edition 2024 (元: Rust)
join: rust / utf8 / safe`,
          height: "310px",
        },
      ],
    },
    hashmap: {
      id: "hashmap",
      summaryTitle: "HashMap<K, V>：高速なキー検索と entry API による集計",
      summaryBody:
        "`std::collections::HashMap<K, V>` はキーと値のペアを平均 O(1) で検索・挿入できる連想配列です。特に `entry()` API を使うと「キーがあれば更新、なければ初期値を挿入」という処理が1回のハッシュ検索で簡潔に書けます。",
      keyPoints: [
        "`use std::collections::HashMap;` でインポートして使う（プレリュードには含まれない）",
        "`insert(k, v)` は既存キーを上書きし、`get(&k)` は `Option<&V>` を返す",
        "`entry(k).or_insert(default)` で未登録時のみ初期化し、返された `&mut V` を直接書き換えられる",
        "`HashMap` の走査順はセキュリティ（HashDoS対策）のためランダムなので、順序が必要ならソートか `BTreeMap` を使う",
      ],
      examples: [
        {
          title: "HashMap の基本操作（insert・get・更新）",
          description:
            "スコア表を作成し、取得・上書き・未登録キーのデフォルト値処理を行います。",
          code: `use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Alice"), 85);
    scores.insert(String::from("Bob"), 92);

    // 既存キーは上書きされる
    scores.insert(String::from("Alice"), 90);

    println!("Alice: {}", scores.get("Alice").copied().unwrap_or(0));
    println!("Bob: {}", scores.get("Bob").copied().unwrap_or(0));
    println!("Carol: {}", scores.get("Carol").copied().unwrap_or(0));
}`,
          expectedOutput: `Alice: 90
Bob: 92
Carol: 0`,
          height: "280px",
        },
        {
          title: "entry API でカテゴリ別にグルーピング集計する",
          description:
            "`entry().or_default()` を使って、商品リストをカテゴリごとの Vec に分類します。",
          code: `use std::collections::HashMap;

fn main() {
    let items = [
        ("fruit", "apple"),
        ("veg", "carrot"),
        ("fruit", "banana"),
        ("veg", "tomato"),
    ];

    let mut grouped: HashMap<&str, Vec<&str>> = HashMap::new();
    for (category, name) in items {
        grouped.entry(category).or_default().push(name);
    }

    for key in ["fruit", "veg"] {
        if let Some(list) = grouped.get(key) {
            println!("{}: {:?}", key, list);
        }
    }
}`,
          expectedOutput: `fruit: ["apple", "banana"]
veg: ["carrot", "tomato"]`,
          height: "320px",
        },
      ],
    },
    "hashset-btreemap": {
      id: "hashset-btreemap",
      summaryTitle: "HashSet と BTreeMap：集合演算と順序付きマップの活用",
      summaryBody:
        "重複を許さない集合を高速に扱うなら `HashSet<T>`、キーの昇順を常に維持したいマップなら `BTreeMap<K, V>` を使います。特に `HashSet` の和・積・差集合メソッドや、`BTreeMap` の範囲検索（`range`）はデータ処理で強力な武器になります。",
      keyPoints: [
        "`HashSet<T>` は要素の一意性を保ち、`contains` による存在確認が平均 O(1)",
        "`intersection`（積集合）・`union`（和集合）・`difference`（差集合）などの集合演算が標準装備",
        "`BTreeMap<K, V>` はキーが `Ord` を実装していれば常に昇順で保持される",
        "`BTreeMap::range(start..=end)` で特定範囲のキーだけを効率よく走査できる",
      ],
      examples: [
        {
          title: "HashSet で重複排除と集合演算（積集合・差集合）",
          description:
            "2つのタグ集合の共通部分（intersection）と片方にしかない要素（difference）を求めます。",
          code: `use std::collections::HashSet;

fn main() {
    let a: HashSet<&str> = ["rust", "cli", "web"].into_iter().collect();
    let b: HashSet<&str> = ["rust", "web", "wasm"].into_iter().collect();

    let mut common: Vec<&&str> = a.intersection(&b).collect();
    common.sort();
    println!("共通タグ: {:?}", common);

    let mut only_a: Vec<&&str> = a.difference(&b).collect();
    only_a.sort();
    println!("Aのみ: {:?}", only_a);
}`,
          expectedOutput: `共通タグ: ["rust", "web"]
Aのみ: ["cli"]`,
          height: "280px",
        },
        {
          title: "BTreeMap でキー順を保った出力と範囲検索（range）",
          description:
            "BTreeMap は挿入順に関わらず常にキーの昇順で並び、範囲指定で部分抽出できます。",
          code: `use std::collections::BTreeMap;

fn main() {
    let mut events = BTreeMap::new();
    events.insert(2024, "Edition 2024準備");
    events.insert(2015, "Rust 1.0リリース");
    events.insert(2018, "Edition 2018");
    events.insert(2021, "Edition 2021");

    println!("=== 全イベント（昇順） ===");
    for (year, desc) in &events {
        println!("{}: {}", year, desc);
    }

    println!("=== 2018..=2021 の範囲 ===");
    for (year, desc) in events.range(2018..=2021) {
        println!("{}: {}", year, desc);
    }
}`,
          expectedOutput: `=== 全イベント（昇順） ===
2015: Rust 1.0リリース
2018: Edition 2018
2021: Edition 2021
2024: Edition 2024準備
=== 2018..=2021 の範囲 ===
2018: Edition 2018
2021: Edition 2021`,
          height: "340px",
        },
      ],
    },
    "iterators-basics": {
      id: "iterators-basics",
      summaryTitle: "コレクションの走査：iter()・iter_mut()・into_iter() の使い分け",
      summaryBody:
        "Rustのコレクションをループやイテレータで走査する方法は3種類あり、所有権の扱い方が明確に異なります。「読むだけ」「書き換える」「消費して変換する」のどれをしたいかに応じて正しく選ぶことが重要です。",
      keyPoints: [
        "`iter()`（または `for x in &vec`）：要素の不変参照 `&T` を生成。走査後もコレクションが使える",
        "`iter_mut()`（または `for x in &mut vec`）：要素の可変参照 `&mut T` を生成。要素を直接書き換えられる",
        "`into_iter()`（または `for x in vec`）：要素の所有権 `T` をムーブ。走査後に元のコレクションは使えなくなる",
        "`enumerate()` を組み合わせるとインデックス付きで走査できる",
      ],
      examples: [
        {
          title: "iter()・iter_mut()・into_iter() の3つを順番に比較する",
          description:
            "同じ Vec に対して読み取り→書き換え→所有権消費の流れを順に実行します。",
          code: `fn main() {
    let mut names = vec![
        String::from("alice"),
        String::from("bob"),
        String::from("carol"),
    ];

    // 1. iter(): 不変借用（&String）
    let lengths: Vec<usize> = names.iter().map(|s| s.len()).collect();
    println!("文字数: {:?}", lengths);

    // 2. iter_mut(): 可変借用（&mut String）で直接書き換え
    for name in names.iter_mut() {
        *name = name.to_uppercase();
    }
    println!("大文字化後: {:?}", names);

    // 3. into_iter(): 所有権を消費（String）
    for (i, owned_name) in names.into_iter().enumerate() {
        println!("{}: {}", i + 1, owned_name);
    }
    // ここで names はムーブ済みなので以降は使用不可
}`,
          expectedOutput: `文字数: [5, 3, 5]
大文字化後: ["ALICE", "BOB", "CAROL"]
1: ALICE
2: BOB
3: CAROL`,
          height: "360px",
        },
        {
          title: "for ループの糖衣構文（&v / &mut v / v）",
          description:
            "`for x in &v` は `v.iter()`、`for x in &mut v` は `v.iter_mut()` と等価な簡潔な書き方です。",
          code: `fn main() {
    let mut prices = vec![100, 200, 300];

    // &mut prices で10%値上げ
    for p in &mut prices {
        *p = *p * 11 / 10;
    }

    // &prices で合計計算
    let mut total = 0;
    for p in &prices {
        total += *p;
    }

    println!("改定後: {:?}", prices);
    println!("合計: {}円", total);
}`,
          expectedOutput: `改定後: [110, 220, 330]
合計: 660円`,
          height: "290px",
        },
      ],
    },
  },
};
