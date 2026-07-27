import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { KotlinEditor } from "@/components/kotlin-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function ExposedOrmPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-purple-400 text-sm font-semibold">フレームワーク入門 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Exposed入門</h1>
        <p className="text-gray-400">JetBrains製ORMのDSL/DAO両スタイルを学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Exposedとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ExposedはJetBrainsが開発するKotlin向けのSQLフレームワーク（ORM）です。
          型安全にSQLを組み立てる<strong className="text-purple-300">DSLスタイル</strong>と、
          エンティティクラスとして扱う<strong className="text-purple-300">DAOスタイル</strong>の
          2つのAPIを提供しており、プロジェクトの好みに応じて選択・併用できます。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li>Table - DSLスタイルでテーブル定義を表すオブジェクト</li>
          <li>transaction {"{"} {"}"} - トランザクション境界を明示するブロック</li>
          <li>IntEntity / IntEntityClass - DAOスタイルのエンティティ基底クラス</li>
          <li>H2・PostgreSQL・MySQLなど主要なJDBCドライバに対応</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">DSLスタイル</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-purple-300">Table</code>を継承したオブジェクトでスキーマを定義し、
          SQLに近い書き方でクエリを組み立てます。
        </p>
        <KotlinEditor
          defaultCode={`fun main() {
    val dslExample = """
object Users : Table() {
    val id = integer("id").autoIncrement()
    val name = varchar("name", 50)
    val age = integer("age")
    override val primaryKey = PrimaryKey(id)
}

fun main() {
    Database.connect("jdbc:h2:mem:test", driver = "org.h2.Driver")

    transaction {
        SchemaUtils.create(Users)

        Users.insert {
            it[name] = "Alice"
            it[age] = 29
        }

        val adults = Users.selectAll().where { Users.age greater 20 }
        for (row in adults) {
            val name = row[Users.name]
            val age = row[Users.age]
            println("\${'$'}name: \${'$'}{age}歳")
        }
    }
}
    """.trimIndent()

    println(dslExample)
}`}
          expectedOutput={`object Users : Table() {
    val id = integer("id").autoIncrement()
    val name = varchar("name", 50)
    val age = integer("age")
    override val primaryKey = PrimaryKey(id)
}

fun main() {
    Database.connect("jdbc:h2:mem:test", driver = "org.h2.Driver")

    transaction {
        SchemaUtils.create(Users)

        Users.insert {
            it[name] = "Alice"
            it[age] = 29
        }

        val adults = Users.selectAll().where { Users.age greater 20 }
        for (row in adults) {
            val name = row[Users.name]
            val age = row[Users.age]
            println("$name: \${age}歳")
        }
    }
}`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">DAOスタイル</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-purple-300">IntEntity</code>を継承したクラスとして扱うことで、
          プロパティへのアクセスがオブジェクト指向的に書けます。
        </p>
        <KotlinEditor
          defaultCode={`fun main() {
    val daoExample = """
object Users : IntIdTable() {
    val name = varchar("name", 50)
    val age = integer("age")
}

class User(id: EntityID<Int>) : IntEntity(id) {
    companion object : IntEntityClass<User>(Users)
    var name by Users.name
    var age by Users.age
}

fun main() {
    transaction {
        val user = User.new {
            name = "Bob"
            age = 34
        }

        val adults = User.find { Users.age greater 20 }
        for (u in adults) {
            println("\${'$'}{u.name}: \${'$'}{u.age}歳")
        }
    }
}
    """.trimIndent()

    println(daoExample)
}`}
          expectedOutput={`object Users : IntIdTable() {
    val name = varchar("name", 50)
    val age = integer("age")
}

class User(id: EntityID<Int>) : IntEntity(id) {
    companion object : IntEntityClass<User>(Users)
    var name by Users.name
    var age by Users.age
}

fun main() {
    transaction {
        val user = User.new {
            name = "Bob"
            age = 34
        }

        val adults = User.find { Users.age greater 20 }
        for (u in adults) {
            println("\${u.name}: \${u.age}歳")
        }
    }
}`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">リポジトリの動作をシミュレーション</h2>
        <p className="text-gray-400 mb-4">
          実データベースなしでも、Exposedが提供する「保存して条件で絞り込む」という操作の考え方は
          インメモリのリストで再現できます。
        </p>
        <KotlinEditor
          defaultCode={`data class UserRecord(val id: Int, val name: String, val age: Int)

class InMemoryUserRepository {
    private val users = mutableListOf<UserRecord>()
    private var nextId = 1

    fun insert(name: String, age: Int): UserRecord {
        val user = UserRecord(nextId++, name, age)
        users.add(user)
        return user
    }

    fun findAdults(): List<UserRecord> = users.filter { it.age >= 20 }
}

fun main() {
    val repository = InMemoryUserRepository()
    repository.insert("Alice", 29)
    repository.insert("Bob", 17)
    repository.insert("Carol", 34)

    println("=== 20歳以上のユーザー ===")
    repository.findAdults().forEach { user ->
        println("\${user.name}: \${user.age}歳")
    }
}`}
          expectedOutput={`=== 20歳以上のユーザー ===
Alice: 29歳
Carol: 34歳`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="exposed-orm" />
      </div>
      <LessonNav lessons={lessons} currentId="exposed-orm" basePath="/learn/frameworks" />
    </div>
  );
}
