import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { GoEditor } from "@/components/go-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function WebFrameworksOverviewPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-yellow-400 text-sm font-semibold">フレームワーク入門 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Goウェブフレームワークの全体像</h1>
        <p className="text-gray-400">net/http標準ライブラリとの関係、gin・echo・chi・fiberの位置づけを学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Goにおけるフレームワークの立ち位置</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          多くの言語ではウェブフレームワークが「必須」ですが、Goは<code className="text-cyan-300">net/http</code>だけで
          本番運用に耐えるHTTPサーバーを書けます。フレームワークは主にルーティングDSL・ミドルウェアチェーン・
          JSONバインディング・バリデーション・エラーハンドリングの「型」を提供する追加レイヤーです。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li><code className="text-cyan-300">net/http</code> — 標準ライブラリ、追加依存なしでHTTPサーバーを構築可能</li>
          <li><code className="text-cyan-300">gin</code> — radix treeベースの高速ルーティングとJSONバインディング</li>
          <li><code className="text-cyan-300">echo</code> — 統一されたコンテキストAPIとエラーハンドリング</li>
          <li><code className="text-cyan-300">chi</code> — net/httpとの完全互換を掲げる軽量ルーター</li>
          <li><code className="text-cyan-300">fiber</code> — Express.js風API、基盤はfasthttp（net/http非互換）</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">標準ライブラリだけで書けるAPI</h2>
        <p className="text-gray-400 mb-4">
          <code className="text-cyan-300">net/http</code>と<code className="text-cyan-300">encoding/json</code>だけで、
          JSONを返すハンドラを実装できます。フレームワークが提供する機能の多くは、これを土台にしています。
        </p>
        <GoEditor
          defaultCode={`package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
)

type pingResponse struct {
    Message string \`json:"message"\`
}

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("/ping", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(pingResponse{Message: "pong"})
    })

    // httptestでサーバーを起動せずにハンドラを直接テストできる
    req := httptest.NewRequest("GET", "/ping", nil)
    rec := httptest.NewRecorder()
    mux.ServeHTTP(rec, req)

    fmt.Println("ステータス:", rec.Code)
    fmt.Println("Content-Type:", rec.Header().Get("Content-Type"))
    fmt.Print("ボディ: ", rec.Body.String())
}`}
          expectedOutput={`ステータス: 200
Content-Type: application/json
ボディ: {"message":"pong"}
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">フレームワークが解決したい課題</h2>
        <p className="text-gray-400 mb-4">
          エンドポイントが増えるほど、標準ライブラリだけでは繰り返しの多いコードになりがちです。
          フレームワークはこの繰り返しをAPIとして抽象化します。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    painPoints := []struct {
        problem  string
        solution string
    }{
        {"パスパラメータの取り出し", "gin/echo/chiは /users/:id のような記法を標準サポート"},
        {"JSONのバインド + バリデーション", "gin: c.ShouldBindJSON、echo: c.Bind でタグ検証まで一気通貫"},
        {"共通ミドルウェアの適用", "ルートグループ単位でロギング・認証をまとめて適用できる"},
        {"エラーレスポンスの統一", "echoのHTTPErrorHandlerのように一箇所でフォーマットを揃えられる"},
    }

    fmt.Println("=== net/httpだけだと繰り返しがちな処理 ===")
    for _, p := range painPoints {
        fmt.Printf("\\n課題: %s\\n対応: %s\\n", p.problem, p.solution)
    }
}`}
          expectedOutput={`=== net/httpだけだと繰り返しがちな処理 ===

課題: パスパラメータの取り出し
対応: gin/echo/chiは /users/:id のような記法を標準サポート

課題: JSONのバインド + バリデーション
対応: gin: c.ShouldBindJSON、echo: c.Bind でタグ検証まで一気通貫

課題: 共通ミドルウェアの適用
対応: ルートグループ単位でロギング・認証をまとめて適用できる

課題: エラーレスポンスの統一
対応: echoのHTTPErrorHandlerのように一箇所でフォーマットを揃えられる
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">http.Handlerという共通言語</h2>
        <p className="text-gray-400 mb-4">
          gin・echo・chiはいずれも最終的に<code className="text-cyan-300">http.Handler</code>（<code className="text-cyan-300">ServeHTTP(w, r)</code>）
          を実装しており、net/httpのサーバーにそのまま接続できます。fiberだけはfasthttpという別の土台で動くため、この互換性がありません。
        </p>
        <GoEditor
          defaultCode={`package main

import (
    "fmt"
    "net/http"
)

// 多くのフレームワークが最終的に満たすインターフェース
type Handler interface {
    ServeHTTP(w http.ResponseWriter, r *http.Request)
}

func describe(name string, h http.Handler) {
    _ = h // http.Handlerを実装していることの確認
    fmt.Printf("%-6s は http.Handler を満たす → http.ListenAndServe(addr, %s) にそのまま渡せる\\n", name, name)
}

func main() {
    mux := http.NewServeMux()
    describe("net/http", mux)
    describe("gin", mux)  // gin.Engine も http.Handler を実装
    describe("echo", mux) // echo.Echo も http.Handler を実装
    describe("chi", mux)  // chi.Router も http.Handler を実装

    fmt.Println("\\nfiber だけは fasthttp 独自の型のため、net/http とは互換性がない")
}`}
          expectedOutput={`net/http は http.Handler を満たす → http.ListenAndServe(addr, net/http) にそのまま渡せる
gin    は http.Handler を満たす → http.ListenAndServe(addr, gin) にそのまま渡せる
echo   は http.Handler を満たす → http.ListenAndServe(addr, echo) にそのまま渡せる
chi    は http.Handler を満たす → http.ListenAndServe(addr, chi) にそのまま渡せる

fiber だけは fasthttp 独自の型のため、net/http とは互換性がない
`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="web-frameworks-overview" />
      </div>
      <LessonNav lessons={lessons} currentId="web-frameworks-overview" basePath="/learn/frameworks" />
    </div>
  );
}
