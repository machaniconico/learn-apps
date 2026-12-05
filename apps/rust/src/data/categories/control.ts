import type { CategoryContent } from "../types";

export const controlCategory: CategoryContent = {
  id: "control",
  intro:
    "Rustの制御構文は「式（Expression）ベース」で設計されているのが大きな特徴です。ifやmatch、さらにはloopでさえ値を返すことができます。このカテゴリでは、条件分岐・繰り返し・パターンマッチ・式と文の違いを体系的に学びます。",
  overviewExamples: [
    {
      title: "if式とforループの組み合わせ",
      description:
        "1から5までの数値を走査し、if式で偶数・奇数のラベルを返して表示します。",
      code: `fn main() {
    for n in 1..=5 {
        let kind = if n % 2 == 0 { "偶数" } else { "奇数" };
        println!("{}: {}", n, kind);
    }
}`,
      expectedOutput: `1: 奇数
2: 偶数
3: 奇数
4: 偶数
5: 奇数`,
    },
    {
      title: "match式による分岐",
      description: "点数に応じて評価ランクを返すmatch式の例です。",
      code: `fn main() {
    let score = 85;
    let grade = match score {
        90..=100 => "A",
        75..=89 => "B",
        60..=74 => "C",
        _ => "D",
    };
    println!("スコア {} の評価: {}", score, grade);
}`,
      expectedOutput: `スコア 85 の評価: B`,
    },
  ],
  quiz: [
    {
      question: "Rustのif式で条件式を書く際のルールとして正しいものはどれですか？",
      options: [
        "条件式は必ず丸括弧()で囲まなければならない",
        "整数0はfalse、それ以外はtrueとして暗黙変換される",
        "条件式は必ずbool型でなければならず、丸括弧()は不要",
        "else節を省略してもlet x = if ... で値を返せる",
      ],
      answer: 2,
      explanation:
        "Rustは数値を暗黙にboolへ変換しません。条件式は必ずbool型である必要があり、丸括弧()は不要です。",
    },
    {
      question: "1から5まで（5を含む）を順に繰り返すforループのレンジ表記はどれですか？",
      options: ["1..5", "1..=5", "1...5", "range(1, 5)"],
      answer: 1,
      explanation:
        "1..5は終端の5を含まない（1, 2, 3, 4）半開区間です。5を含めるには1..=5（閉区間）を使います。",
    },
    {
      question: "Rustのmatch式に関する重要な特徴はどれですか？",
      options: [
        "すべてのケースを網羅しているかコンパイル時にチェックされる",
        "各アームの末尾に必ずbreakを書く必要がある",
        "整数型にしか使えない",
        "値を返すことはできない",
      ],
      answer: 0,
      explanation:
        "match式は網羅性チェック（exhaustiveness check）を行うため、分岐の漏れをコンパイル時に防げます。また、フォールスルーは起きないためbreakは不要です。",
    },
    {
      question: "loop式から値を返して変数に束縛するにはどの構文を使いますか？",
      options: [
        "return 値;",
        "break 値;",
        "yield 値;",
        "exit 値;",
      ],
      answer: 1,
      explanation:
        "Rustのloop式では「break 値;」と書くことで、ループを終了すると同時にその値をloop式全体の評価結果として返せます。",
    },
    {
      question: "次のブロック `{ let x = 3; x + 1; }` が評価する値は何ですか？",
      options: ["4", "3", "ユニット型 ()", "コンパイルエラー"],
      answer: 2,
      explanation:
        "末尾の「x + 1;」にセミコロンが付いているため文（Statement）になり、ブロックの評価結果はユニット型 () になります。4を返すにはセミコロンを付けずに「x + 1」と書きます。",
    },
  ],
  lessons: {
    "if-expressions": {
      id: "if-expressions",
      summaryTitle: "式として値を返すif・else if・else",
      summaryBody:
        "Rustのifは「文」ではなく「式」です。通常の条件分岐として使えるだけでなく、分岐の結果をそのまま変数に束縛できます。条件式は必ずbool型である必要があり、値を返す場合はifとelseの両方のブランチが同じ型を返す必要があります。",
      keyPoints: [
        "条件式は必ずbool型（数値の0/1などは暗黙変換されない）",
        "let x = if cond { a } else { b }; のように三項演算子の代わりとして使える",
        "値を返すif式では、すべての分岐（if / else if / else）の戻り値の型を一致させる必要がある",
        "条件式を囲む丸括弧()は不要（付けるとコンパイラが警告を出す）",
      ],
      examples: [
        {
          title: "if / else if / elseの基本分岐",
          description: "気温に応じて服装アドバイスを表示する基本的な条件分岐です。",
          code: `fn main() {
    let temp = 24;

    if temp >= 30 {
        println!("真夏日です。水分補給を忘れずに！");
    } else if temp >= 20 {
        println!("過ごしやすい気温です。");
    } else {
        println!("肌寒いです。上着があると安心です。");
    }
}`,
          expectedOutput: `過ごしやすい気温です。`,
        },
        {
          title: "if式で値を変数に束縛する",
          description: "条件に応じて値を返すif式を使い、料金を計算します。",
          code: `fn main() {
    let is_member = true;
    let price = if is_member { 800 } else { 1200 };
    let label = if is_member { "会員価格" } else { "通常価格" };

    println!("{}: {}円", label, price);
}`,
          expectedOutput: `会員価格: 800円`,
        },
      ],
    },
    "loop-while": {
      id: "loop-while",
      summaryTitle: "無限ループ・breakでの値返却・while",
      summaryBody:
        "Rustには条件なしで繰り返すloopと、条件が真の間繰り返すwhileがあります。特にloopはbreakに値を渡してループ全体から値を返せるのが特徴で、リトライ処理や探索処理でよく使われます。多重ループではループラベル（'outer: など）を使って外側のループを直接抜けられます。",
      keyPoints: [
        "loopはbreakが呼ばれるまで無限に繰り返す",
        "break 値; でloop式から値を返せる（continueで次の反復へスキップ）",
        "while 条件 { ... } は条件がtrueの間繰り返す",
        "'label: loop { ... break 'label; } でネストした外側ループを制御できる",
      ],
      examples: [
        {
          title: "loopとbreakによる値返却",
          description: "カウンタを増やしながら条件を満たした時点でloopから計算結果を返します。",
          code: `fn main() {
    let mut counter = 0;

    let result = loop {
        counter += 1;
        if counter == 5 {
            break counter * 10;
        }
    };

    println!("結果: {}", result);
}`,
          expectedOutput: `結果: 50`,
        },
        {
          title: "whileループとcontinueの活用",
          description: "カウントダウンするwhileループと、偶数をスキップする処理を確認します。",
          code: `fn main() {
    let mut n = 3;
    while n > 0 {
        println!("{}...", n);
        n -= 1;
    }
    println!("スタート！");

    let mut i = 0;
    let mut odd_sum = 0;
    while i < 6 {
        i += 1;
        if i % 2 == 0 {
            continue;
        }
        odd_sum += i;
    }
    println!("1〜6の奇数の合計: {}", odd_sum);
}`,
          expectedOutput: `3...
2...
1...
スタート！
1〜6の奇数の合計: 9`,
        },
      ],
    },
    "for-ranges": {
      id: "for-ranges",
      summaryTitle: "1..5・1..=5・イテレータ走査",
      summaryBody:
        "Rustで最も安全かつ頻繁に使われる繰り返しがforループです。配列やベクタの要素を順番に取り出すほか、レンジ（1..5や1..=5）を使った回数指定ループも簡潔に書けます。インデックスの範囲外アクセスが起きないため、whileよりforが推奨されます。",
      keyPoints: [
        "start..endはendを含まない半開区間、start..=endはendを含む閉区間",
        "(1..=3).rev() のようにrev()で逆順に走査できる",
        "配列やコレクションを直接for item in itemsで走査できる",
        ".iter().enumerate()を使うとインデックスと要素を同時に取得できる",
      ],
      examples: [
        {
          title: "レンジと逆順ループ（rev）",
          description: "半開区間・閉区間・rev()を使った繰り返し処理を確認します。",
          code: `fn main() {
    let mut sum = 0;
    for i in 1..=5 {
        sum += i;
    }
    println!("1から5の合計: {}", sum);

    print!("カウントダウン:");
    for n in (1..=3).rev() {
        print!(" {}", n);
    }
    println!();
}`,
          expectedOutput: `1から5の合計: 15
カウントダウン: 3 2 1`,
        },
        {
          title: "配列の走査とenumerate",
          description: "配列の要素をインデックス付きで取り出して表示します。",
          code: `fn main() {
    let languages = ["Rust", "Go", "TypeScript"];

    for (index, lang) in languages.iter().enumerate() {
        println!("{}. {}", index + 1, lang);
    }
}`,
          expectedOutput: `1. Rust
2. Go
3. TypeScript`,
        },
      ],
    },
    "match-basics": {
      id: "match-basics",
      summaryTitle: "網羅性チェック付きの強力なパターンマッチ",
      summaryBody:
        "match式は他言語のswitch文に似ていますが、はるかに強力です。複数の値（|）、範囲（..=）、ワイルドカード（_）などのパターンが使え、すべての可能性を網羅しているかをコンパイラが保証します。また式なので結果をそのまま変数に代入できます。",
      keyPoints: [
        "パターン => 処理 の形式（アーム）で分岐を記述する",
        "上から順に最初に一致したアームだけが実行され、フォールスルーは起きない",
        "すべてのケースを網羅しないとコンパイルエラーになる（残りは_で受けられる）",
        "1 | 2 で複数一致、1..=5 で範囲一致が書ける",
      ],
      examples: [
        {
          title: "値・複数パターン・範囲でのmatch",
          description: "HTTPステータスコードを分類してメッセージを表示します。",
          code: `fn main() {
    let statuses = [200, 301, 404, 500];

    for code in statuses {
        let message = match code {
            200 => "OK",
            301 | 302 => "リダイレクト",
            400..=499 => "クライアントエラー",
            500..=599 => "サーバーエラー",
            _ => "その他",
        };
        println!("{}: {}", code, message);
    }
}`,
          expectedOutput: `200: OK
301: リダイレクト
404: クライアントエラー
500: サーバーエラー`,
        },
        {
          title: "タプルとガード条件を使ったmatch",
          description: "タプルの値とifガードを組み合わせて座標の位置を判定します。",
          code: `fn main() {
    let point = (3, -2);

    let description = match point {
        (0, 0) => "原点",
        (x, 0) => {
            println!("X軸上: x={}", x);
            "X軸"
        }
        (x, y) if x > 0 && y < 0 => {
            println!("第4象限: ({}, {})", x, y);
            "第4象限"
        }
        _ => "その他の位置",
    };

    println!("判定: {}", description);
}`,
          expectedOutput: `第4象限: (3, -2)
判定: 第4象限`,
        },
      ],
    },
    "if-let-while-let": {
      id: "if-let-while-let",
      summaryTitle: "単一パターンの簡潔な分岐とループ",
      summaryBody:
        "match式は網羅性が強制されるため、特定の1パターンだけを処理したいときに「_ => ()」を書くのが冗長になることがあります。そんなときに便利なのがif letとwhile letです。Option型やResult型から値を取り出す場面で特に活躍します。",
      keyPoints: [
        "if let パターン = 値 { ... } で一致したときだけ処理を実行できる",
        "else節を付けて不一致時の処理を書くこともできる",
        "while let パターン = 値 { ... } はパターンに一致する間ループを続ける",
        "Vec::pop()のようにOptionを返す操作とwhile letの相性が非常に良い",
      ],
      examples: [
        {
          title: "if letでOptionの値を取り出す",
          description: "Someのときだけ値を取り出して表示し、Noneのときはelseで処理します。",
          code: `fn main() {
    let config_max: Option<u32> = Some(100);
    let empty_value: Option<u32> = None;

    if let Some(max) = config_max {
        println!("最大値が設定されています: {}", max);
    }

    if let Some(val) = empty_value {
        println!("値: {}", val);
    } else {
        println!("値は未設定です");
    }
}`,
          expectedOutput: `最大値が設定されています: 100
値は未設定です`,
        },
        {
          title: "while letでスタックから要素を取り出す",
          description: "Vec::pop()がSomeを返す間、末尾から順番に要素を取り出して処理します。",
          code: `fn main() {
    let mut stack = vec!["first", "second", "third"];

    while let Some(top) = stack.pop() {
        println!("取り出し: {}", top);
    }
    println!("スタックは空になりました");
}`,
          expectedOutput: `取り出し: third
取り出し: second
取り出し: first
スタックは空になりました`,
        },
      ],
    },
    "expressions-statements": {
      id: "expressions-statements",
      summaryTitle: "セミコロンの有無とブロックの戻り値",
      summaryBody:
        "Rustの文法を理解する上で最も重要な概念の1つが「文（Statement）」と「式（Expression）」の違いです。文は何らかの動作を行いますが値を返さず、式は評価されて値を返します。ブロック{}も式であり、末尾にセミコロンを付けないことでその値をブロック全体の結果として返せます。",
      keyPoints: [
        "let x = 5; のような変数束縛は「文」であり、値を返さない",
        "5 + 6 や関数呼び出し、{}ブロック、if、matchは「式」であり値を返す",
        "式の末尾にセミコロン「;」を付けると文に変わり、評価結果はユニット型 () になる",
        "ブロック式を使うと、一時変数のスコープを限定しながら計算結果を安全に束縛できる",
      ],
      examples: [
        {
          title: "ブロック式で計算結果を返す",
          description: "ブロック内の最後の式にセミコロンを付けないことで値を返します。",
          code: `fn main() {
    let total = {
        let price = 500;
        let quantity = 3;
        price * quantity
    };

    println!("合計金額: {}円", total);
}`,
          expectedOutput: `合計金額: 1500円`,
        },
        {
          title: "セミコロンの有無による型の違い",
          description: "セミコロンがない式は値を返し、セミコロンを付けるとユニット型()になることを確認します。",
          code: `fn main() {
    let value_expr = {
        let n = 10;
        n + 5
    };

    let unit_stmt = {
        let n = 10;
        let _ = n + 5;
    };

    println!("式の評価結果: {}", value_expr);
    println!("文の評価結果: {:?}", unit_stmt);
}`,
          expectedOutput: `式の評価結果: 15
文の評価結果: ()`,
        },
      ],
    },
  },
};
