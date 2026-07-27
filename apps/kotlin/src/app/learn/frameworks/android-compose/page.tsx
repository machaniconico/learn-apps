import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { KotlinEditor } from "@/components/kotlin-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function AndroidComposePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-purple-400 text-sm font-semibold">フレームワーク入門 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">AndroidとJetpack Compose</h1>
        <p className="text-gray-400">KotlinがAndroid公式言語である背景と、Composeの宣言的UIを学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">KotlinとAndroidの関係</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Googleは2017年のGoogle I/OでKotlinをAndroidの公式開発言語として発表し、2019年には
          「Kotlin First」の方針を掲げてAndroid開発における第一言語に位置づけました。
          Jetpack ComposeはそのKotlinの機能（DSL、ラムダ、拡張関数など）を最大限に活かして設計された
          モダンなUIツールキットです。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li>@Composable - UIを構築する関数に付けるアノテーション</li>
          <li>宣言的UI - 「状態からUIを記述する」という考え方（命令的なXML編集からの脱却）</li>
          <li>remember / mutableStateOf - Compose内で状態を保持する仕組み</li>
          <li>recomposition - 状態変化に応じてUIが自動的に再描画される仕組み</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">Composable関数の基本</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-purple-300">@Composable</code>を付けた関数は、UIの部品（コンポーネント）として
          再利用できます。
        </p>
        <KotlinEditor
          defaultCode={`fun main() {
    val composableExample = """
@Composable
fun Greeting(name: String) {
    Text(text = "Hello, " + name + "!")
}

@Composable
fun UserCard(user: User) {
    Card(modifier = Modifier.padding(8.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(text = user.name, style = MaterialTheme.typography.titleMedium)
            Text(text = user.email, style = MaterialTheme.typography.bodySmall)
        }
    }
}
    """.trimIndent()

    println(composableExample)
}`}
          expectedOutput={`@Composable
fun Greeting(name: String) {
    Text(text = "Hello, " + name + "!")
}

@Composable
fun UserCard(user: User) {
    Card(modifier = Modifier.padding(8.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(text = user.name, style = MaterialTheme.typography.titleMedium)
            Text(text = user.email, style = MaterialTheme.typography.bodySmall)
        }
    }
}`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">状態管理とrecomposition</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-purple-300">remember</code>と<code className="text-purple-300">mutableStateOf</code>を
          組み合わせることで、状態が変化するたびに関連するUIだけが自動的に再描画されます。
        </p>
        <KotlinEditor
          defaultCode={`fun main() {
    val counterExample = """
@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }

    Column {
        Text(text = "Count: " + count)
        Button(onClick = { count++ }) {
            Text("増やす")
        }
    }
}
    """.trimIndent()

    println(counterExample)
}`}
          expectedOutput={`@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }

    Column {
        Text(text = "Count: " + count)
        Button(onClick = { count++ }) {
            Text("増やす")
        }
    }
}`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">状態保持の仕組みをシミュレーション</h2>
        <p className="text-gray-400 mb-4">
          Compose本体を使わなくても、「状態を持ち、変化に応じて値を更新する」という考え方自体は
          普通のKotlinクラスで再現できます。
        </p>
        <KotlinEditor
          defaultCode={`class CounterState(initial: Int) {
    var count: Int = initial
        private set

    fun increment() {
        count += 1
    }
}

fun main() {
    val state = CounterState(0)
    println("初期値: \${state.count}")

    repeat(3) {
        state.increment()
    }
    println("3回増加後: \${state.count}")
}`}
          expectedOutput={`初期値: 0
3回増加後: 3`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="android-compose" />
      </div>
      <LessonNav lessons={lessons} currentId="android-compose" basePath="/learn/frameworks" />
    </div>
  );
}
