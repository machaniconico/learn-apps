import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { GoEditor } from "@/components/go-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function GinMiddlewarePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-yellow-400 text-sm font-semibold">フレームワーク入門 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Ginの実践</h1>
        <p className="text-gray-400">ミドルウェア・ルートグループ・バリデーションを学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Ginの実践的な機能</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          単純なルーティングに加えて、Ginは実務でよく使うミドルウェア・ルートグループ・バリデーションの仕組みを提供します。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li><code className="text-cyan-300">r.Use(middleware)</code> — 全ルートに共通処理を適用</li>
          <li><code className="text-cyan-300">c.Next()</code> — 後続のミドルウェア・ハンドラに処理を渡す</li>
          <li><code className="text-cyan-300">c.Abort()</code> — チェーンをそこで打ち切る</li>
          <li><code className="text-cyan-300">r.Group("/api/v1")</code> — 共通プレフィックス・ミドルウェアをまとめる</li>
          <li>構造体タグ <code className="text-cyan-300">{`binding:"required"`}</code> — <code className="text-cyan-300">c.ShouldBindJSON</code>と組み合わせて入力検証</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">ミドルウェアチェーンの仕組み</h2>
        <p className="text-gray-400 mb-4">
          Ginのミドルウェアは<code className="text-cyan-300">c.Next()</code>を挟んで前後に処理を書けます。
          この「ハンドラをラップして次に委譲する」考え方はGoの標準的なパターンで、net/httpだけでも再現できます。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    ginCode := ` + "`" + `r.Use(func(c *gin.Context) {
    start := time.Now()
    c.Next()
    log.Printf("%s %s %v", c.Request.Method, c.Request.URL.Path, time.Since(start))
})
` + "`" + `
    fmt.Println("=== Gin: ロギングミドルウェア ===")
    fmt.Println(ginCode)
}`}
          expectedOutput={`=== Gin: ロギングミドルウェア ===
r.Use(func(c *gin.Context) {
    start := time.Now()
    c.Next()
    log.Printf("%s %s %v", c.Request.Method, c.Request.URL.Path, time.Since(start))
})
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">http.Handlerで再現するミドルウェアチェーン</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-cyan-300">func(http.Handler) http.Handler</code>型の関数を重ねることで、
          Ginのミドルウェアチェーンと同じ「前処理 → 次へ委譲 → 後処理」を標準ライブラリだけで動かせます。
        </p>
        <GoEditor
          defaultCode={`package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

type Middleware func(http.Handler) http.Handler

func logging(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        fmt.Printf("[logging] %s %s\\n", r.Method, r.URL.Path)
        next.ServeHTTP(w, r)
    })
}

func auth(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        fmt.Println("[auth] トークン確認 OK")
        next.ServeHTTP(w, r)
    })
}

func chain(h http.Handler, mws ...Middleware) http.Handler {
    for i := len(mws) - 1; i >= 0; i-- {
        h = mws[i](h)
    }
    return h
}

func main() {
    handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        fmt.Fprint(w, "OK")
    })

    wrapped := chain(handler, logging, auth)

    req := httptest.NewRequest("GET", "/orders", nil)
    rec := httptest.NewRecorder()
    wrapped.ServeHTTP(rec, req)

    fmt.Println("レスポンス:", rec.Body.String())
}`}
          expectedOutput={`[logging] GET /orders
[auth] トークン確認 OK
レスポンス: OK
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">ルートグループとバリデーション</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-cyan-300">r.Group</code>でプレフィックスをまとめ、
          <code className="text-cyan-300">binding</code>タグで入力検証を行うのがGinの定番パターンです。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

type CreateUserInput struct {
    Name  string
    Email string
    Age   int
}

// c.ShouldBindJSON + \`binding:"required"\` タグが行う検証を単純化して再現
func validate(in CreateUserInput) []string {
    var errs []string
    if in.Name == "" {
        errs = append(errs, "name is required")
    }
    if in.Email == "" {
        errs = append(errs, "email is required")
    }
    if in.Age < 0 || in.Age > 130 {
        errs = append(errs, "age must be between 0 and 130")
    }
    return errs
}

func main() {
    inputs := []CreateUserInput{
        {Name: "田中太郎", Email: "tanaka@example.com", Age: 30},
        {Name: "", Email: "", Age: 200},
    }

    fmt.Println("=== /api/v1/users へのバリデーション ===")
    for i, in := range inputs {
        errs := validate(in)
        if len(errs) == 0 {
            fmt.Printf("入力%d: OK\\n", i+1)
        } else {
            fmt.Printf("入力%d: NG %v\\n", i+1, errs)
        }
    }
}`}
          expectedOutput={`=== /api/v1/users へのバリデーション ===
入力1: OK
入力2: NG [name is required email is required age must be between 0 and 130]
`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="gin-middleware" />
      </div>
      <LessonNav lessons={lessons} currentId="gin-middleware" basePath="/learn/frameworks" />
    </div>
  );
}
