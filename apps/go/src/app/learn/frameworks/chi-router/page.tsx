import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { GoEditor } from "@/components/go-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function ChiRouterPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-yellow-400 text-sm font-semibold">フレームワーク入門 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">chiと標準ライブラリ互換設計</h1>
        <p className="text-gray-400">net/httpとの互換性というchiの設計思想を学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">chiとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-cyan-300">chi</code>は「魔法を使わない」ことを掲げる軽量ルーターです。
          ルーター自体が<code className="text-cyan-300">http.Handler</code>を実装し、
          ミドルウェアの型も標準の<code className="text-cyan-300">func(http.Handler) http.Handler</code>そのもの。
          net/httpの知識がそのまま活きる設計になっています。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li><code className="text-cyan-300">chi.NewRouter()</code> — ルーターの生成（戻り値は<code className="text-cyan-300">*chi.Mux</code>。<code className="text-cyan-300">chi.Router</code>と<code className="text-cyan-300">http.Handler</code>の両インターフェースを実装）</li>
          <li><code className="text-cyan-300">r.Use(middleware)</code> — <code className="text-cyan-300">func(http.Handler) http.Handler</code>型をそのまま渡せる</li>
          <li><code className="text-cyan-300">r.Route("/users", func(r chi.Router) {"{...}"})</code> — ネストしたルーティング</li>
          <li><code className="text-cyan-300">chi.URLParam(r, "id")</code> — パスパラメータの取得</li>
          <li>依存パッケージがルーティング機能に限定され、外部依存が少ない</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">最小のchiサーバー</h2>
        <p className="text-gray-400 mb-4">
          最終的に<code className="text-cyan-300">http.ListenAndServe(addr, r)</code>にそのまま渡せるのがchiの特徴です。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    chiCode := ` + "`" + `package main

import (
    "net/http"

    "github.com/go-chi/chi/v5"
    "github.com/go-chi/chi/v5/middleware"
)

func main() {
    r := chi.NewRouter()
    r.Use(middleware.Logger)
    r.Use(middleware.Recoverer)

    r.Get("/ping", func(w http.ResponseWriter, req *http.Request) {
        w.Write([]byte("pong"))
    })

    http.ListenAndServe(":8080", r)
}
` + "`" + `

    fmt.Println("=== chi: 最小のAPIサーバー ===")
    fmt.Println(chiCode)
}`}
          expectedOutput={`=== chi: 最小のAPIサーバー ===
package main

import (
    "net/http"

    "github.com/go-chi/chi/v5"
    "github.com/go-chi/chi/v5/middleware"
)

func main() {
    r := chi.NewRouter()
    r.Use(middleware.Logger)
    r.Use(middleware.Recoverer)

    r.Get("/ping", func(w http.ResponseWriter, req *http.Request) {
        w.Write([]byte("pong"))
    })

    http.ListenAndServe(":8080", r)
}
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">http.Handlerそのもの、を実際に動かす</h2>
        <p className="text-gray-400 mb-4">
          chiの<code className="text-cyan-300">r.Use(middleware)</code>は、実体としてはただの
          「<code className="text-cyan-300">http.Handler</code>をラップする関数」です。
          net/httpだけを使って、chiが内部でやっていることと同じ処理を実際に動かしてみます。
        </p>
        <GoEditor
          defaultCode={`package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

// chiのミドルウェアの型そのもの
type Middleware func(http.Handler) http.Handler

func logger(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        fmt.Printf("request: %s %s\\n", r.Method, r.URL.Path)
        next.ServeHTTP(w, r)
    })
}

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /ping", func(w http.ResponseWriter, r *http.Request) {
        w.Write([]byte("pong"))
    })

    // r.Use(middleware.Logger) はまさにこの「http.Handlerをラップする」操作
    var handler http.Handler = mux
    handler = logger(handler)

    req := httptest.NewRequest("GET", "/ping", nil)
    rec := httptest.NewRecorder()
    handler.ServeHTTP(rec, req)

    fmt.Println("ステータス:", rec.Code)
    fmt.Println("ボディ:", rec.Body.String())
}`}
          expectedOutput={`request: GET /ping
ステータス: 200
ボディ: pong
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">パスパラメータの互換的な扱い方</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-cyan-300">chi.URLParam(r, "id")</code>は、Go 1.22で追加された標準の
          <code className="text-cyan-300">r.PathValue("id")</code>とほぼ同じ役割を果たします。
        </p>
        <GoEditor
          defaultCode={`package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func main() {
    // chi: r.Get("/users/{id}", func(w, req) { id := chi.URLParam(req, "id") ... })
    mux := http.NewServeMux()
    mux.HandleFunc("GET /users/{id}", func(w http.ResponseWriter, r *http.Request) {
        id := r.PathValue("id")
        fmt.Fprintf(w, "user_id=%s", id)
    })

    req := httptest.NewRequest("GET", "/users/99", nil)
    rec := httptest.NewRecorder()
    mux.ServeHTTP(rec, req)

    fmt.Println("ステータス:", rec.Code)
    fmt.Println("ボディ:", rec.Body.String())
}`}
          expectedOutput={`ステータス: 200
ボディ: user_id=99
`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="chi-router" />
      </div>
      <LessonNav lessons={lessons} currentId="chi-router" basePath="/learn/frameworks" />
    </div>
  );
}
