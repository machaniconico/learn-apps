import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { KotlinEditor } from "@/components/kotlin-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function SpringBootKotlinPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-purple-400 text-sm font-semibold">フレームワーク入門 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Spring BootとKotlin</h1>
        <p className="text-gray-400">data class・null安全との親和性、コンストラクタインジェクションを学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Spring BootがKotlinと相性が良い理由</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Spring BootはJVM上で動くため、Kotlinから直接利用できます。
          <code className="text-purple-300">kotlin(&quot;plugin.spring&quot;)</code> と
          <code className="text-purple-300">kotlin(&quot;plugin.jpa&quot;)</code> プラグインを使うことで、
          クラスをopenにする必要がある制約などが自動的に解消されます。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li>DTOはdata classで簡潔に定義できる（JPAエンティティは通常のclassが推奨）</li>
          <li>null安全によりNullPointerExceptionを防ぎやすい</li>
          <li>コンストラクタが1つならコンストラクタインジェクションが自動で行われる</li>
          <li>suspend funを使ってコルーチンベースの非同期処理を書ける</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">data classとエンティティ定義</h2>
        <p className="text-gray-400 mb-4">
          DTOをdata classで定義すると、equals・hashCode・toStringが自動生成され、コード量を大きく減らせます。
          一方JPAエンティティは、data classの自動生成equals/hashCodeが全プロパティを比較するため
          （@GeneratedValueのidはpersist前後で値が変わる）エンティティ同一性が壊れやすく、通常のclassでの定義が推奨です。
        </p>
        <KotlinEditor
          defaultCode={`fun main() {
    val entityExample = """
// JPAエンティティは通常のclassで定義（data classはequals/hashCodeの都合で非推奨）
@Entity
class Product(
    @Id @GeneratedValue
    val id: Long = 0,
    var name: String,
    var price: Int
)

// レスポンス用DTOはdata classが最適
data class ProductDto(val id: Long, val name: String, val price: Int)

@RestController
@RequestMapping("/api/products")
class ProductController(private val repository: ProductRepository) {

    @GetMapping
    fun findAll(): List<Product> = repository.findAll()

    @PostMapping
    fun create(@RequestBody product: Product): Product =
        repository.save(product)
}
    """.trimIndent()

    println(entityExample)
}`}
          expectedOutput={`// JPAエンティティは通常のclassで定義（data classはequals/hashCodeの都合で非推奨）
@Entity
class Product(
    @Id @GeneratedValue
    val id: Long = 0,
    var name: String,
    var price: Int
)

// レスポンス用DTOはdata classが最適
data class ProductDto(val id: Long, val name: String, val price: Int)

@RestController
@RequestMapping("/api/products")
class ProductController(private val repository: ProductRepository) {

    @GetMapping
    fun findAll(): List<Product> = repository.findAll()

    @PostMapping
    fun create(@RequestBody product: Product): Product =
        repository.save(product)
}`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">コンストラクタインジェクション</h2>
        <p className="text-gray-400 mb-4">
          Springはコンストラクタが1つのクラスに対して、DIコンテナが管理するBeanを自動的に注入します。
          Kotlinのプライマリコンストラクタと非常に相性が良いパターンです。
        </p>
        <KotlinEditor
          defaultCode={`interface NotificationService {
    fun sendNotification(message: String): String
}

class EmailNotificationService : NotificationService {
    override fun sendNotification(message: String) = "Email送信: \$message"
}

// Springではコンストラクタが1つならDIコンテナが自動でBeanを注入する
class OrderController(private val notificationService: NotificationService) {
    fun placeOrder(item: String): String =
        notificationService.sendNotification("注文完了: \$item")
}

fun main() {
    val controller = OrderController(EmailNotificationService())
    println(controller.placeOrder("Kotlin実践入門"))
    println(controller.placeOrder("Ktorガイドブック"))
}`}
          expectedOutput={`Email送信: 注文完了: Kotlin実践入門
Email送信: 注文完了: Ktorガイドブック`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">コルーチンとの統合</h2>
        <p className="text-gray-400 mb-4">
          Spring Boot（WebFlux）はコントローラのメソッドに<code className="text-purple-300">suspend</code>を
          付けることで、コルーチンベースの非同期処理をそのまま扱えます。
        </p>
        <KotlinEditor
          defaultCode={`fun main() {
    val coroutineControllerExample = """
@RestController
@RequestMapping("/api/orders")
class OrderController(private val orderService: OrderService) {

    @GetMapping("/{id}")
    suspend fun getOrder(@PathVariable id: Long): OrderDto =
        orderService.findById(id)
            ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)

    @GetMapping
    fun getAllOrders(): Flow<OrderDto> =
        orderService.findAll()
}
    """.trimIndent()

    println(coroutineControllerExample)
}`}
          expectedOutput={`@RestController
@RequestMapping("/api/orders")
class OrderController(private val orderService: OrderService) {

    @GetMapping("/{id}")
    suspend fun getOrder(@PathVariable id: Long): OrderDto =
        orderService.findById(id)
            ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)

    @GetMapping
    fun getAllOrders(): Flow<OrderDto> =
        orderService.findAll()
}`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="spring-boot-kotlin" />
      </div>
      <LessonNav lessons={lessons} currentId="spring-boot-kotlin" basePath="/learn/frameworks" />
    </div>
  );
}
