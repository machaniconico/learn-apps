import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { GoEditor } from "@/components/go-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function EchoIntroPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-yellow-400 text-sm font-semibold">フレームワーク入門 レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Echo入門</h1>
        <p className="text-gray-400">Echoの特徴・ルーティング・エラーハンドリングを学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Echoとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-cyan-300">echo</code>はginと並んで人気のあるWebフレームワークです。
          統一された<code className="text-cyan-300">echo.Context</code>インターフェースと、
          一元化されたエラーハンドリングの仕組みが特徴です。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li><code className="text-cyan-300">echo.New()</code> — Echoインスタンスの生成</li>
          <li><code className="text-cyan-300">e.GET/POST(path, handler)</code> — ハンドラは<code className="text-cyan-300">error</code>を返す関数</li>
          <li><code className="text-cyan-300">echo.HTTPError</code> — ステータスコード付きのエラー型</li>
          <li><code className="text-cyan-300">e.HTTPErrorHandler</code> — 全ハンドラのエラーを一箇所で処理</li>
          <li><code className="text-cyan-300">c.Bind(&amp;v)</code> — リクエストボディを構造体・マップにバインド</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">最小のEchoサーバー</h2>
        <p className="text-gray-400 mb-4">
          Echoのハンドラはginと違い<code className="text-cyan-300">error</code>を返す関数です。
          これがEchoのエラーハンドリング設計の土台になっています。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    echoCode := ` + "`" + `package main

import "github.com/labstack/echo/v4"

func main() {
    e := echo.New()
    e.GET("/hello", func(c echo.Context) error {
        return c.JSON(200, map[string]string{"message": "hello"})
    })
    e.Logger.Fatal(e.Start(":8080"))
}
` + "`" + `

    fmt.Println("=== Echo: 最小のAPIサーバー ===")
    fmt.Println(echoCode)
}`}
          expectedOutput={`=== Echo: 最小のAPIサーバー ===

package main

import "github.com/labstack/echo/v4"

func main() {
    e := echo.New()
    e.GET("/hello", func(c echo.Context) error {
        return c.JSON(200, map[string]string{"message": "hello"})
    })
    e.Logger.Fatal(e.Start(":8080"))
}
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">一元化されたエラーハンドリング</h2>
        <p className="text-gray-400 mb-4">
          ハンドラが<code className="text-cyan-300">echo.NewHTTPError(code, message)</code>を返すと、
          <code className="text-cyan-300">e.HTTPErrorHandler</code>が一箇所でレスポンス形式に変換します。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    echoCode := ` + "`" + `e.HTTPErrorHandler = func(err error, c echo.Context) {
    code := http.StatusInternalServerError
    if he, ok := err.(*echo.HTTPError); ok {
        code = he.Code
    }
    c.JSON(code, echo.Map{"error": err.Error()})
}

e.GET("/users/:id", func(c echo.Context) error {
    id := c.Param("id")
    if id == "0" {
        return echo.NewHTTPError(http.StatusNotFound, "user not found")
    }
    return c.JSON(http.StatusOK, echo.Map{"id": id})
})
` + "`" + `
    fmt.Println("=== Echo: 一元化されたエラーハンドリング ===")
    fmt.Println(echoCode)
}`}
          expectedOutput={`=== Echo: 一元化されたエラーハンドリング ===
e.HTTPErrorHandler = func(err error, c echo.Context) {
    code := http.StatusInternalServerError
    if he, ok := err.(*echo.HTTPError); ok {
        code = he.Code
    }
    c.JSON(code, echo.Map{"error": err.Error()})
}

e.GET("/users/:id", func(c echo.Context) error {
    id := c.Param("id")
    if id == "0" {
        return echo.NewHTTPError(http.StatusNotFound, "user not found")
    }
    return c.JSON(http.StatusOK, echo.Map{"id": id})
})
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">同じ考え方を標準ライブラリで再現</h2>
        <p className="text-gray-400 mb-4">
          「エラーからステータスコードを取り出して一箇所でレスポンスを組み立てる」という考え方は、
          <code className="text-cyan-300">errors.As</code>を使えば標準ライブラリだけで再現できます。
        </p>
        <GoEditor
          defaultCode={`package main

import (
    "encoding/json"
    "errors"
    "fmt"
)

type httpError struct {
    Code    int
    Message string
}

func (e *httpError) Error() string { return e.Message }

func newHTTPError(code int, msg string) error {
    return &httpError{Code: code, Message: msg}
}

func handleUser(id string) (int, string) {
    if id == "0" {
        err := newHTTPError(404, "user not found")
        var he *httpError
        code := 500
        if errors.As(err, &he) {
            code = he.Code
        }
        body, _ := json.Marshal(map[string]string{"error": err.Error()})
        return code, string(body)
    }
    body, _ := json.Marshal(map[string]string{"id": id})
    return 200, string(body)
}

func main() {
    for _, id := range []string{"7", "0"} {
        code, body := handleUser(id)
        fmt.Printf("id=%s -> %d %s\\n", id, code, body)
    }
}`}
          expectedOutput={`id=7 -> 200 {"id":"7"}
id=0 -> 404 {"error":"user not found"}
`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="echo-intro" />
      </div>
      <LessonNav lessons={lessons} currentId="echo-intro" basePath="/learn/frameworks" />
    </div>
  );
}
