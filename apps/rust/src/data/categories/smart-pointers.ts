import type { CategoryContent } from "../types";

export const smartPointersCategory: CategoryContent = {
  id: "smart-pointers",
  intro:
    "スマートポインタは、単なるメモリアドレスの参照（&T）を超えて、ヒープ確保・参照カウント・実行時借用チェック・自動リソース解放といった追加のメタデータと振る舞いを持つデータ構造です。Box<T>・Rc<T>・Arc<T>・RefCell<T>・Weak<T> を適切に使い分けることで、Rustの所有権ルールを保ちながら再帰構造やグラフ、共有状態を安全に表現できます。",
  overviewExamples: [
    {
      title: "Box<T> と Rc<T> の基本動作",
      description:
        "単独所有でヒープに値を置く Box<T> と、複数箇所で所有権を共有する Rc<T> の違いを確認します。",
      code: `use std::rc::Rc;

fn main() {
    let boxed = Box::new(42);
    println!("Box値: {}", boxed);

    let shared = Rc::new(String::from("Rust"));
    let cloned = Rc::clone(&shared);
    println!("Rc値: {} / 参照カウント: {}", cloned, Rc::strong_count(&shared));
}`,
      expectedOutput: `Box値: 42
Rc値: Rust / 参照カウント: 2`,
      height: "240px",
    },
    {
      title: "Rc<RefCell<T>> による共有可変状態",
      description:
        "複数所有者で同じデータを共有しつつ、内部可変性（RefCell）を使って値を更新します。",
      code: `use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let counter = Rc::new(RefCell::new(0));
    let handle_a = Rc::clone(&counter);
    let handle_b = Rc::clone(&counter);

    *handle_a.borrow_mut() += 10;
    *handle_b.borrow_mut() += 5;

    println!("最終カウント: {}", counter.borrow());
}`,
      expectedOutput: "最終カウント: 15",
      height: "250px",
    },
  ],
  quiz: [
    {
      question: "再帰的な列挙型（例: 連結リストの Cons(i32, List)）を定義する際に Box<T> が必要になる理由はどれですか？",
      options: [
        "enum はスタックに配置できないから",
        "コンパイル時に型のサイズを確定させるため、ポインタサイズ固定の Box<T> で間接参照する必要があるから",
        "Box<T> を使わないと println! で表示できないから",
        "Box<T> は自動的にマルチスレッド対応になるから",
      ],
      answer: 1,
      explanation:
        "直接再帰する型は理論上サイズ無限大になってしまいコンパイルできません。Box<T> はヒープ上のデータへの固定サイズポインタを保持するため、型のサイズを確定できます。",
    },
    {
      question: "Rc<T> と Arc<T> の最も大きな違いはどれですか？",
      options: [
        "Rc<T> は値を変更でき、Arc<T> は変更できない",
        "Rc<T> はシングルスレッド専用、Arc<T> はアトミック操作を使いマルチスレッド間で安全に共有できる",
        "Arc<T> は参照カウントを使わずGCで解放する",
        "Rc<T> は循環参照を自動検出して解放する",
      ],
      answer: 1,
      explanation:
        "Arc<T>（Atomically Reference Counted）は参照カウントの増減をアトミック命令で行うためスレッドセーフです。シングルスレッドで十分な場合はオーバーヘッドの少ない Rc<T> を使います。",
    },
    {
      question: "RefCell<T> で同時に2つの可変借用（borrow_mut()）を取得しようとした場合、何が起きますか？",
      options: [
        "コンパイルエラーになる",
        "2つ目の borrow_mut() がブロックして待機する",
        "実行時にパニック（panic!）が発生する",
        "自動的に値がクローンされる",
      ],
      answer: 2,
      explanation:
        "RefCell<T> は借用ルール（可変参照は同時に1つまで）を実行時に検査します。違反すると実行時にパニックします（パニックを避けたい場合は try_borrow_mut() を使います）。",
    },
    {
      question: "Weak<T> ポインタから参照先の値へアクセスするために使うメソッドはどれですか？",
      options: ["clone()", "deref()", "upgrade()", "unwrap()"],
      answer: 2,
      explanation:
        "Weak<T> の参照先はすでに解放されている可能性があるため、upgrade() を呼んで Option<Rc<T>>（または Option<Arc<T>>）として安全に生存確認しながら取得します。",
    },
    {
      question: "Drop トレイトの drop(&mut self) メソッドに関する正しい説明はどれですか？",
      options: [
        "任意のタイミングで value.drop() と直接メソッド呼び出しするのが推奨されている",
        "値がスコープを抜ける際にコンパイラが自動で呼び出し、手動で早期解放したい場合は std::mem::drop(value) を使う",
        "Drop と Copy は同時に同じ型へ実装できる",
        "Drop はヒープ領域のメモリだけを解放し、ファイルハンドルなどには使えない",
      ],
      answer: 1,
      explanation:
        "Rustでは二重解放を防ぐため value.drop() の直接呼び出しは禁止されています。早期解放したい場合は所有権を奪う標準関数 std::mem::drop(value) を使用します。",
    },
  ],
  lessons: {
    "box-pointer": {
      id: "box-pointer",
      summaryTitle: "Box<T>によるヒープ確保と再帰データ構造",
      summaryBody:
        "Box<T> は最もシンプルなスマートポインタで、データをヒープ上に確保し、スタック上にはそのポインタだけを置きます。コンパイル時にサイズが決まらない再帰型（連結リストや木構造）の定義、大きなデータの所有権移動コスト削減、トレイトオブジェクト（Box<dyn Trait>）の保持に広く使われます。",
      keyPoints: [
        "Box<T> は単独所有モデルを保ち、スコープ終了時にヒープメモリを自動解放する",
        "再帰的な enum / struct は Box<T> で間接化することでコンパイル時サイズを確定できる",
        "大きな構造体を Box に入れると、ムーブ時はポインタのコピーだけで済む",
        "Box<dyn Trait> により異なる具象型を同じコレクションにまとめて扱える",
      ],
      examples: [
        {
          title: "Box<T> で再帰的な二分木を定義・集計する",
          description:
            "左右の子ノードを Option<Box<Node>> で保持し、木全体の合計値を再帰的に計算します。",
          code: `struct Node {
    value: i32,
    left: Option<Box<Node>>,
    right: Option<Box<Node>>,
}

impl Node {
    fn leaf(value: i32) -> Self {
        Self { value, left: None, right: None }
    }

    fn sum(&self) -> i32 {
        let l = self.left.as_ref().map_or(0, |n| n.sum());
        let r = self.right.as_ref().map_or(0, |n| n.sum());
        self.value + l + r
    }
}

fn main() {
    let root = Node {
        value: 10,
        left: Some(Box::new(Node::leaf(4))),
        right: Some(Box::new(Node::leaf(6))),
    };
    println!("二分木の合計: {}", root.sum());
}`,
          expectedOutput: "二分木の合計: 20",
          height: "360px",
        },
        {
          title: "Box<dyn Trait> による異種オブジェクトの統一処理",
          description:
            "異なる構造体を Box<dyn Shape> として Vec に格納し、ポリモーフィックに面積を計算します。",
          code: `trait Shape {
    fn area(&self) -> f64;
}

struct Rect { w: f64, h: f64 }
struct Circle { r: f64 }

impl Shape for Rect {
    fn area(&self) -> f64 { self.w * self.h }
}

impl Shape for Circle {
    fn area(&self) -> f64 { 3.14 * self.r * self.r }
}

fn main() {
    let shapes: Vec<Box<dyn Shape>> = vec![
        Box::new(Rect { w: 3.0, h: 4.0 }),
        Box::new(Circle { r: 2.0 }),
    ];

    for (i, s) in shapes.iter().enumerate() {
        println!("図形{}: 面積={:.2}", i + 1, s.area());
    }
}`,
          expectedOutput: `図形1: 面積=12.00
図形2: 面積=12.56`,
          height: "340px",
        },
      ],
    },
    "deref-drop": {
      id: "deref-drop",
      summaryTitle: "Derefトレイト（参照外し型強制）とDropトレイト（RAII）",
      summaryBody:
        "スマートポインタが通常の参照のように振る舞える理由は Deref トレイト、スコープ終了時に確実に後片付けできる理由は Drop トレイトにあります。この2つを理解すると、String が &str として関数に渡せる仕組みや、ファイル・ロックが自動解放されるRAIIパターンの原理がクリアになります。",
      keyPoints: [
        "Deref を実装すると *x による参照外しと、関数引数での『参照外し型強制（Deref coercion）』が働く",
        "例えば &Box<String> -> &String -> &str と多段階に自動変換される",
        "Drop はスコープを抜ける際に生成と逆順（LIFO）で自動実行される",
        "早期に解放したいときは std::mem::drop(x) を使い、x.drop() は直接呼ばない",
      ],
      examples: [
        {
          title: "自作スマートポインタに Deref を実装する",
          description:
            "MyBox<T> に Deref を実装すると、&MyBox<String> をそのまま &str 引数の関数へ渡せるようになります。",
          code: `use std::ops::Deref;

struct MyBox<T>(T);

impl<T> Deref for MyBox<T> {
    type Target = T;

    fn deref(&self) -> &Self::Target {
        &self.0
    }
}

fn greet(name: &str) {
    println!("Hello, {}!", name);
}

fn main() {
    let boxed_name = MyBox(String::from("Rustacean"));
    greet(&boxed_name);
}`,
          expectedOutput: "Hello, Rustacean!",
          height: "300px",
        },
        {
          title: "Drop の実行順序と std::mem::drop による早期解放",
          description:
            "リソースが宣言の逆順で解放されることと、std::mem::drop で明示的に早く解放できることを確認します。",
          code: `struct Guard {
    name: &'static str,
}

impl Drop for Guard {
    fn drop(&mut self) {
        println!("解放: {}", self.name);
    }
}

fn main() {
    let _first = Guard { name: "first" };
    let second = Guard { name: "second" };
    println!("処理中");
    std::mem::drop(second);
    println!("second解放後");
}`,
          expectedOutput: `処理中
解放: second
second解放後
解放: first`,
          height: "300px",
        },
      ],
    },
    "rc-arc": {
      id: "rc-arc",
      summaryTitle: "Rc<T>とArc<T>による複数所有者モデル",
      summaryBody:
        "グラフ構造や複数箇所から共有される設定データなど、単一の所有者を決められないケースでは参照カウント型スマートポインタを使います。シングルスレッドなら Rc<T>、マルチスレッドで共有するならスレッドセーフな Arc<T> を選択します。",
      keyPoints: [
        "Rc::clone(&rc) はデータ本体をコピーせず参照カウントを +1 するだけの軽量操作",
        "すべての所有者がドロップされて参照カウントが 0 になった瞬間にデータが解放される",
        "Rc<T> は !Send / !Sync のためスレッド間へ送れず、コンパイル時に安全が保証される",
        "Arc<T> はアトミック命令で参照カウントを管理するため std::thread::spawn と組み合わせて使える",
      ],
      examples: [
        {
          title: "Rc<T> の参照カウント増減を追跡する",
          description:
            "スコープの出入りに応じて Rc::strong_count が増減する様子を確認します。",
          code: `use std::rc::Rc;

fn main() {
    let config = Rc::new(String::from("prod-db"));
    println!("作成直後: count={}", Rc::strong_count(&config));

    {
        let worker1 = Rc::clone(&config);
        let worker2 = Rc::clone(&config);
        println!("共有中 ({}, {}): count={}", worker1, worker2, Rc::strong_count(&config));
    }

    println!("スコープ終了後: count={}", Rc::strong_count(&config));
}`,
          expectedOutput: `作成直後: count=1
共有中 (prod-db, prod-db): count=3
スコープ終了後: count=1`,
          height: "260px",
        },
        {
          title: "Arc<T> で複数スレッドへ読み取り専用データを共有する",
          description:
            "大きな配列データをコピーせずに Arc::clone で2つのスレッドへ渡して並列集計します。",
          code: `use std::sync::Arc;
use std::thread;

fn main() {
    let data = Arc::new(vec![10, 20, 30, 40]);
    let mut handles = Vec::new();

    for offset in [1, 2] {
        let shared = Arc::clone(&data);
        handles.push(thread::spawn(move || {
            shared.iter().map(|n| n * offset).sum::<i32>()
        }));
    }

    let results: Vec<i32> = handles.into_iter().map(|h| h.join().unwrap()).collect();
    println!("スレッド集計結果: {:?}", results);
}`,
          expectedOutput: "スレッド集計結果: [100, 200]",
          height: "280px",
        },
      ],
    },
    "refcell-interior": {
      id: "refcell-interior",
      summaryTitle: "RefCell<T>と内部可変性パターン",
      summaryBody:
        "外見上は不変参照（&self）しか持っていないのに、内部の状態を安全に書き換えたい場面（モックオブジェクトのログ記録、キャッシュ、Rc<RefCell<T>> での共有変更）で活躍するのが『内部可変性』です。RefCell<T> は借用チェックをコンパイル時から実行時へ移します。",
      keyPoints: [
        "borrow() で不変参照 Ref<T>、borrow_mut() で可変参照 RefMut<T> を取得する",
        "実行時に『複数の不変借用』または『単一の可変借用』のルールを検証し、違反時はパニックする",
        "パニックを避けて Result で処理したい場合は try_borrow() / try_borrow_mut() を使う",
        "Rc<RefCell<T>> はシングルスレッドで複数所有者＋可変性を実現する定番の組み合わせ",
      ],
      examples: [
        {
          title: "&self メソッドから内部ログを記録するモックパターン",
          description:
            "トレイト定義が &self を要求していても、RefCell を使えば呼び出し履歴を安全に記録できます。",
          code: `use std::cell::RefCell;

trait Notifier {
    fn send(&self, msg: &str);
}

struct MockNotifier {
    sent: RefCell<Vec<String>>,
}

impl MockNotifier {
    fn new() -> Self {
        Self { sent: RefCell::new(Vec::new()) }
    }
}

impl Notifier for MockNotifier {
    fn send(&self, msg: &str) {
        self.sent.borrow_mut().push(msg.to_string());
    }
}

fn main() {
    let mock = MockNotifier::new();
    mock.send("起動完了");
    mock.send("処理終了");
    println!("記録件数: {} / 内容: {:?}", mock.sent.borrow().len(), mock.sent.borrow());
}`,
          expectedOutput: `記録件数: 2 / 内容: ["起動完了", "処理終了"]`,
          height: "360px",
        },
        {
          title: "try_borrow_mut() による安全な競合検知",
          description:
            "すでに可変借用が存在するときに try_borrow_mut() が Err を返すことを確認し、パニックを防ぎます。",
          code: `use std::cell::RefCell;

fn main() {
    let cell = RefCell::new(100);

    {
        let mut first = cell.borrow_mut();
        *first += 50;
        let second = cell.try_borrow_mut();
        println!("二重可変借用はErr: {}", second.is_err());
    }

    println!("解放後の値: {}", cell.borrow());
}`,
          expectedOutput: `二重可変借用はErr: true
解放後の値: 150`,
          height: "260px",
        },
      ],
    },
    "memory-leaks": {
      id: "memory-leaks",
      summaryTitle: "循環参照とWeak<T>によるメモリリーク防止",
      summaryBody:
        "Rc<RefCell<T>> を使って親子ノードが互いに強参照（Rc）を持ち合うと、参照カウントが永遠に 0 にならずメモリリークが発生します。所有関係のない逆方向参照（子から親など）には強参照カウントを増やさない Weak<T> を使うことで、循環参照を断ち切れます。",
      keyPoints: [
        "Rc::downgrade(&rc) で Weak<T>（弱参照）を作成でき、strong_count は増えず weak_count だけが増える",
        "強参照カウントが 0 になれば、弱参照が残っていてもデータは即座に解放される",
        "Weak::upgrade() は対象が生きていれば Some(Rc<T>)、解放済みなら None を返す",
        "木構造では『親 → 子は Rc（所有）』、『子 → 親は Weak（非所有）』と設計するのが基本",
      ],
      examples: [
        {
          title: "親子ノードを Rc と Weak で安全に相互参照する",
          description:
            "親は子を Rc で所有し、子は親を Weak で参照することで、親がドロップされても循環参照が起きないことを確認します。",
          code: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Node {
    name: &'static str,
    parent: RefCell<Weak<Node>>,
    children: RefCell<Vec<Rc<Node>>>,
}

fn main() {
    let leaf = Rc::new(Node {
        name: "leaf",
        parent: RefCell::new(Weak::new()),
        children: RefCell::new(vec![]),
    });

    {
        let branch = Rc::new(Node {
            name: "branch",
            parent: RefCell::new(Weak::new()),
            children: RefCell::new(vec![Rc::clone(&leaf)]),
        });
        *leaf.parent.borrow_mut() = Rc::downgrade(&branch);

        let parent_name = leaf.parent.borrow().upgrade().map(|p| p.name);
        println!("スコープ内の親: {:?} (子要素数={})", parent_name, branch.children.borrow().len());
        println!("branch strong={}, weak={}", Rc::strong_count(&branch), Rc::weak_count(&branch));
    }

    let parent_after = leaf.parent.borrow().upgrade().map(|p| p.name);
    println!("branch解放後の親: {:?}", parent_after);
}`,
          expectedOutput: `スコープ内の親: Some("branch") (子要素数=1)
branch strong=1, weak=1
branch解放後の親: None`,
          height: "400px",
        },
        {
          title: "Weak<T> をキャッシュ参照として使う",
          description:
            "所有者が生きている間だけキャッシュから参照を取得でき、解放後は自動的にキャッシュミス（None）になる例です。",
          code: `use std::rc::{Rc, Weak};

fn main() {
    let weak_cache: Weak<String>;

    {
        let resource = Rc::new(String::from("重いデータ"));
        weak_cache = Rc::downgrade(&resource);
        println!("生存中: {:?}", weak_cache.upgrade());
    }

    println!("解放後: {:?}", weak_cache.upgrade());
}`,
          expectedOutput: `生存中: Some("重いデータ")
解放後: None`,
          height: "240px",
        },
      ],
    },
  },
};
