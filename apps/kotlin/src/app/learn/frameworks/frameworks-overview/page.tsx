import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { KotlinEditor } from "@/components/kotlin-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function FrameworksOverviewPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-purple-400 text-sm font-semibold">フレームワーク入門 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Kotlinフレームワークの全体像</h1>
        <p className="text-gray-400">Ktor/Spring Boot/Android/Kotlin Multiplatformの位置づけを学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Kotlinが対応する4つの開発領域</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Kotlinは言語仕様だけでなく、サーバーサイド・モバイル・クロスプラットフォームという
          複数の開発領域にまたがるフレームワーク群を持っています。それぞれの役割を理解することが、
          このカテゴリの土台になります。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li>Ktor - JetBrains製の軽量・非同期サーバーサイドフレームワーク</li>
          <li>Spring Boot - Java資産を活かせるエンタープライズ向けフレームワーク</li>
          <li>Jetpack Compose - AndroidのモダンなUI構築フレームワーク</li>
          <li>Kotlin Multiplatform - iOS・Android・Webでロジックを共有する仕組み</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">4つの柱と特徴</h2>
        <p className="text-gray-400 mb-4">
          それぞれのフレームワークがどの領域を担当し、どんな特徴を持つのかを整理します。
        </p>
        <KotlinEditor
          defaultCode={`data class FrameworkPillar(val name: String, val domain: String, val keyword: String)

fun main() {
    val pillars = listOf(
        FrameworkPillar("Ktor", "サーバーサイド", "軽量・コルーチンベースの非同期処理"),
        FrameworkPillar("Spring Boot", "サーバーサイド", "エンタープライズ・自動設定"),
        FrameworkPillar("Jetpack Compose", "Androidモバイル", "宣言的UI"),
        FrameworkPillar("Kotlin Multiplatform", "クロスプラットフォーム", "ビジネスロジックの共有")
    )

    println("=== Kotlinフレームワークの4つの柱 ===")
    pillars.forEach { p ->
        println("\${p.name} (\${p.domain})")
        println("  -> \${p.keyword}")
    }
}`}
          expectedOutput={`=== Kotlinフレームワークの4つの柱 ===
Ktor (サーバーサイド)
  -> 軽量・コルーチンベースの非同期処理
Spring Boot (サーバーサイド)
  -> エンタープライズ・自動設定
Jetpack Compose (Androidモバイル)
  -> 宣言的UI
Kotlin Multiplatform (クロスプラットフォーム)
  -> ビジネスロジックの共有`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">このカテゴリの学習ロードマップ</h2>
        <p className="text-gray-400 mb-4">
          残り6レッスンで、Ktor・Spring Boot・Exposed・Jetpack Composeを順番に深掘りし、
          最後にフレームワークの選定基準を整理します。
        </p>
        <KotlinEditor
          defaultCode={`data class Roadmap(val order: Int, val topic: String)

fun main() {
    val roadmap = listOf(
        Roadmap(1, "全体像の把握"),
        Roadmap(2, "Ktorでのサーバー構築"),
        Roadmap(3, "Ktorの拡張機能"),
        Roadmap(4, "Spring BootとKotlinの統合"),
        Roadmap(5, "ExposedによるDBアクセス"),
        Roadmap(6, "AndroidとJetpack Compose"),
        Roadmap(7, "選定基準の整理")
    )

    println("=== 学習ロードマップ ===")
    roadmap.forEach { r ->
        println("\${r.order}. \${r.topic}")
    }
}`}
          expectedOutput={`=== 学習ロードマップ ===
1. 全体像の把握
2. Ktorでのサーバー構築
3. Ktorの拡張機能
4. Spring BootとKotlinの統合
5. ExposedによるDBアクセス
6. AndroidとJetpack Compose
7. 選定基準の整理`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="frameworks-overview" />
      </div>
      <LessonNav lessons={lessons} currentId="frameworks-overview" basePath="/learn/frameworks" />
    </div>
  );
}
