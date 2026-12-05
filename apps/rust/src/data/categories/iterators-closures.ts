import type { CategoryContent } from "../types";

export const iteratorsClosuresCategory: CategoryContent = {
  id: "iterators-closures",
  intro:
    "Rustのイテレータとクロージャは、関数型プログラミングの表現力とシステムプログラミングの実行速度を両立させる中核機能です。遅延評価されるイテレータアダプタをメソッドチェーンで組み合わせることで、読みやすくバグの少ないデータ処理パイプラインを構築でき、コンパイラの最適化により手書きループと同等の性能（ゼロコスト抽象化）が得られます。",
  overviewExamples: [
    {
      title: "イテレータチェーンによる宣言的なデータ集計",
      description:
        "数値スライスから偶数を抽出し、2乗して合計を求める典型的なパイプライン処理です。途中の中間ベクタを作らずに計算します。",
      code: `fn main() {
    let numbers = [1, 2, 3, 4, 5, 6, 7, 8];

    let even_squares_sum: i32 = numbers
        .iter()
        .filter(|&&n| n % 2 == 0)
        .map(|&n| n * n)
        .sum();

    println!("偶数の2乗和: {}", even_squares_sum);
}`,
      expectedOutput: "偶数の2乗和: 120",
      height: "240px",
    },
    {
      title: "クロージャと高階関数による柔軟な処理の差し替え",
      description:
        "環境をキャプチャするクロージャを関数に渡すことで、ロジックの一部を外部から注入できます。",
      code: `fn apply_discount(prices: &[i32], calc: impl Fn(i32) -> i32) -> Vec<i32> {
    prices.iter().map(|&p| calc(p)).collect()
}

fn main() {
    let rate = 20;
    let prices = [1000, 2500, 4000];
    let discounted = apply_discount(&prices, |p| p * (100 - rate) / 100);
    println!("割引後: {:?}", discounted);
}`,
      expectedOutput: "割引後: [800, 2000, 3200]",
      height: "240px",
    },
  ],
  quiz: [
    {
      question: "Rustのイテレータにおける『遅延評価（lazy）』の意味として正しいものはどれですか？",
      options: [
        "イテレータを作成した瞬間にすべての要素が新しいVecへコピーされる",
        "mapやfilterなどのアダプタを呼んだだけでは実行されず、collectやsumなどのコンシューマで初めて処理が走る",
        "別スレッドで非同期に要素を評価する",
        "一度評価した結果を自動的にメモリへキャッシュする",
      ],
      answer: 1,
      explanation:
        "Rustのイテレータアダプタ（map, filter等）は新しいイテレータ構造体を返すだけで、next()を呼び出すコンシューマ（collect, sum, forループ等）が実行されるまで要素は処理されません。",
    },
    {
      question: "次のうち、環境の変数をムーブして所有権を消費するため1回しか呼べないクロージャも受け入れられるトレイトはどれですか？",
      options: ["Fn", "FnMut", "FnOnce", "Copy"],
      answer: 2,
      explanation:
        "FnOnceは『最低1回呼び出せる』ことを表す最も広いクロージャトレイトです。すべてのクロージャがFnOnceを実装しており、キャプチャした値を消費（dropやムーブ）するクロージャはFnOnceのみを実装します。",
    },
    {
      question: "Iterator<Item = Result<i32, E>> に対して .collect::<Result<Vec<i32>, E>>() を呼んだときの挙動はどれですか？",
      options: [
        "エラー要素を無視してOkの値だけを集める",
        "すべての要素がOkならOk(Vec<i32>)を返し、1つでもErrがあればその最初のErrで短絡終了する",
        "コンパイルエラーになるため手動でforループを書く必要がある",
        "Errが出た時点でpanic!する",
      ],
      answer: 1,
      explanation:
        "Result型はFromIteratorを実装しているため、イテレータ内の全要素がOkならOk(Vec<T>)に集約し、最初のErrに出会った時点で処理を打ち切ってErr(E)を返します。",
    },
    {
      question: "自作の型に Iterator トレイトを実装する際、最低限実装が必須な要素の組み合わせはどれですか？",
      options: [
        "関連型 Item と next(&mut self) -> Option<Self::Item>",
        "関連型 Item と map() および filter()",
        "len(&self) -> usize と get(&self, index: usize)",
        "into_iter(self) と collect()",
      ],
      answer: 0,
      explanation:
        "Iteratorトレイトで必須なのは関連型 type Item と fn next(&mut self) -> Option<Self::Item> の2つだけです。mapやfilter、foldなどの豊富なメソッドはすべてnext()を元にしたデフォルト実装で提供されます。",
    },
    {
      question: "ゼロコスト抽象化（Zero-cost abstraction）の説明として最も適切なものはどれですか？",
      options: [
        "コンパイル時間が常に0秒になること",
        "メモリ使用量が常に0バイトになること",
        "高水準なイテレータやクロージャを使っても、手書きの低水準ループと同等の機械語に最適化され実行時オーバーヘッドが発生しないこと",
        "外部クレートを無料で利用できること",
      ],
      answer: 2,
      explanation:
        "Rustのイテレータとクロージャは単相化（monomorphization）とインライン展開によって最適化されるため、高水準に書いても実行時の追加コストがほぼゼロになります。",
    },
  ],
  lessons: {
    "iterator-trait": {
      id: "iterator-trait",
      summaryTitle: "Iteratorトレイトと遅延評価の仕組み",
      summaryBody:
        "Rustのイテレータはすべて標準ライブラリの Iterator トレイトを実装しています。next(&mut self) -> Option<Self::Item> を呼び出すたびに次の要素が Some(v) として返り、末尾に達すると None が返ります。アダプタを重ねてもコンシューマを呼ぶまで一切処理されない『遅延評価』が大きな特徴です。",
      keyPoints: [
        "next(&mut self) はイテレータの内部状態を進めるため、変数に mut が必要",
        "iter() は &T、iter_mut() は &mut T、into_iter() は所有権 T を順に返す",
        "map や filter などのアダプタは遅延評価され、消費メソッドを呼ぶまで動かない",
        "for x in iter 構文は内部で IntoIterator::into_iter と next() を使う糖衣構文",
      ],
      notes: [
        {
          title: "アダプタとコンシューマの違い",
          body: "イテレータのメソッドは大きく『イテレータアダプタ（新しいイテレータを返す・遅延）』と『コンシューミングアダプタ（イテレータを消費して結果を得る・即時）』の2種類に分かれます。",
          bullets: [
            "アダプタ例: map, filter, take, skip, enumerate, zip, flat_map",
            "コンシューマ例: collect, sum, count, fold, for_each, find, any, all",
          ],
        },
      ],
      examples: [
        {
          title: "next() で1要素ずつ手動で取り出す",
          description:
            "イテレータの状態が next() の呼び出しごとに進み、末尾で None になることを確認します。",
          code: `fn main() {
    let fruits = vec!["apple", "banana", "cherry"];
    let mut iter = fruits.iter();

    println!("{:?}", iter.next());
    println!("{:?}", iter.next());
    println!("{:?}", iter.next());
    println!("{:?}", iter.next());
}`,
          expectedOutput: `Some("apple")
Some("banana")
Some("cherry")
None`,
          height: "230px",
        },
        {
          title: "遅延評価の確認（takeで必要分だけ計算）",
          description:
            "無限レンジ 1.. に map を繋いでも、take(3) で要求された3要素分しか評価されないことを出力で確認します。",
          code: `fn main() {
    let iter = (1..).map(|n| {
        println!("評価中: {}", n);
        n * 10
    });

    println!("--- collect前は何も評価されない ---");
    let result: Vec<i32> = iter.take(3).collect();
    println!("結果: {:?}", result);
}`,
          expectedOutput: `--- collect前は何も評価されない ---
評価中: 1
評価中: 2
評価中: 3
結果: [10, 20, 30]`,
          height: "260px",
        },
      ],
    },
    "map-filter-fold": {
      id: "map-filter-fold",
      summaryTitle: "map・filter・foldによる宣言的データ処理",
      summaryBody:
        "イテレータ処理の三本柱が変換の map、抽出の filter、畳み込みの fold です。さらに Option を返して変換と抽出を同時に行う filter_map や、条件検索の find / any / all を組み合わせることで、可変変数の更新を減らした見通しの良いコードを書けます。",
      keyPoints: [
        "map(|x| ...) は各要素を別の値や型へ1対1変換する",
        "filter(|x| ...) はクロージャが true を返した要素だけを通過させる",
        "filter_map(|x| ...) は Some(v) のみを取り出し、変換と除外を1ステップで行える",
        "fold(初期値, |acc, x| ...) は全要素を1つの累積値へ畳み込む汎用メソッド",
      ],
      notes: [
        {
          title: "filterの参照レベルに注意",
          body: "iter() が &T を返す場合、filter のクロージャ引数はさらに参照が加わった &&T になります。パターンマッチで |&&x| と書くか、copied() / cloned() を先に挟むとすっきり書けます。",
        },
      ],
      examples: [
        {
          title: "filter_map でパース成功値だけを抽出・変換",
          description:
            "文字列スライスから整数へパースできる要素だけを取り出し、2倍にして一覧化します。",
          code: `fn main() {
    let raw = ["10", "abc", "25", "", "40"];

    let doubled: Vec<i32> = raw
        .iter()
        .filter_map(|s| s.parse::<i32>().ok())
        .map(|n| n * 2)
        .collect();

    println!("変換結果: {:?}", doubled);
}`,
          expectedOutput: "変換結果: [20, 50, 80]",
          height: "240px",
        },
        {
          title: "fold で合計・最大値・文字列結合を畳み込む",
          description:
            "fold を使って商品の税込合計金額と、名前をカンマ区切りで連結した文字列を算出します。",
          code: `fn main() {
    let items = [("Book", 1500), ("Pen", 300), ("Note", 500)];

    let total_with_tax = items.iter().fold(0, |acc, &(_, price)| acc + price * 110 / 100);
    let summary = items.iter().fold(String::new(), |mut acc, &(name, _)| {
        if !acc.is_empty() {
            acc.push_str(", ");
        }
        acc.push_str(name);
        acc
    });

    println!("商品一覧: {}", summary);
    println!("税込合計: {}円", total_with_tax);
}`,
          expectedOutput: `商品一覧: Book, Pen, Note
税込合計: 2530円`,
          height: "300px",
        },
      ],
    },
    "collect-chains": {
      id: "collect-chains",
      summaryTitle: "collectとメソッドチェーン・Resultの集約",
      summaryBody:
        "collect() はイテレータの結果を Vec、HashMap、HashSet、String、さらには Result<Vec<T>, E> や Option<Vec<T>> など多様なコレクションへ変換できる強力なコンシューマです。戻り値の型が推論できないときは変数への型注釈か turbofish（::<Vec<_>>）で指定します。",
      keyPoints: [
        "collect::<Vec<_>>() のように turbofish 記法で要素型を推論させつつコンテナ型だけ指定できる",
        "タプル (K, V) のイテレータは直接 HashMap や BTreeMap へ collect できる",
        "Iterator<Item = Result<T, E>> は collect::<Result<Vec<T>, E>>() でエラー時に短絡終了する",
        "zip・enumerate・chain・flat_map などのアダプタを組み合わせて複雑な変換を簡潔に書ける",
      ],
      examples: [
        {
          title: "zip と collect で BTreeMap と String を構築",
          description:
            "キーと値の配列を zip で結合して BTreeMap に集約し、さらに文字列へ整形します。",
          code: `use std::collections::BTreeMap;

fn main() {
    let keys = ["rust", "go", "zig"];
    let scores = [95, 88, 90];

    let map: BTreeMap<_, _> = keys.into_iter().zip(scores).collect();
    let line = map
        .iter()
        .map(|(k, v)| format!("{}={}", k, v))
        .collect::<Vec<_>>()
        .join(" | ");

    println!("{}", line);
}`,
          expectedOutput: "go=88 | rust=95 | zig=90",
          height: "280px",
        },
        {
          title: "Result のイテレータを collect で一括検証",
          description:
            "すべての文字列が数値なら Ok(Vec<i32>)、1つでも不正なら最初の Err を返す実務頻出パターンです。",
          code: `fn parse_all(inputs: &[&str]) -> Result<Vec<i32>, std::num::ParseIntError> {
    inputs.iter().map(|s| s.parse::<i32>()).collect()
}

fn main() {
    println!("正常系: {:?}", parse_all(&["10", "20", "30"]));
    println!("異常系: {}", parse_all(&["10", "oops", "30"]).is_err());
}`,
          expectedOutput: `正常系: Ok([10, 20, 30])
異常系: true`,
          height: "230px",
        },
      ],
    },
    "custom-iterators": {
      id: "custom-iterators",
      summaryTitle: "独自構造体への Iterator トレイト実装",
      summaryBody:
        "独自の構造体に Iterator トレイトを実装すると、標準ライブラリが用意する map・filter・take・zip・sum など数十種類のメソッドがすべて自動的に使えるようになります。数列生成、ページネーション、木構造の走査などで非常に有効です。",
      keyPoints: [
        "type Item で生成する要素の型を定義し、fn next(&mut self) -> Option<Self::Item> を実装する",
        "終了条件を満たしたら None を返すことで有限イテレータになる",
        "常に Some(...) を返せば無限イテレータになり、呼び出し側で take() 等と組み合わせて使う",
        "Iterator を実装するだけで標準の全アダプタ・コンシューマが即座に利用可能になる",
      ],
      examples: [
        {
          title: "有限カウンターイテレータの実装",
          description:
            "指定範囲をステップ幅ごとに進める StepRange 構造体に Iterator を実装します。",
          code: `struct StepRange {
    current: i32,
    end: i32,
    step: i32,
}

impl StepRange {
    fn new(start: i32, end: i32, step: i32) -> Self {
        Self { current: start, end, step }
    }
}

impl Iterator for StepRange {
    type Item = i32;

    fn next(&mut self) -> Option<Self::Item> {
        if self.current < self.end {
            let value = self.current;
            self.current += self.step;
            Some(value)
        } else {
            None
        }
    }
}

fn main() {
    let nums: Vec<i32> = StepRange::new(0, 10, 3).collect();
    println!("StepRange: {:?}", nums);
}`,
          expectedOutput: "StepRange: [0, 3, 6, 9]",
          height: "380px",
        },
        {
          title: "無限フィボナッチ数列イテレータと標準アダプタ連携",
          description:
            "無限にフィボナッチ数を生成するイテレータを作り、標準の skip・take・sum をそのまま適用します。",
          code: `struct Fibonacci {
    curr: u64,
    next: u64,
}

impl Fibonacci {
    fn new() -> Self {
        Self { curr: 0, next: 1 }
    }
}

impl Iterator for Fibonacci {
    type Item = u64;

    fn next(&mut self) -> Option<Self::Item> {
        let value = self.curr;
        let next_val = self.curr + self.next;
        self.curr = self.next;
        self.next = next_val;
        Some(value)
    }
}

fn main() {
    let first_eight: Vec<u64> = Fibonacci::new().take(8).collect();
    let sum_even: u64 = Fibonacci::new().take(10).filter(|n| n % 2 == 0).sum();
    println!("先頭8項: {:?}", first_eight);
    println!("先頭10項の偶数和: {}", sum_even);
}`,
          expectedOutput: `先頭8項: [0, 1, 1, 2, 3, 5, 8, 13]
先頭10項の偶数和: 44`,
          height: "380px",
        },
      ],
    },
    "closure-traits": {
      id: "closure-traits",
      summaryTitle: "Fn・FnMut・FnOnce とキャプチャ方式",
      summaryBody:
        "Rustのクロージャは、外側の環境から変数を『どのように使うか』によってコンパイラが自動的に Fn・FnMut・FnOnce のうち適切なトレイトを実装します。不変借用なら Fn、可変借用なら FnMut、所有権の移動・消費を伴うなら FnOnce になります。",
      keyPoints: [
        "Fn: 環境を不変参照（&T）でキャプチャし、何度でも並行・繰り返し呼び出せる",
        "FnMut: 環境を可変参照（&mut T）でキャプチャし、呼び出し時に状態を変更できる",
        "FnOnce: 環境の所有権を消費するため最大1回だけ呼び出せる（全クロージャが実装）",
        "move キーワードを付けると、使用変数の所有権を強制的にクロージャ内へ移動できる",
      ],
      notes: [
        {
          title: "継承関係とAPI設計の指針",
          body: "トレイトの包含関係は Fn: FnMut: FnOnce です。関数引数でクロージャを受け取るときは、利用側に最も柔軟性を与えるため必要最小限の制約（1回だけ呼ぶなら FnOnce、複数回呼ぶなら FnMut、並列や不変参照で呼ぶなら Fn）を選びます。",
        },
      ],
      examples: [
        {
          title: "Fn・FnMut・FnOnce それぞれの呼び出し",
          description:
            "3種類のトレイト境界を持つ関数を用意し、それぞれに適したクロージャを渡して動作を確認します。",
          code: `fn call_fn<F: Fn() -> i32>(f: F) -> i32 {
    f() + f()
}

fn call_fn_mut<F: FnMut()>(mut f: F) {
    f();
    f();
}

fn call_fn_once<F: FnOnce() -> String>(f: F) -> String {
    f()
}

fn main() {
    let base = 10;
    println!("Fn: {}", call_fn(|| base + 5));

    let mut count = 0;
    call_fn_mut(|| count += 1);
    println!("FnMut: count={}", count);

    let text = String::from("Rust");
    let moved = call_fn_once(move || {
        let mut s = text;
        s.push('!');
        s
    });
    println!("FnOnce: {}", moved);
}`,
          expectedOutput: `Fn: 30
FnMut: count=2
FnOnce: Rust!`,
          height: "360px",
        },
        {
          title: "クロージャを返すファクトリ関数（impl Fn）",
          description:
            "move クロージャを使って設定値を閉じ込めた関数オブジェクトを返却します。",
          code: `fn make_adder(offset: i32) -> impl Fn(i32) -> i32 {
    move |x| x + offset
}

fn main() {
    let add_ten = make_adder(10);
    let add_hundred = make_adder(100);

    println!("5 + 10 = {}", add_ten(5));
    println!("5 + 100 = {}", add_hundred(5));
}`,
          expectedOutput: `5 + 10 = 15
5 + 100 = 105`,
          height: "240px",
        },
      ],
    },
    "zero-cost-abstractions": {
      id: "zero-cost-abstractions",
      summaryTitle: "ゼロコスト抽象化と手書きループとの比較",
      summaryBody:
        "Rustの設計哲学『使わない機能にはコストを払わない。使う機能も手書きより遅くならない』を象徴するのがイテレータです。ジェネリクスの単相化とインライン展開により、何段も繋いだイテレータチェーンが最終的には境界チェックすら省略されたタイトな機械語へ最適化されます。",
      keyPoints: [
        "イテレータチェーンは中間コレクションを確保せず、1要素ずつレジスタ上でパイプライン処理される",
        "インデックスアクセス（slice[i]）と違い、イテレータは境界チェックの最適化が効きやすい",
        "同じ結果を得るなら、可読性と安全性の高いイテレータ表現を優先するのがRustの定石",
        "zip や chunks・windows などの標準アダプタも追加アロケーションなしで動作する",
      ],
      examples: [
        {
          title: "手書きループとイテレータによる内積計算の比較",
          description:
            "2つのベクトルの内積を手書きループと zip/map/sum のイテレータで実装し、結果が完全一致することを確認します。",
          code: `fn dot_loop(a: &[i64], b: &[i64]) -> i64 {
    let mut sum = 0;
    let len = a.len().min(b.len());
    for i in 0..len {
        sum += a[i] * b[i];
    }
    sum
}

fn dot_iter(a: &[i64], b: &[i64]) -> i64 {
    a.iter().zip(b.iter()).map(|(x, y)| x * y).sum()
}

fn main() {
    let a = [1, 3, 5, 7, 9];
    let b = [2, 4, 6, 8, 10];
    println!("loop: {}", dot_loop(&a, &b));
    println!("iter: {}", dot_iter(&a, &b));
}`,
          expectedOutput: `loop: 190
iter: 190`,
          height: "310px",
        },
        {
          title: "windows() を使ったスライディングウィンドウ集計",
          description:
            "中間ベクタを作らずに隣接要素の差分と移動平均を計算するゼロアロケーションなイテレータ活用例です。",
          code: `fn main() {
    let temps = [20, 23, 21, 26, 25];

    let max_rise = temps
        .windows(2)
        .map(|w| w[1] - w[0])
        .max()
        .unwrap_or(0);

    let moving_avg: Vec<i32> = temps
        .windows(3)
        .map(|w| w.iter().sum::<i32>() / 3)
        .collect();

    println!("最大上昇幅: +{}℃", max_rise);
    println!("3点移動平均: {:?}", moving_avg);
}`,
          expectedOutput: `最大上昇幅: +5℃
3点移動平均: [21, 23, 24]`,
          height: "300px",
        },
      ],
    },
  },
};
