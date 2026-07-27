import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { KotlinEditor } from "@/components/kotlin-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function KtorIntroPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-purple-400 text-sm font-semibold">フレームワーク入門 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Ktor入門</h1>
        <p className="text-gray-400">組込みサーバー、ルーティング、リクエスト処理の基本を学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Ktorとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          KtorはJetBrainsが開発した非同期Webフレームワークです。コルーチンをベースに設計されており、
          軽量な構成でサーバーサイドAPIやHTTPクライアントを構築できます。設定はKotlin DSLで記述するため、
          型安全にルーティングやプラグインを組み立てられます。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li>embeddedServer - Netty/CIO/Jettyなどのエンジンでサーバーを起動</li>
          <li>routing - HTTPメソッドとパスに対応するハンドラを定義するDSL</li>
          <li>call - リクエスト・レスポンスにアクセスするためのオブジェクト</li>
          <li>Ktor Client - 同じKotlin DSLでHTTPクライアントも構築可能</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">組み込みサーバーの起動</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-purple-300">embeddedServer</code> にエンジン（Netty等）とポート番号を渡し、
          <code className="text-purple-300">routing</code> ブロック内でエンドポイントを定義します。
        </p>
        <KotlinEditor
          defaultCode={`fun main() {
    val ktorServerExample = """
import io.ktor.server.engine.embeddedServer
import io.ktor.server.netty.Netty
import io.ktor.server.routing.routing
import io.ktor.server.routing.get
import io.ktor.server.response.respondText

fun main() {
    embeddedServer(Netty, port = 8080) {
        routing {
            get("/") {
                call.respondText("Hello, Ktor!")
            }
        }
    }.start(wait = true)
}
    """.trimIndent()

    println(ktorServerExample)
}`}
          expectedOutput={`import io.ktor.server.engine.embeddedServer
import io.ktor.server.netty.Netty
import io.ktor.server.routing.routing
import io.ktor.server.routing.get
import io.ktor.server.response.respondText

fun main() {
    embeddedServer(Netty, port = 8080) {
        routing {
            get("/") {
                call.respondText("Hello, Ktor!")
            }
        }
    }.start(wait = true)
}`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">ルーティングとリクエスト処理</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-purple-300">route</code> でパスをグループ化し、パスパラメータの取得や
          リクエストボディの受信、ステータスコード付きのレスポンスを組み立てます。
        </p>
        <KotlinEditor
          defaultCode={`fun main() {
    val routingExample = """
routing {
    route("/api/books") {
        get {
            call.respond(bookService.findAll())
        }

        get("/{id}") {
            val id = call.parameters["id"]?.toIntOrNull()
                ?: return@get call.respond(HttpStatusCode.BadRequest)
            val book = bookService.findById(id)
                ?: return@get call.respond(HttpStatusCode.NotFound)
            call.respond(book)
        }

        post {
            val request = call.receive<CreateBookRequest>()
            val created = bookService.create(request)
            call.respond(HttpStatusCode.Created, created)
        }

        delete("/{id}") {
            val id = call.parameters["id"]?.toIntOrNull() ?: return@delete
            bookService.delete(id)
            call.respond(HttpStatusCode.NoContent)
        }
    }
}
    """.trimIndent()

    println(routingExample)
}`}
          expectedOutput={`routing {
    route("/api/books") {
        get {
            call.respond(bookService.findAll())
        }

        get("/{id}") {
            val id = call.parameters["id"]?.toIntOrNull()
                ?: return@get call.respond(HttpStatusCode.BadRequest)
            val book = bookService.findById(id)
                ?: return@get call.respond(HttpStatusCode.NotFound)
            call.respond(book)
        }

        post {
            val request = call.receive<CreateBookRequest>()
            val created = bookService.create(request)
            call.respond(HttpStatusCode.Created, created)
        }

        delete("/{id}") {
            val id = call.parameters["id"]?.toIntOrNull() ?: return@delete
            bookService.delete(id)
            call.respond(HttpStatusCode.NoContent)
        }
    }
}`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">ルーティングの仕組みをシミュレーション</h2>
        <p className="text-gray-400 mb-4">
          実際のKtorはHTTPサーバーとして動作しますが、その内部の「パスとハンドラの対応付け」という考え方は
          シンプルなMapで再現できます。
        </p>
        <KotlinEditor
          defaultCode={`class FakeRouter {
    private val routes = mutableMapOf<String, () -> String>()

    fun get(path: String, handler: () -> String) {
        routes["GET \$path"] = handler
    }

    fun handle(method: String, path: String): String =
        routes["\$method \$path"]?.invoke() ?: "404 Not Found"
}

fun main() {
    val router = FakeRouter()
    router.get("/") { "Hello, Ktor!" }
    router.get("/health") { "OK" }

    println(router.handle("GET", "/"))
    println(router.handle("GET", "/health"))
    println(router.handle("GET", "/unknown"))
}`}
          expectedOutput={`Hello, Ktor!
OK
404 Not Found`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="ktor-intro" />
      </div>
      <LessonNav lessons={lessons} currentId="ktor-intro" basePath="/learn/frameworks" />
    </div>
  );
}
