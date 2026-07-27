import { KotlinEditor } from "@/components/kotlin-editor";
import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

const quizQuestions: QuizQuestion[] = [
  {
    question: "Ktorの開発元はどこですか？",
    options: ["Google", "JetBrains", "Red Hat", "Pivotal"],
    answer: 1,
    explanation: "KtorはJetBrainsが開発したKotlin製の非同期Webフレームワークです。サーバーサイドとクライアントサイドの両方をサポートします。",
  },
  {
    question: "Ktorの主な特徴として正しいのはどれですか？",
    options: [
      "同期処理専用のフレームワークである",
      "コルーチンをベースにした非同期処理に優れる",
      "Javaでのみ動作しKotlinはサポート外である",
      "データベースアクセスに特化したORMである",
    ],
    answer: 1,
    explanation: "Ktorはコルーチンをベースに設計されており、軽量かつ高性能な非同期処理が可能です。",
  },
  {
    question: "Spring BootとKotlinの相性が良い理由として適切でないものはどれですか？",
    options: [
      "data classでDTOやエンティティを簡潔に定義できる",
      "null安全によりNullPointerExceptionを防ぎやすい",
      "コンストラクタインジェクションと相性が良い",
      "Javaのコードを一切実行できなくなる",
    ],
    answer: 3,
    explanation: "KotlinはJVM言語であり、既存のJavaコード・ライブラリとシームレスに相互運用できます。実行できなくなるということはありません。",
  },
  {
    question: "ExposedはJetBrainsが提供する何のためのライブラリですか？",
    options: ["HTTPクライアント", "データベースアクセス用のORM", "UIフレームワーク", "テストフレームワーク"],
    answer: 1,
    explanation: "ExposedはJetBrains製のKotlin向けSQLフレームワーク（ORM）です。",
  },
  {
    question: "Exposedがサポートする2つのAPIスタイルの組み合わせとして正しいのはどれですか？",
    options: [
      "DSLスタイルとDAOスタイル",
      "MVCスタイルとMVVMスタイル",
      "RESTスタイルとGraphQLスタイル",
      "同期スタイルと非同期スタイル",
    ],
    answer: 0,
    explanation: "ExposedはSQLに近い書き方をするDSLスタイルと、エンティティクラスを扱うDAOスタイルの2つのAPIを提供します。",
  },
  {
    question: "Jetpack Composeの特徴として正しいのはどれですか？",
    options: [
      "XMLレイアウトファイルが必須である",
      "UIの状態から宣言的に画面を記述する",
      "iOS専用のUIフレームワークである",
      "Javaでしか使用できない",
    ],
    answer: 1,
    explanation: "Jetpack Composeは宣言的UIツールキットで、状態（State）の変化に応じて画面が自動的に再構築（recomposition）されます。",
  },
  {
    question: "kotlinx.serializationの主な役割はどれですか？",
    options: [
      "コルーチンのスケジューリング",
      "data classとJSONなどの形式を相互変換するシリアライズ処理",
      "データベースのマイグレーション管理",
      "UIのレイアウト定義",
    ],
    answer: 1,
    explanation: "kotlinx.serializationは@Serializableを付けたクラスをJSON等の形式へ変換・復元するライブラリです。",
  },
  {
    question: "複数プラットフォームでビジネスロジックを共有したい場合に適した選択肢はどれですか？",
    options: ["Spring Bootのみ", "Ktorのみ", "Kotlin Multiplatform", "Jetpack Composeのみ"],
    answer: 2,
    explanation: "Kotlin Multiplatform（KMP）はビジネスロジックやデータ層をAndroid・iOS・Web・Desktopで共有するための技術です。",
  },
];

export default function FrameworksPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-purple-400 mb-2">フレームワーク入門</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="advanced" />
          <span className="text-gray-500 text-sm">7レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          Kotlinを実務で使う際に欠かせない主要フレームワークを学びます。サーバーサイドのKtor・Spring Boot、
          データベースアクセスのExposed、モバイル開発のJetpack Compose、そしてこれらをどう選ぶかの判断基準まで、
          実践的なフレームワーク活用の全体像を身につけます。
        </p>
      </div>
      <div className="mb-8">
        <ProgressBar categoryId="frameworks" totalLessons={7} color="purple" />
      </div>
      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全7レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/frameworks" color="purple" categoryId="frameworks" />
      </section>
      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">Kotlinフレームワークマップ</h2>
        <p className="text-gray-400 mb-4">
          用途別に主要なKotlinフレームワークを整理してみましょう。
        </p>
        <KotlinEditor
          defaultCode={`data class FrameworkInfo(val name: String, val domain: String, val vendor: String)

fun main() {
    val frameworks = listOf(
        FrameworkInfo("Ktor", "サーバーサイド（軽量・非同期）", "JetBrains"),
        FrameworkInfo("Spring Boot", "サーバーサイド（エンタープライズ）", "VMware/Broadcom"),
        FrameworkInfo("Exposed", "データベースアクセス（ORM）", "JetBrains"),
        FrameworkInfo("Jetpack Compose", "Android UI（宣言的）", "Google"),
        FrameworkInfo("Kotlin Multiplatform", "クロスプラットフォーム共有", "JetBrains")
    )

    println("=== Kotlinフレームワークマップ ===")
    frameworks.forEach { f ->
        println("\${f.name} [\${f.vendor}]")
        println("  用途: \${f.domain}")
    }
}`}
          expectedOutput={`=== Kotlinフレームワークマップ ===
Ktor [JetBrains]
  用途: サーバーサイド（軽量・非同期）
Spring Boot [VMware/Broadcom]
  用途: サーバーサイド（エンタープライズ）
Exposed [JetBrains]
  用途: データベースアクセス（ORM）
Jetpack Compose [Google]
  用途: Android UI（宣言的）
Kotlin Multiplatform [JetBrains]
  用途: クロスプラットフォーム共有`}
        />
      </section>
      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">フレームワーク選定の判断軸</h2>
        <p className="text-gray-400 mb-4">
          開発対象に応じて、どのフレームワークが適しているかを整理します。
        </p>
        <KotlinEditor
          defaultCode={`fun recommendFramework(target: String): String = when (target) {
    "サーバーAPI（軽量）" -> "Ktor"
    "サーバーAPI（大規模・チーム開発）" -> "Spring Boot"
    "Androidアプリ" -> "Jetpack Compose"
    "複数プラットフォーム共通ロジック" -> "Kotlin Multiplatform"
    else -> "要件を再確認してください"
}

fun main() {
    val targets = listOf(
        "サーバーAPI（軽量）",
        "サーバーAPI（大規模・チーム開発）",
        "Androidアプリ",
        "複数プラットフォーム共通ロジック"
    )

    println("=== フレームワーク選定 ===")
    targets.forEach { t ->
        println("\$t -> \${recommendFramework(t)}")
    }
}`}
          expectedOutput={`=== フレームワーク選定 ===
サーバーAPI（軽量） -> Ktor
サーバーAPI（大規模・チーム開発） -> Spring Boot
Androidアプリ -> Jetpack Compose
複数プラットフォーム共通ロジック -> Kotlin Multiplatform`}
        />
      </section>
      <Quiz questions={quizQuestions} color="purple" />
    </div>
  );
}
