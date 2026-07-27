import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { GoEditor } from "@/components/go-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function GinIntroPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-yellow-400 text-sm font-semibold">フレームワーク入門 レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Gin入門</h1>
        <p className="text-gray-400">Ginのルーター・ハンドラ・JSONレスポンス・パスパラメータを学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Ginとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-cyan-300">gin</code>はGoで最も広く使われているWebフレームワークの一つです。
          httprouter系のradix treeルーターを採用し、高速なルーティングとシンプルなAPIを両立しています。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li><code className="text-cyan-300">gin.Default()</code> — Logger・Recoveryミドルウェア入りのルーターを生成</li>
          <li><code className="text-cyan-300">r.GET/POST/PUT/DELETE(path, handler)</code> — HTTPメソッドごとのルート登録</li>
          <li><code className="text-cyan-300">gin.Context</code> — リクエスト・レスポンスを扱う中心的な型</li>
          <li><code className="text-cyan-300">c.Param("id")</code> — パスパラメータの取得</li>
          <li><code className="text-cyan-300">{`c.JSON(status, gin.H{...})`}</code> — JSONレスポンスの送信</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">最小のGinサーバー</h2>
        <p className="text-gray-400 mb-4">
          Ginの実際のコードはこのようになります。<code className="text-cyan-300">gin.H</code>は
          <code className="text-cyan-300">map[string]interface&#123;&#125;</code>のショートハンドです。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    ginCode := ` + "`" + `package main

import "github.com/gin-gonic/gin"

func main() {
    r := gin.Default()
    r.GET("/ping", func(c *gin.Context) {
        c.JSON(200, gin.H{"message": "pong"})
    })
    r.Run(":8080")
}
` + "`" + `

    fmt.Println("=== Gin: 最小のAPIサーバー ===")
    fmt.Println(ginCode)
}`}
          expectedOutput={`=== Gin: 最小のAPIサーバー ===

package main

import "github.com/gin-gonic/gin"

func main() {
    r := gin.Default()
    r.GET("/ping", func(c *gin.Context) {
        c.JSON(200, gin.H{"message": "pong"})
    })
    r.Run(":8080")
}
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">パスパラメータ（Go 1.22のServeMuxで体験）</h2>
        <p className="text-gray-400 mb-4">
          Ginの<code className="text-cyan-300">r.GET("/users/:id", ...)</code>と
          <code className="text-cyan-300">c.Param("id")</code>は、Go 1.22で強化された標準の
          <code className="text-cyan-300">http.ServeMux</code>の<code className="text-cyan-300">&#123;id&#125;</code>パターンと
          <code className="text-cyan-300">r.PathValue("id")</code>で近い体験を再現できます。
        </p>
        <GoEditor
          defaultCode={`package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
)

func main() {
    // Gin: r.GET("/users/:id", func(c *gin.Context) { id := c.Param("id"); ... })
    mux := http.NewServeMux()
    mux.HandleFunc("GET /users/{id}", func(w http.ResponseWriter, r *http.Request) {
        id := r.PathValue("id")
        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(map[string]string{"user_id": id})
    })

    req := httptest.NewRequest("GET", "/users/42", nil)
    rec := httptest.NewRecorder()
    mux.ServeHTTP(rec, req)

    fmt.Println("ステータス:", rec.Code)
    fmt.Print("ボディ: ", rec.Body.String())
}`}
          expectedOutput={`ステータス: 200
ボディ: {"user_id":"42"}
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">クエリパラメータとgin.H</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-cyan-300">c.Query("name")</code>でクエリ文字列を取得し、
          <code className="text-cyan-300">c.DefaultQuery("name", "default")</code>でデフォルト値を指定できます。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    ginCode := ` + "`" + `r.GET("/search", func(c *gin.Context) {
    keyword := c.Query("q")
    page := c.DefaultQuery("page", "1")
    c.JSON(200, gin.H{
        "keyword": keyword,
        "page":    page,
    })
})
` + "`" + `
    fmt.Println("=== Gin: クエリパラメータの取得 ===")
    fmt.Println(ginCode)

    // net/url でクエリの取得ロジックを再現
    query := map[string]string{"q": "golang"}
    keyword := query["q"]
    page, ok := query["page"]
    if !ok {
        page = "1" // DefaultQuery相当のフォールバック
    }
    fmt.Printf("keyword=%s page=%s\\n", keyword, page)
}`}
          expectedOutput={`=== Gin: クエリパラメータの取得 ===
r.GET("/search", func(c *gin.Context) {
    keyword := c.Query("q")
    page := c.DefaultQuery("page", "1")
    c.JSON(200, gin.H{
        "keyword": keyword,
        "page":    page,
    })
})

keyword=golang page=1
`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="gin-intro" />
      </div>
      <LessonNav lessons={lessons} currentId="gin-intro" basePath="/learn/frameworks" />
    </div>
  );
}
