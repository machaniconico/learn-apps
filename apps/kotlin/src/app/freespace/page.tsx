import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { KotlinEditor } from "@/components/kotlin-editor";

const DEFAULT_CODE = `// Kotlin FizzBuzz + コレクション操作 + data class

// FizzBuzz
println("=== FizzBuzz (1-20) ===")
for (i in 1..20) {
    when {
        i % 15 == 0 -> print("FizzBuzz ")
        i % 3 == 0  -> print("Fizz ")
        i % 5 == 0  -> print("Buzz ")
        else        -> print("\$i ")
    }
}
println()

// コレクション高階関数
println("\\n=== コレクション操作 ===")
val numbers = (1..10).toList()
val result = numbers
    .filter { it % 2 == 0 }
    .map { it * it }
println("偶数の二乗: \$result")

val sum = numbers.fold(0) { acc, n -> acc + n }
println("合計: \$sum")

// data class
println("\\n=== data class ===")
data class Person(val name: String, val age: Int)

val people = listOf(
    Person("太郎", 25),
    Person("花子", 30),
    Person("次郎", 22)
)

val sorted = people.sortedBy { it.age }
sorted.forEach { println("  \${it.name}: \${it.age}歳") }

val oldest = people.maxByOrNull { it.age }
println("最年長: \${oldest?.name}")

// null安全
println("\\n=== Null安全 ===")
val maybeNull: String? = null
val length = maybeNull?.length ?: 0
println("長さ: \$length（nullなら0）")
`;

const EXAMPLE = `fun main() {
    val scores = listOf(8, 3, 5)
    println(scores.map { it * 2 }.joinToString(", "))
}
`;

const COLLECTION = `data class Product(val name: String, val count: Int)

fun main() {
    val stock = listOf(Product("tea", 3), Product("cake", 1))
    for (item in stock) println("\${item.name}: \${item.count}")
}
`;

const INPUT = `fun main() {
    val number = readLine()?.toIntOrNull() ?: return
    println(number * 2)
}
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "コレクションを変換する", code: EXAMPLE },
  { title: "データクラスで在庫を管理", code: COLLECTION },
  { title: "readLine で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "点数の二乗", description: "各点数を 2 倍する処理を、二乗する処理に変更してください。", code: EXAMPLE, expectedOutput: "64, 9, 25" },
  { title: "在庫を絞り込む", description: "在庫が 2 個以上ある商品だけを表示してください。", code: COLLECTION, expectedOutput: "tea: 3" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="kotlin" title="Kotlin フリースペース"
      description="コレクション・データクラス・Null 安全な入力を試せます。" editor={KotlinEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
