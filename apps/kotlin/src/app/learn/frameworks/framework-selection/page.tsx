import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { KotlinEditor } from "@/components/kotlin-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function FrameworkSelectionPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-purple-400 text-sm font-semibold">フレームワーク入門 レッスン7</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">フレームワーク選定基準</h1>
        <p className="text-gray-400">サーバー・モバイル・マルチプラットフォームでの選び方を学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">選定で確認すべき観点</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ここまで学んできたKtor・Spring Boot・Exposed・Jetpack Composeは、それぞれ得意な領域が異なります。
          プロジェクトの要件に応じて、どの組み合わせが最適かを判断できるようになりましょう。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li>パフォーマンス要件 - 軽量・高速なAPIが必要か</li>
          <li>チームのスキルセット - Java/Springの経験が豊富か、Kotlinネイティブな設計を重視するか</li>
          <li>既存資産 - 既存のJavaコードやSpringエコシステムを流用したいか</li>
          <li>プラットフォーム展開 - サーバーのみか、モバイルやマルチプラットフォームも視野に入れるか</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">選定基準マトリクス</h2>
        <p className="text-gray-400 mb-4">
          代表的な要件と、それに対応するフレームワークの組み合わせを整理します。
        </p>
        <KotlinEditor
          defaultCode={`data class Requirement(val target: String, val priority: String)

fun recommend(target: String): String = when (target) {
    "軽量なAPIサーバー" -> "Ktor"
    "大規模チーム・既存Java資産の活用" -> "Spring Boot"
    "型安全なDB操作" -> "Exposed"
    "Androidネイティブアプリ" -> "Jetpack Compose"
    "iOS/Android/Webのロジック共有" -> "Kotlin Multiplatform"
    else -> "要件を再確認してください"
}

fun main() {
    val requirements = listOf(
        Requirement("軽量なAPIサーバー", "パフォーマンス重視"),
        Requirement("大規模チーム・既存Java資産の活用", "保守性重視"),
        Requirement("型安全なDB操作", "データアクセス"),
        Requirement("Androidネイティブアプリ", "UI開発"),
        Requirement("iOS/Android/Webのロジック共有", "コード共有")
    )

    println("=== フレームワーク選定マトリクス ===")
    requirements.forEach { req ->
        println("\${req.target} (\${req.priority}) -> \${recommend(req.target)}")
    }
}`}
          expectedOutput={`=== フレームワーク選定マトリクス ===
軽量なAPIサーバー (パフォーマンス重視) -> Ktor
大規模チーム・既存Java資産の活用 (保守性重視) -> Spring Boot
型安全なDB操作 (データアクセス) -> Exposed
Androidネイティブアプリ (UI開発) -> Jetpack Compose
iOS/Android/Webのロジック共有 (コード共有) -> Kotlin Multiplatform`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">よくある技術スタックの組み合わせ</h2>
        <p className="text-gray-400 mb-4">
          実務では複数のフレームワークを組み合わせて使うことが一般的です。代表的なスタックの例を見てみましょう。
        </p>
        <KotlinEditor
          defaultCode={`data class Stack(val name: String, val components: List<String>)

fun main() {
    val stacks = listOf(
        Stack("軽量APIスタック", listOf("Ktor", "Exposed", "kotlinx.serialization")),
        Stack("エンタープライズスタック", listOf("Spring Boot", "Spring Data JPA", "PostgreSQL")),
        Stack("モバイル+共有ロジックスタック", listOf("Kotlin Multiplatform", "Compose Multiplatform", "Ktor Client"))
    )

    println("=== よくある技術スタックの組み合わせ ===")
    stacks.forEach { stack ->
        println("\${stack.name}:")
        stack.components.forEach { c -> println("  - \$c") }
    }
}`}
          expectedOutput={`=== よくある技術スタックの組み合わせ ===
軽量APIスタック:
  - Ktor
  - Exposed
  - kotlinx.serialization
エンタープライズスタック:
  - Spring Boot
  - Spring Data JPA
  - PostgreSQL
モバイル+共有ロジックスタック:
  - Kotlin Multiplatform
  - Compose Multiplatform
  - Ktor Client`}
        />
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">選定チェックリスト</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          最終的な判断に迷ったら、以下の項目を順番に確認してみましょう。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li>サーバーの応答性能・スケーラビリティは軽量フレームワーク（Ktor）で十分か</li>
          <li>チームにSpring/Javaの知見が豊富で、その資産を継続活用したいか</li>
          <li>データベースアクセスはSQLに近い書き方（DSL）とオブジェクト指向（DAO）どちらが好みか</li>
          <li>モバイル（Android）を対象とするか、Jetpack Composeでの宣言的UIが必要か</li>
          <li>将来的にiOSやWebともロジックを共有する可能性があるか（Kotlin Multiplatform）</li>
        </ul>
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="framework-selection" />
      </div>
      <LessonNav lessons={lessons} currentId="framework-selection" basePath="/learn/frameworks" />
    </div>
  );
}
