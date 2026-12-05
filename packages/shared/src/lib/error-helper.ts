/**
 * Translate common compiler / runtime error messages into beginner-friendly
 * Japanese hints so learners know what to check first.
 */
interface ErrorRule {
  pattern: RegExp;
  hint: string;
  languages?: string[];
}

const ERROR_RULES: ErrorRule[] = [
  {
    pattern: /expected\s*[`'"]?;[`'"]?|missing\s+[`'"]?;[`'"]?|CS1002/i,
    hint: "行末のセミコロン「;」が抜けている可能性があります。エラー行とその1つ上の行を確認してみてください。",
  },
  {
    pattern: /unterminated (?:double quote )?string|unclosed string|EOL while scanning string|missing terminating ["']|SyntaxError.*string/i,
    hint: "文字列のクォート（\" または '）が閉じられていません。開きと閉じがペアになっているか確認してください。",
  },
  {
    pattern: /IndentationError|TabError|unexpected indent|expected an indented block/i,
    hint: "インデント（行頭のスペース）が揃っていません。if / for / def の次の行はスペース4つで揃えてみてください。",
    languages: ["python"],
  },
  {
    pattern: /invalid character|non-printable character|stray ['"]\\|illegal character|unknown start of token|\\u3000|\\u\{3000\}/i,
    hint: "全角スペースや全角の記号が混じっている可能性があります。「全角を半角に直す」ボタンを試してみてください。",
  },
  {
    pattern: /NameError|undeclared|not declared|undefined:|cannot find symbol|cannot find (?:value|function|macro|type)|Unresolved reference|CS0103|Undefined variable/i,
    hint: "変数名・関数名・型名のスペルミス、大文字・小文字の違い、または宣言・use 前に使っている可能性があります。",
  },
  {
    pattern: /SyntaxError|syntax error|parse error|unexpected token|expected\s+['"]?[)\]}]['"]?/i,
    hint: "構文エラーです。括弧 ( ) { } [ ] の対応や、カンマ・コロンの抜けがないか確認してみてください。",
  },
  {
    pattern: /TypeError|incompatible types|cannot convert|type mismatch|cannot use .* as .* value|CS0029/i,
    hint: "データの型（数値と文字列など）が一致していません。型変換が必要か確認してみてください。",
  },
  {
    pattern: /IndexError|IndexOutOfBounds|ArrayIndexOutOfBounds|index out of range|Segmentation fault/i,
    hint: "配列やリストの範囲外にアクセスしています。インデックスは 0 から始まり、最大は「要素数 - 1」です。",
  },
  {
    pattern: /ZeroDivisionError|division by zero|ArithmeticException.*\/ by zero|divide by zero/i,
    hint: "0 で割り算をしています。割る数が 0 にならないか確認してください。",
  },
  {
    pattern: /NullPointerException|NullReferenceException|nil pointer dereference|unexpectedly found nil/i,
    hint: "値が空（null / nil）のままプロパティやメソッドを呼び出しています。",
  },
  {
    pattern: /ModuleNotFoundError|No module named|cannot find package|imported and not used/i,
    hint: "インポート（import）の指定ミス、または使っていないパッケージがインポートされています。",
  },
  {
    pattern: /no such table/i,
    hint: "指定したテーブルが存在しません。テーブル名のスペルや大文字・小文字を確認してください。",
    languages: ["sql"],
  },
  {
    pattern: /no such column/i,
    hint: "指定したカラム（列）が存在しません。上のテーブル定義にある列名を確認してください。",
    languages: ["sql"],
  },
  {
    pattern: /near ".*": syntax error/i,
    hint: "SQLの構文エラーです。キーワードのスペル（SELECT / FROM / WHERE など）やカンマ・セミコロンを確認してください。",
    languages: ["sql"],
  },
  {
    pattern: /borrow of moved value|use of moved value/i,
    hint: "所有権が移動（ムーブ）した後の変数を使っています。参照（&）で借用するか、.clone() で複製してみてください。",
    languages: ["rust"],
  },
  {
    pattern: /cannot borrow .* as mutable more than once|also borrowed as immutable|also borrowed as mutable|E0499|E0502/i,
    hint: "同じ値に対する借用が重なっています。不変参照のスコープを終えてから可変参照を作るか、可変参照を同時に1つだけにしてみてください。",
    languages: ["rust"],
  },
  {
    pattern: /as it is not declared as mutable|cannot assign twice to immutable variable|E0384|E0596/i,
    hint: "不変（immutable）な変数を変更しようとしています。変数宣言に mut（例: let mut x = ...）を付けてみてください。",
    languages: ["rust"],
  },
  {
    pattern: /mismatched types/i,
    hint: "期待される型と実際の型が一致していません。i32 / f64 / String / &str などの型や、関数の戻り値型（セミコロンの有無）を確認してみてください。",
    languages: ["rust"],
  },
  {
    pattern: /missing lifetime specifier|does not live long enough/i,
    hint: "参照のライフタイム（有効期間）が不足しています。参照が元の値より長生きしていないか、ライフタイム注釈 'a が必要か確認してみてください。",
    languages: ["rust"],
  },
  {
    pattern: /タイムアウト|timed? ?out/i,
    hint: "処理が時間内に終わりませんでした。while ループなどの終了条件（無限ループ）を確認してみてください。",
  },
];

export function explainError(errorText: string, language?: string): string[] {
  if (!errorText || !errorText.trim()) return [];
  const hints: string[] = [];
  // Evaluate language-specific rules before generic rules so targeted hints are not crowded out.
  const orderedRules = language
    ? [
        ...ERROR_RULES.filter((r) => r.languages?.includes(language)),
        ...ERROR_RULES.filter((r) => !r.languages),
      ]
    : ERROR_RULES.filter((r) => !r.languages);

  for (const rule of orderedRules) {
    if (rule.pattern.test(errorText)) {
      if (!hints.includes(rule.hint)) {
        hints.push(rule.hint);
      }
      if (hints.length >= 2) break;
    }
  }
  return hints;
}
