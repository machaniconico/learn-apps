import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { DartEditor } from "@/components/dart-editor";

const DEFAULT_CODE = `// Dart FizzBuzz + リスト操作 + クラス

void main() {
  // FizzBuzz
  print('=== FizzBuzz (1-20) ===');
  for (int i = 1; i <= 20; i++) {
    if (i % 15 == 0) {
      print('FizzBuzz');
    } else if (i % 3 == 0) {
      print('Fizz');
    } else if (i % 5 == 0) {
      print('Buzz');
    } else {
      print(i);
    }
  }

  // リストの高階関数
  print('\\n=== リスト操作 ===');
  final numbers = List.generate(10, (i) => i + 1);
  final evenSquares = numbers
      .where((n) => n % 2 == 0)
      .map((n) => n * n)
      .toList();
  print('偶数の二乗: $evenSquares');

  final sum = numbers.reduce((a, b) => a + b);
  print('合計: $sum');

  // クラス
  print('\\n=== クラス ===');
  final people = [
    Person('太郎', 25),
    Person('花子', 30),
    Person('次郎', 22),
  ];

  people.sort((a, b) => a.age.compareTo(b.age));
  for (final p in people) {
    print('  \${p.name}（\${p.age}歳）');
  }

  // Null安全
  print('\\n=== Null安全 ===');
  String? maybeNull = null;
  final length = maybeNull?.length ?? 0;
  print('長さ: \$length（nullなら0）');
}

class Person {
  final String name;
  final int age;

  const Person(this.name, this.age);

  @override
  String toString() => '\$name(\$age歳)';
}
`;

const EXAMPLE = `void main() {
  final scores = [8, 3, 5];
  final doubled = scores.map((score) => score * 2);
  print(doubled.join(', '));
}
`;

const COLLECTION = `void main() {
  final counts = <String, int>{};
  for (final item in ['tea', 'cake', 'tea']) {
    counts.update(item, (count) => count + 1, ifAbsent: () => 1);
  }
  counts.forEach((item, count) => print('$item: $count'));
}
`;

const INPUT = `import 'dart:io';

void main() {
  final n = int.tryParse(stdin.readLineSync() ?? '');
  if (n != null) print(n * 2);
}
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "List の変換", code: EXAMPLE },
  { title: "Map で出現回数を数える", code: COLLECTION },
  { title: "stdin で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "点数を変換する", description: "各点数を 2 倍する処理を、二乗する処理に変更してください。", code: EXAMPLE, expectedOutput: "64, 9, 25" },
  { title: "2 回以上現れる商品", description: "2 回以上現れる商品だけを表示してください。", code: COLLECTION, expectedOutput: "tea: 2" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="dart" title="Dart フリースペース"
      description="List・Map・標準入力を使ったコードを試せます。" editor={DartEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
