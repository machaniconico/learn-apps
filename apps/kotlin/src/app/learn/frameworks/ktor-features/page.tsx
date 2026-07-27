import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { KotlinEditor } from "@/components/kotlin-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function KtorFeaturesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-purple-400 text-sm font-semibold">フレームワーク入門 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Ktorの機能</h1>
        <p className="text-gray-400">プラグイン機構、コンテンツネゴシエーション、認証の設定方法を学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">プラグインによる機能拡張</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Ktorは「プラグイン（Plugin）」という仕組みでサーバーの機能を拡張します。
          <code className="text-purple-300">install()</code> 関数にプラグインを渡すことで、
          シリアライズ・認証・エラーハンドリングなどを横断的に追加できます。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li>ContentNegotiation - リクエスト/レスポンスの形式（JSON等）を自動変換</li>
          <li>Authentication - Basic認証・JWT認証などをまとめて設定</li>
          <li>StatusPages - 例外発生時のレスポンスを一元的に定義</li>
          <li>CallLogging - リクエストのロギングを有効化</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">プラグインのインストール</h2>
        <p className="text-gray-400 mb-4">
          アプリケーションのセットアップ関数の中で、必要なプラグインをまとめて
          <code className="text-purple-300">install</code> します。
        </p>
        <KotlinEditor
          defaultCode={`fun main() {
    val pluginExample = """
fun Application.configurePlugins() {
    install(ContentNegotiation) {
        json()
    }

    install(Authentication) {
        jwt("auth-jwt") {
            verifier(jwtVerifier)
            validate { credential ->
                val userId = credential.payload.getClaim("userId").asInt()
                if (userId > 0) JWTPrincipal(credential.payload) else null
            }
        }
    }

    install(StatusPages) {
        exception<NotFoundException> { call, _ ->
            call.respond(HttpStatusCode.NotFound, "Not Found")
        }
    }
}
    """.trimIndent()

    println(pluginExample)
}`}
          expectedOutput={`fun Application.configurePlugins() {
    install(ContentNegotiation) {
        json()
    }

    install(Authentication) {
        jwt("auth-jwt") {
            verifier(jwtVerifier)
            validate { credential ->
                val userId = credential.payload.getClaim("userId").asInt()
                if (userId > 0) JWTPrincipal(credential.payload) else null
            }
        }
    }

    install(StatusPages) {
        exception<NotFoundException> { call, _ ->
            call.respond(HttpStatusCode.NotFound, "Not Found")
        }
    }
}`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">kotlinx.serializationによるコンテンツネゴシエーション</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-purple-300">@Serializable</code> を付けたdata classは、
          <code className="text-purple-300">call.respond()</code> に渡すだけで自動的にJSONへ変換されます。
        </p>
        <KotlinEditor
          defaultCode={`fun main() {
    val serializationExample = """
@Serializable
data class Book(val id: Int, val title: String, val author: String)

routing {
    get("/api/books/{id}") {
        val id = call.parameters["id"]!!.toInt()
        val book = Book(id, "Kotlin実践入門", "山田太郎")
        call.respond(book)
    }
}
    """.trimIndent()

    println(serializationExample)
}`}
          expectedOutput={`@Serializable
data class Book(val id: Int, val title: String, val author: String)

routing {
    get("/api/books/{id}") {
        val id = call.parameters["id"]!!.toInt()
        val book = Book(id, "Kotlin実践入門", "山田太郎")
        call.respond(book)
    }
}`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">認証の仕組みをシミュレーション</h2>
        <p className="text-gray-400 mb-4">
          Authenticationプラグインが行う「トークンを検証し、通過したリクエストだけ処理する」という流れを、
          シンプルな関数で再現してみましょう。
        </p>
        <KotlinEditor
          defaultCode={`data class Request(val path: String, val token: String?)

fun authenticate(request: Request): String? =
    if (request.token == "valid-token") "user-42" else null

fun handleRequest(request: Request): String {
    val userId = authenticate(request)
        ?: return "401 Unauthorized"
    return "200 OK -> userId=\$userId, path=\${request.path}"
}

fun main() {
    val requests = listOf(
        Request("/api/books", "valid-token"),
        Request("/api/books", null),
        Request("/api/books", "expired-token")
    )

    requests.forEach { req ->
        println(handleRequest(req))
    }
}`}
          expectedOutput={`200 OK -> userId=user-42, path=/api/books
401 Unauthorized
401 Unauthorized`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="ktor-features" />
      </div>
      <LessonNav lessons={lessons} currentId="ktor-features" basePath="/learn/frameworks" />
    </div>
  );
}
