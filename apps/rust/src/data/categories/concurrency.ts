import type { CategoryContent } from "../types";

export const concurrencyCategory: CategoryContent = {
  id: "concurrency",
  intro:
    "Rustの並行プログラミングは「Fearless Concurrency（恐れることのない並行性）」と呼ばれます。所有権と型システムにより、データ競合や不正な共有をコンパイル時に防ぎながら、スレッド・チャネル・Mutex・そしてasync/awaitによる高性能な非同期処理を安全に記述できます。",
  overviewExamples: [
    {
      title: "スレッド並列集計とチャネル通信の全体像",
      description:
        "複数スレッドで計算を分担し、mpscチャネルで安全に結果を集約するRustの代表的な並行パターンです。",
      code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    let ranges = vec![(1, 5), (6, 10), (11, 15)];

    for (start, end) in ranges {
        let tx_clone = tx.clone();
        thread::spawn(move || {
            let partial: i32 = (start..=end).sum();
            tx_clone.send((start, end, partial)).unwrap();
        });
    }
    drop(tx); // 元の送信側を閉じてイテレータの終了条件を作る

    let mut results: Vec<(i32, i32, i32)> = rx.iter().collect();
    results.sort_by_key(|&(start, _, _)| start);

    let mut total = 0;
    for (start, end, partial) in results {
        println!("{}..={} => {}", start, end, partial);
        total += partial;
    }
    println!("合計: {}", total);
}`,
      expectedOutput: `1..=5 => 15
6..=10 => 40
11..=15 => 65
合計: 120`,
    },
    {
      title: "Arc<Mutex<T>> による共有状態の安全な更新",
      description:
        "複数スレッドから同じデータを更新する場合は、参照カウントのArcと排他制御のMutexを組み合わせます。",
      code: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = Vec::new();

    for _ in 0..4 {
        let counter_ref = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            for _ in 0..25 {
                let mut num = counter_ref.lock().unwrap();
                *num += 1;
            }
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("最終カウント: {}", *counter.lock().unwrap());
}`,
      expectedOutput: `最終カウント: 100`,
    },
  ],
  quiz: [
    {
      question: "std::thread::spawn に渡すクロージャで周囲の変数の所有権を移すために必要なキーワードはどれですか？",
      options: ["async", "move", "static", "unsafe"],
      answer: 1,
      explanation:
        "新しく生成されたスレッドは親スレッドのスコープより長く生きる可能性があるため、moveクロージャを使って変数の所有権をスレッドへ移動させる必要があります。",
    },
    {
      question: "複数スレッドで同じ値を共有しながら可変に更新したいとき、標準ライブラリで最も一般的な型の組み合わせはどれですか？",
      options: ["Rc<RefCell<T>>", "Box<Mutex<T>>", "Arc<Mutex<T>>", "Rc<Mutex<T>>"],
      answer: 2,
      explanation:
        "Rcはスレッド安全（Send/Sync）ではないためスレッド間で共有できません。アトミック参照カウントのArc<T>と排他ロックのMutex<T>を組み合わせたArc<Mutex<T>>を使います。",
    },
    {
      question: "SendトレイトとSyncトレイトの意味の組み合わせとして正しいものはどれですか？",
      options: [
        "Sendは所有権を別スレッドへ移動可能、Syncは不変参照(&T)を複数スレッドで共有可能",
        "Sendはネットワーク送信可能、Syncは同期I/Oのみ可能",
        "Sendは可変参照を複数スレッドで共有可能、Syncは所有権の移動が可能",
        "どちらもasync関数でのみ使われるマーカーである",
      ],
      answer: 0,
      explanation:
        "T: Send は値そのものを別スレッドへ安全にムーブできることを示し、T: Sync は &T がSendであること（複数スレッドから同時に不変参照できること）を保証します。",
    },
    {
      question: "Rustの async fn を呼び出した直後の挙動として正しいものはどれですか？",
      options: [
        "呼び出した瞬間にOSスレッドが1つ生成されて即座に実行が始まる",
        "Futureを返すだけで、.awaitやランタイムによるpollが呼ばれるまで処理は進まない",
        "自動的にTokioランタイムが起動してバックグラウンド実行される",
        "関数内のコードが同期的に最後まで実行され、結果だけがFutureに包まれる",
      ],
      answer: 1,
      explanation:
        "RustのFutureは遅延評価（Lazy）です。async fnを呼ぶと状態機械であるFutureが返るだけで、.awaitしたりエグゼキュータがpollしたりして初めて実行されます。",
    },
    {
      question: "std::sync::mpsc::channel() で受信側のイテレータ（for msg in rx）が終了する条件はどれですか？",
      options: [
        "最初のメッセージを1件受信したとき",
        "1秒間メッセージが届かなかったとき",
        "すべてのSender（クローンを含む）がドロップされたとき",
        "rx.close()を明示的に呼び出したとき",
      ],
      answer: 2,
      explanation:
        "mpscチャネルは対応するすべてのSenderがドロップされると閉じられ、受信側イテレータは残りのメッセージを処理し終えた後に自動で終了します。",
    },
  ],
  lessons: {
    "threads-spawn": {
      id: "threads-spawn",
      summaryTitle: "OSスレッドの生成とjoinによる待機",
      summaryBody:
        "Rustの標準ライブラリは1:1モデル（OSスレッド）を提供します。std::thread::spawnで新しいスレッドを起動し、返されるJoinHandleのjoin()を呼ぶことでスレッドの完了と戻り値を安全に受け取れます。",
      keyPoints: [
        "thread::spawn(|| { ... }) は JoinHandle<T> を返し、join() で Result<T, Box<dyn Any + Send>> を取得できる",
        "メインスレッドが終了すると、joinしていない子スレッドは途中でも強制終了される",
        "外部変数をスレッド内で使うときは move || で所有権をスレッドへ移す必要がある",
        "std::thread::scope を使うと、スコープ内の参照を 'static 制約なしで安全に借用できる",
      ],
      notes: [
        {
          title: "なぜ move クロージャが必要なのか",
          body: "thread::spawnのクロージャには 'static ライフタイム境界が課されています。親スレッドのローカル変数への参照をそのまま渡すと、親スレッドが先に変数を破棄してダングリング参照になる危険があるため、コンパイラは move による所有権移動を求めます。",
          bullets: [
            "所有権を渡したくない場合は std::thread::scope を検討する",
            "複数スレッドで読み取り専用データを共有したい場合は Arc<T> を使う",
          ],
        },
      ],
      examples: [
        {
          title: "thread::spawn と move・joinによる結果取得",
          description:
            "Vecの所有権を別スレッドへmoveして計算し、join()で計算結果を受け取ります。",
          code: `use std::thread;

fn main() {
    let numbers = vec![10, 20, 30, 40];

    let handle = thread::spawn(move || {
        let sum: i32 = numbers.iter().sum();
        let count = numbers.len();
        (sum, count)
    });

    // numbers はスレッドへムーブ済みのためここでは使えない
    let (sum, count) = handle.join().unwrap();
    println!("要素数: {}, 合計: {}", count, sum);
}`,
          expectedOutput: `要素数: 4, 合計: 100`,
        },
        {
          title: "std::thread::scope による安全な借用スレッド",
          description:
            "Rust 1.63で安定化された thread::scope を使うと、Arcなしでローカル変数の不変参照を複数スレッドから安全に読み取れます。",
          code: `use std::thread;

fn main() {
    let data = vec![2, 4, 6, 8, 10, 12];
    let (left, right) = data.split_at(data.len() / 2);

    let (sum_left, sum_right) = thread::scope(|s| {
        let h1 = s.spawn(|| left.iter().sum::<i32>());
        let h2 = s.spawn(|| right.iter().sum::<i32>());
        (h1.join().unwrap(), h2.join().unwrap())
    });

    println!("前半合計: {}", sum_left);
    println!("後半合計: {}", sum_right);
    println!("元データ長: {}", data.len());
}`,
          expectedOutput: `前半合計: 12
後半合計: 30
元データ長: 6`,
        },
      ],
    },
    "channels-mpsc": {
      id: "channels-mpsc",
      summaryTitle: "メッセージパッシングによるスレッド間通信",
      summaryBody:
        "「メモリを共有して通信するのではなく、通信してメモリを共有せよ」という設計を支えるのが std::sync::mpsc（Multiple Producer, Single Consumer）チャネルです。値の所有権ごと別スレッドへ安全に受け渡せます。",
      keyPoints: [
        "mpsc::channel() は送信端 Sender<T> と受信端 Receiver<T> のタプルを返す",
        "tx.send(val) は val の所有権をチャネルへムーブするため、送信後に誤って再利用できない",
        "tx.clone() で送信端を複製すれば複数スレッドから1つの受信端へ送信できる",
        "sync_channel(bound) を使うとバッファサイズ上限つきのバックプレッシャー制御ができる",
      ],
      notes: [
        {
          title: "元のSenderのドロップ忘れに注意",
          body: "tx.clone() を各ワーカースレッドに渡したあと、メインスレッドに残った元の tx を drop(tx) しないと、すべてのワーカーが終了しても rx.iter() が永久に待機し続けてデッドロックします。",
        },
      ],
      examples: [
        {
          title: "複数プロデューサからのメッセージ収集",
          description:
            "複数のワーカースレッドがtxのクローンを通じて処理結果を送り、メインスレッドでまとめて受け取ります。",
          code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    for id in 1..=3 {
        let worker_tx = tx.clone();
        thread::spawn(move || {
            let msg = format!("worker-{}: {}^2 = {}", id, id, id * id);
            worker_tx.send((id, msg)).unwrap();
        });
    }
    drop(tx);

    let mut received: Vec<(i32, String)> = rx.iter().collect();
    received.sort_by_key(|(id, _)| *id);

    for (_, msg) in received {
        println!("{}", msg);
    }
}`,
          expectedOutput: `worker-1: 1^2 = 1
worker-2: 2^2 = 4
worker-3: 3^2 = 9`,
        },
        {
          title: "sync_channelによる有界バッファとパイプライン処理",
          description:
            "バッファ上限つきの sync_channel を使い、ステージ1（生成）からステージ2（変換）へデータを流します。",
          code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx1, rx1) = mpsc::sync_channel::<i32>(2);
    let (tx2, rx2) = mpsc::sync_channel::<String>(2);

    let producer = thread::spawn(move || {
        for n in 1..=4 {
            tx1.send(n).unwrap();
        }
    });

    let transformer = thread::spawn(move || {
        for n in rx1 {
            tx2.send(format!("item#{} => {}", n, n * 10)).unwrap();
        }
    });

    for line in rx2 {
        println!("{}", line);
    }

    producer.join().unwrap();
    transformer.join().unwrap();
}`,
          expectedOutput: `item#1 => 10
item#2 => 20
item#3 => 30
item#4 => 40`,
        },
      ],
    },
    "mutex-arc": {
      id: "mutex-arc",
      summaryTitle: "Mutex・RwLockとArcによる安全な状態共有",
      summaryBody:
        "複数スレッドが同じ状態を読み書きする場合、RustではMutex<T>やRwLock<T>がデータそのものを内包します。ロックを取得したMutexGuard経由でしか内部データへアクセスできないため、ロック忘れをコンパイル時に防げます。",
      keyPoints: [
        "Mutex<T> は内部可変性を提供し、lock() で MutexGuard<T> を取得してアクセスする",
        "MutexGuard はスコープを抜けると Drop により自動アンロックされる（RAII）",
        "複数スレッドでMutexを所有するには Arc<Mutex<T>> でラップする",
        "読み取りが多く書き込みが少ない場合は RwLock<T> を使うと複数リーダーが並列実行できる",
      ],
      notes: [
        {
          title: "デッドロックを避ける基本ルール",
          body: "Rustの型システムはデータ競合を防ぎますが、デッドロックまでは防げません。実務では以下のルールを守ります。",
          bullets: [
            "ロック保持時間（MutexGuardの生存期間）を最小限にし、不要になったらすぐスコープを閉じるか drop(guard) する",
            "複数のMutexを同時にロックする場合は、すべてのスレッドで必ず同じ順序でロックを取得する",
            "ロックを保持したままチャネルのブロッキング受信や重いI/Oを行わない",
          ],
        },
      ],
      examples: [
        {
          title: "Arc<Mutex<Vec<T>>> による共有ログの集約",
          description:
            "複数スレッドから同じVecに安全に要素を追加し、ロックのスコープを最小限に保ちます。",
          code: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let logs = Arc::new(Mutex::new(Vec::new()));
    let mut handles = Vec::new();

    for worker in 1..=3 {
        let logs_ref = Arc::clone(&logs);
        handles.push(thread::spawn(move || {
            let computed = worker * 100;
            // ロックはpushの瞬間だけ保持する
            {
                let mut guard = logs_ref.lock().unwrap();
                guard.push((worker, computed));
            }
        }));
    }

    for h in handles {
        h.join().unwrap();
    }

    let mut final_logs = logs.lock().unwrap();
    final_logs.sort_by_key(|(w, _)| *w);
    for (w, val) in final_logs.iter() {
        println!("worker {}: {}", w, val);
    }
}`,
          expectedOutput: `worker 1: 100
worker 2: 200
worker 3: 300`,
        },
        {
          title: "RwLock<T> による読み取り並列と排他書き込み",
          description:
            "設定値など読み取り中心の共有データでは RwLock を使うことで複数スレッドの同時読み取りを許可できます。",
          code: `use std::sync::{Arc, RwLock};
use std::thread;

fn main() {
    let config = Arc::new(RwLock::new(String::from("v1")));

    // 書き込みロックで更新
    {
        let mut w = config.write().unwrap();
        *w = String::from("v2");
    }

    // 複数スレッドから同時に読み取り
    let mut handles = Vec::new();
    for id in 1..=3 {
        let cfg = Arc::clone(&config);
        handles.push(thread::spawn(move || {
            let r = cfg.read().unwrap();
            (id, r.clone())
        }));
    }

    for h in handles {
        let (id, ver) = h.join().unwrap();
        println!("reader {} saw {}", id, ver);
    }
}`,
          expectedOutput: `reader 1 saw v2
reader 2 saw v2
reader 3 saw v2`,
        },
      ],
    },
    "send-sync": {
      id: "send-sync",
      summaryTitle: "SendとSyncによる型レベルのスレッド安全保証",
      summaryBody:
        "SendとSyncはメソッドを持たないマーカートレイト（自動トレイト）です。すべてのフィールドがSend/Syncであれば構造体にも自動実装され、スレッド安全でない型（RcやRefCellなど）を誤ってスレッド間共有するとコンパイルエラーになります。",
      keyPoints: [
        "T: Send — T型の値の所有権を別スレッドへ安全にムーブできる",
        "T: Sync — &T が Send である（複数スレッドから同時に不変参照できる）",
        "Rc<T> は非アトミックな参照カウントのため !Send かつ !Sync",
        "Cell<T> / RefCell<T> は Send だが !Sync（複数スレッドから同時借用すると競合するため）",
      ],
      notes: [
        {
          title: "コンパイル時に Send / Sync を検証するテクニック",
          body: "ライブラリやドメインモデルを設計する際、意図せず !Send なフィールドが混入していないかを確認するために、トレイト境界を持つヘルパー関数で静的アサーションを書くのが実務の定番です。",
          codeSnippet: {
            label: "静的チェックの定番パターン",
            code: `fn assert_send_sync<T: Send + Sync>() {}

// コンパイル時に検証される（Rcなどを含むと即エラー）
// assert_send_sync::<AppState>();`,
          },
        },
      ],
      examples: [
        {
          title: "Send / Sync のコンパイル時チェック",
          description:
            "標準型と独自構造体が Send や Sync を満たしているかをジェネリック関数のトレイト境界で検証します。",
          code: `use std::sync::{Arc, Mutex};

#[allow(dead_code)]
#[derive(Debug)]
struct Task {
    id: u32,
    name: String,
}

fn require_send<T: Send>(_: &T) {}
fn require_sync<T: Sync>(_: &T) {}

fn main() {
    let task = Task {
        id: 1,
        name: String::from("index-build"),
    };
    let shared = Arc::new(Mutex::new(task));

    require_send(&shared);
    require_sync(&shared);

    println!("Arc<Mutex<Task>> は Send + Sync を満たします");
    println!("保持タスク: {:?}", shared.lock().unwrap());
}`,
          expectedOutput: `Arc<Mutex<Task>> は Send + Sync を満たします
保持タスク: Task { id: 1, name: "index-build" }`,
        },
        {
          title: "Atomic型（Send + Sync）によるロックフリーカウンタ",
          description:
            "AtomicUsize はMutexなしでスレッド安全な操作ができるため、Send と Sync の両方を実装しています。",
          code: `use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::Arc;
use std::thread;

fn main() {
    let hits = Arc::new(AtomicUsize::new(0));
    let mut handles = Vec::new();

    for _ in 0..5 {
        let h = Arc::clone(&hits);
        handles.push(thread::spawn(move || {
            for _ in 0..20 {
                h.fetch_add(1, Ordering::Relaxed);
            }
        }));
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("総ヒット数: {}", hits.load(Ordering::SeqCst));
}`,
          expectedOutput: `総ヒット数: 100`,
        },
      ],
    },
    "async-await": {
      id: "async-await",
      summaryTitle: "Futureトレイトとasync/awaitの内部構造",
      summaryBody:
        "Rustの非同期処理はFutureトレイトを基盤としています。async fnやasyncブロックはコンパイラによって効率的な状態機械に変換され、ランタイム（エグゼキュータ）がpoll()を呼ぶことで進行します。",
      keyPoints: [
        "Future::poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output> が非同期処理の核",
        "Poll::Pending を返すと実行を一時停止し、準備ができたら Waker で再スケジュールする",
        "async fn は impl Future<Output = T> を返す構文糖衣であり、.await で完了を待つ",
        "標準ライブラリにはランタイム本体は含まれず、Tokioやsmolなどの外部クレートを選んで使う",
      ],
      notes: [
        {
          title: "なぜPin<&mut Self>が必要なのか",
          body: "asyncブロック内でローカル変数への参照を .await をまたいで保持すると、生成される状態機械は自己参照構造体になります。メモリ上で移動すると内部ポインタが無効になるため、Pinによって移動しないことを型レベルで保証します。",
        },
      ],
      examples: [
        {
          title: "std::future::Future を手動実装して理解する",
          description:
            "標準ライブラリだけで最小のFutureとシンプルな同期エグゼキュータ（block_on）を実装し、poll()の仕組みを確認します。",
          code: `use std::future::Future;
use std::pin::Pin;
use std::task::{Context, Poll, RawWaker, RawWakerVTable, Waker};

struct Countdown {
    remaining: u32,
}

impl Future for Countdown {
    type Output = &'static str;

    fn poll(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output> {
        if self.remaining == 0 {
            Poll::Ready("完了!")
        } else {
            println!("残りステップ: {}", self.remaining);
            self.remaining -= 1;
            cx.waker().wake_by_ref();
            Poll::Pending
        }
    }
}

fn noop_waker() -> Waker {
    unsafe fn clone(_: *const ()) -> RawWaker { RawWaker::new(std::ptr::null(), &VTABLE) }
    unsafe fn wake(_: *const ()) {}
    unsafe fn wake_by_ref(_: *const ()) {}
    unsafe fn drop(_: *const ()) {}
    static VTABLE: RawWakerVTable = RawWakerVTable::new(clone, wake, wake_by_ref, drop);
    unsafe { Waker::from_raw(RawWaker::new(std::ptr::null(), &VTABLE)) }
}

fn block_on<F: Future>(mut fut: F) -> F::Output {
    let waker = noop_waker();
    let mut cx = Context::from_waker(&waker);
    let mut fut = unsafe { Pin::new_unchecked(&mut fut) };
    loop {
        if let Poll::Ready(val) = fut.as_mut().poll(&mut cx) {
            return val;
        }
    }
}

fn main() {
    let result = block_on(Countdown { remaining: 3 });
    println!("結果: {}", result);
}`,
          expectedOutput: `残りステップ: 3
残りステップ: 2
残りステップ: 1
結果: 完了!`,
        },
        {
          title: "async fn と .await を最小エグゼキュータで実行する",
          description:
            "async fn が返すFuture同士を .await で連結し、標準ライブラリのみで実行します。",
          code: `use std::future::Future;
use std::pin::Pin;
use std::task::{Context, Poll, RawWaker, RawWakerVTable, Waker};

async fn fetch_price(item: &str) -> u32 {
    match item {
        "coffee" => 450,
        "cake" => 600,
        _ => 0,
    }
}

async fn calc_total() -> u32 {
    let a = fetch_price("coffee").await;
    let b = fetch_price("cake").await;
    a + b
}

fn block_on<F: Future>(mut fut: F) -> F::Output {
    unsafe fn clone(_: *const ()) -> RawWaker { RawWaker::new(std::ptr::null(), &VT) }
    unsafe fn noop(_: *const ()) {}
    static VT: RawWakerVTable = RawWakerVTable::new(clone, noop, noop, noop);
    let waker = unsafe { Waker::from_raw(RawWaker::new(std::ptr::null(), &VT)) };
    let mut cx = Context::from_waker(&waker);
    let mut fut = unsafe { Pin::new_unchecked(&mut fut) };
    loop {
        if let Poll::Ready(v) = fut.as_mut().poll(&mut cx) {
            return v;
        }
    }
}

fn main() {
    let total = block_on(calc_total());
    println!("合計金額: {}円", total);
}`,
          expectedOutput: `合計金額: 1050円`,
        },
      ],
    },
    "tokio-basics": {
      id: "tokio-basics",
      summaryTitle: "Tokioランタイムと非同期タスクの実践パターン",
      summaryBody:
        "TokioはRustのデファクトスタンダードな非同期ランタイムです。ワークスティーリング型マルチスレッドエグゼキュータ、非同期I/O、タイマー、tokio::spawn、tokio::join!、tokio::select! などを包括的に提供します。",
      keyPoints: [
        "#[tokio::main] マクロで main 関数を非同期ランタイムのエントリポイントにできる",
        "tokio::spawn は軽量な非同期タスクをバックグラウンドで並行実行する（'static + Send が必要）",
        "tokio::join! は複数のFutureを同時進行させてすべての完了を待つ",
        "tokio::select! は複数のFutureのうち最初に完了したブランチを採用し、タイムアウトやキャンセルに使う",
      ],
      notes: [
        {
          title: "実務でのTokioコード例（Cargo.toml に tokio を追加して利用）",
          body: "実際のプロジェクトでは Cargo.toml に `tokio = { version = \"1\", features = [\"full\"] }` を追加し、tokio::spawn や tokio::select! で多数のI/Oタスクを効率よくさばきます。",
          codeSnippet: {
            label: "Tokioによる並行タスクとタイムアウト（実務コード）",
            code: `use tokio::time::{sleep, timeout, Duration};

async fn fetch_user(id: u32) -> String {
    sleep(Duration::from_millis(50)).await;
    format!("User({})", id)
}

#[tokio::main]
async fn main() {
    // 並行実行（join!）
    let (u1, u2) = tokio::join!(fetch_user(1), fetch_user(2));
    println!("{}, {}", u1, u2);

    // バックグラウンドタスク（spawn）
    let handle = tokio::spawn(async { fetch_user(3).await });
    println!("{}", handle.await.unwrap());

    // タイムアウト付き実行
    match timeout(Duration::from_millis(100), fetch_user(4)).await {
        Ok(u) => println!("取得成功: {}", u),
        Err(_) => println!("タイムアウト"),
    }
}`,
          },
        },
        {
          title: "ブロッキング処理をTokioスレッド上で直接呼ばない",
          body: "CPU負荷の高い計算や同期的な std::fs / std::thread::sleep をTokioのワーカースレッド上で直接実行すると、同じスレッド上の他タスクがすべて止まります。重い同期処理は tokio::task::spawn_blocking に逃がすのが鉄則です。",
        },
      ],
      examples: [
        {
          title: "協調的タスクスケジューラ（Tokioの動作モデルをstdで再現）",
          description:
            "複数のFutureを1つのイベントループで交互にpollする協調的マルチタスクの仕組みを標準ライブラリのみで再現します。",
          code: `use std::collections::VecDeque;
use std::future::Future;
use std::pin::Pin;
use std::task::{Context, Poll, RawWaker, RawWakerVTable, Waker};

struct YieldTask {
    name: &'static str,
    steps: u32,
}

impl Future for YieldTask {
    type Output = ();

    fn poll(mut self: Pin<&mut Self>, _cx: &mut Context<'_>) -> Poll<()> {
        if self.steps == 0 {
            println!("[{}] 完了", self.name);
            Poll::Ready(())
        } else {
            println!("[{}] 処理ステップ (残り{})", self.name, self.steps);
            self.steps -= 1;
            Poll::Pending
        }
    }
}

fn run_queue(mut queue: VecDeque<Pin<Box<dyn Future<Output = ()>>>>) {
    unsafe fn clone(_: *const ()) -> RawWaker { RawWaker::new(std::ptr::null(), &VT) }
    unsafe fn noop(_: *const ()) {}
    static VT: RawWakerVTable = RawWakerVTable::new(clone, noop, noop, noop);
    let waker = unsafe { Waker::from_raw(RawWaker::new(std::ptr::null(), &VT)) };
    let mut cx = Context::from_waker(&waker);

    while let Some(mut task) = queue.pop_front() {
        if task.as_mut().poll(&mut cx).is_pending() {
            queue.push_back(task);
        }
    }
}

fn main() {
    let mut queue: VecDeque<Pin<Box<dyn Future<Output = ()>>>> = VecDeque::new();
    queue.push_back(Box::pin(YieldTask { name: "TaskA", steps: 2 }));
    queue.push_back(Box::pin(YieldTask { name: "TaskB", steps: 1 }));
    run_queue(queue);
}`,
          expectedOutput: `[TaskA] 処理ステップ (残り2)
[TaskB] 処理ステップ (残り1)
[TaskA] 処理ステップ (残り1)
[TaskB] 完了
[TaskA] 完了`,
        },
        {
          title: "select!相当の「先着優先」パターンをstdチャネルで表現",
          description:
            "複数の非同期イベントから最初に届いた結果を処理する select! の考え方を、標準ライブラリのチャネルとタイムアウトで体験します。",
          code: `use std::sync::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    let (tx, rx) = mpsc::channel();

    let fast_tx = tx.clone();
    thread::spawn(move || {
        fast_tx.send("fast-cache-hit").unwrap();
    });

    // タイムアウト付きで先着メッセージを受信
    match rx.recv_timeout(Duration::from_millis(500)) {
        Ok(msg) => println!("先着レスポンス: {}", msg),
        Err(_) => println!("タイムアウト"),
    }
}`,
          expectedOutput: `先着レスポンス: fast-cache-hit`,
        },
      ],
    },
  },
};
