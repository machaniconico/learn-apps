import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { GoEditor } from "@/components/go-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function OrmLibrariesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-yellow-400 text-sm font-semibold">フレームワーク入門 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">GORMとsqlc</h1>
        <p className="text-gray-400">データ層ライブラリの比較と基本的な使い方を学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">2つの異なる思想</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Goのデータ層ライブラリは大きく2つの思想に分かれます。
          <code className="text-cyan-300">GORM</code>はActiveRecordパターンでSQLを書かずに操作するORM、
          <code className="text-cyan-300">sqlc</code>は生SQLからコンパイル時に型安全なコードを生成するツールです。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li><code className="text-cyan-300">db.Create/db.First/db.Where</code> — GORMのメソッドチェーンでCRUD操作</li>
          <li><code className="text-cyan-300">db.AutoMigrate(&amp;Model{"{}"})</code> — 構造体からテーブルを自動生成</li>
          <li>sqlcは<code className="text-cyan-300">queries.sql</code>を書き、<code className="text-cyan-300">sqlc generate</code>でGoコードを生成</li>
          <li>GORMはランタイムのリフレクション、sqlcはコンパイル時の型検証</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">GORM: ActiveRecordパターン</h2>
        <p className="text-gray-400 mb-4">
          モデルの構造体を定義するだけで、CRUD操作がメソッドチェーンで書けます。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    gormCode := ` + "`" + `type Product struct {
    gorm.Model
    Name  string
    Price uint
}

db.AutoMigrate(&Product{})
db.Create(&Product{Name: "Book", Price: 1200})

var product Product
db.First(&product, 1)
db.Model(&product).Update("Price", 1500)
db.Delete(&product)
` + "`" + `
    fmt.Println("=== GORM: ActiveRecordパターン ===")
    fmt.Println(gormCode)
}`}
          expectedOutput={`=== GORM: ActiveRecordパターン ===
type Product struct {
    gorm.Model
    Name  string
    Price uint
}

db.AutoMigrate(&Product{})
db.Create(&Product{Name: "Book", Price: 1200})

var product Product
db.First(&product, 1)
db.Model(&product).Update("Price", 1500)
db.Delete(&product)
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">sqlc: SQLファースト・コード生成</h2>
        <p className="text-gray-400 mb-4">
          生のSQLを書き、<code className="text-cyan-300">sqlc generate</code>で型安全なGoコードを事前生成します。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    sqlcCode := ` + "`" + `━━ ① query.sql ━━
-- name: GetProduct :one
SELECT * FROM products WHERE id = $1;

-- name: CreateProduct :one
INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *;

━━ ② main.go（sqlc generate 後の呼び出し側） ━━
product, err := queries.GetProduct(ctx, 1)
if err != nil {
    log.Fatal(err)
}
fmt.Println(product.Name, product.Price)
` + "`" + `
    fmt.Println("=== sqlc: SQLファーストのワークフロー ===")
    fmt.Println(sqlcCode)
}`}
          expectedOutput={`=== sqlc: SQLファーストのワークフロー ===
━━ ① query.sql ━━
-- name: GetProduct :one
SELECT * FROM products WHERE id = $1;

-- name: CreateProduct :one
INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *;

━━ ② main.go（sqlc generate 後の呼び出し側） ━━
product, err := queries.GetProduct(ctx, 1)
if err != nil {
    log.Fatal(err)
}
fmt.Println(product.Name, product.Price)
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">共通する考え方をリポジトリパターンで再現</h2>
        <p className="text-gray-400 mb-4">
          GORMもsqlcも、最終的には「型付きのモデルをCRUD操作で扱う」という共通点があります。
          標準ライブラリだけで簡易的なリポジトリを実装して、その考え方を体験してみましょう。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

type Product struct {
    ID    int
    Name  string
    Price int
}

type ProductRepo struct {
    items  map[int]*Product
    nextID int
}

func NewProductRepo() *ProductRepo {
    return &ProductRepo{items: make(map[int]*Product), nextID: 1}
}

func (r *ProductRepo) Create(name string, price int) *Product {
    p := &Product{ID: r.nextID, Name: name, Price: price}
    r.items[p.ID] = p
    r.nextID++
    return p
}

func (r *ProductRepo) Find(id int) (*Product, bool) {
    p, ok := r.items[id]
    return p, ok
}

func main() {
    repo := NewProductRepo()
    repo.Create("Book", 1200)
    repo.Create("Pen", 150)

    if p, ok := repo.Find(1); ok {
        fmt.Printf("id=%d name=%s price=%d\\n", p.ID, p.Name, p.Price)
    }
    if p, ok := repo.Find(2); ok {
        fmt.Printf("id=%d name=%s price=%d\\n", p.ID, p.Name, p.Price)
    }
    if _, ok := repo.Find(99); !ok {
        fmt.Println("id=99 は見つかりません")
    }
}`}
          expectedOutput={`id=1 name=Book price=1200
id=2 name=Pen price=150
id=99 は見つかりません
`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="orm-libraries" />
      </div>
      <LessonNav lessons={lessons} currentId="orm-libraries" basePath="/learn/frameworks" />
    </div>
  );
}
