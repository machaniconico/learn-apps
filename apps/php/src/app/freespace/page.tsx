import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { PhpEditor } from "@/components/php-editor";

const DEFAULT_CODE = `<?php
// PHP FizzBuzz + 配列操作 + クラス

// FizzBuzz
echo "=== FizzBuzz (1-20) ===\\n";
for ($i = 1; $i <= 20; $i++) {
    echo match(true) {
        $i % 15 === 0 => "FizzBuzz",
        $i % 3 === 0  => "Fizz",
        $i % 5 === 0  => "Buzz",
        default        => $i,
    } . " ";
}
echo "\\n";

// 配列の高階関数
echo "\\n=== 配列操作 ===\\n";
$numbers = range(1, 10);
$result = array_map(
    fn($n) => $n * $n,
    array_filter($numbers, fn($n) => $n % 2 === 0)
);
echo "偶数の二乗: " . implode(", ", $result) . "\\n";

$sum = array_reduce($numbers, fn($carry, $n) => $carry + $n, 0);
echo "合計: {$sum}\\n";

// クラス
echo "\\n=== クラス ===\\n";
readonly class Person {
    public function __construct(
        public string $name,
        public int $age,
    ) {}
    public function __toString(): string {
        return "{$this->name}({$this->age}歳)";
    }
}

$people = [
    new Person("太郎", 25),
    new Person("花子", 30),
    new Person("次郎", 22),
];

usort($people, fn($a, $b) => $a->age <=> $b->age);
foreach ($people as $p) {
    echo "  {$p}\\n";
}

// Null合体演算子
echo "\\n=== Null安全 ===\\n";
$maybeNull = null;
$length = strlen($maybeNull ?? "");
echo "長さ: {$length}（nullなら0）\\n";
`;

const EXAMPLE = `<?php
$scores = [8, 3, 5];
$doubled = array_map(function ($score) { return $score * 2; }, $scores);
echo implode(', ', $doubled), PHP_EOL;
`;

const COLLECTION = `<?php
$stock = ['tea' => 3, 'cake' => 1];
foreach ($stock as $item => $count) {
    echo "$item: $count", PHP_EOL;
}
`;

const INPUT = `<?php
$line = fgets(STDIN);
if ($line !== false) {
    echo (int) trim($line) * 2, PHP_EOL;
}
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "配列の変換", code: EXAMPLE },
  { title: "連想配列で在庫を管理", code: COLLECTION },
  { title: "fgets で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "点数の二乗", description: "各点数を 2 倍する処理を、二乗する処理に変更してください。", code: EXAMPLE, expectedOutput: "64, 9, 25" },
  { title: "在庫を絞り込む", description: "在庫が 2 個以上ある商品だけを表示してください。", code: COLLECTION, expectedOutput: "tea: 3" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="php" title="PHP フリースペース"
      description="配列・連想配列・標準入力を試せます。" editor={PhpEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
