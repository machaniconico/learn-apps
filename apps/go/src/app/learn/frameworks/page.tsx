import { GoEditor } from "@/components/go-editor";
import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

const quizQuestions: QuizQuestion[] = [
  {
    question: "Goの標準ライブラリでHTTPサーバーを構築する際の基盤となるパッケージは？",
    options: ["net/rpc", "net/http", "encoding/json", "context"],
    answer: 1,
    explanation: "net/httpはHTTPサーバー・クライアントの両方を提供する標準パッケージで、多くのフレームワークもこの上に構築されています。",
  },
  {
    question: "Ginのルーティングが高速だと言われる理由は？",
    options: ["ハッシュマップの全探索", "radix tree（基数木）ベースのルーター", "正規表現を毎回コンパイルするから", "ルートを線形リストで管理するから"],
    answer: 1,
    explanation: "Ginはhttprouter系のradix treeベースのルーターを採用しており、パスの共通接頭辞をまとめて効率的にマッチングします。",
  },
  {
    question: "Ginでミドルウェアから次のハンドラへ処理を渡すために呼ぶメソッドは？",
    options: ["c.Abort()", "c.Next()", "c.JSON()", "c.Bind()"],
    answer: 1,
    explanation: "c.Next()を呼ぶことで、後続のミドルウェアやハンドラに処理を委譲できます。呼ばなければチェーンはそこで止まります。",
  },
  {
    question: "Echoでエラー処理を一元化する仕組みは？",
    options: ["panic/recoverのみで対応する", "カスタムHTTPErrorHandler", "goroutineでエラーを握りつぶす", "Echoにエラー処理機能はない"],
    answer: 1,
    explanation: "Echoはe.HTTPErrorHandlerを差し替えることで、全ハンドラのエラーを一箇所で一貫したレスポンスに変換できます。",
  },
  {
    question: "chiフレームワークのミドルウェアの型は標準ライブラリのどの型と互換性がありますか？",
    options: ["http.HandlerFuncのみ", "func(http.Handler) http.Handler", "interface{}", "context.Context"],
    answer: 1,
    explanation: "chiのミドルウェアはfunc(http.Handler) http.Handler型で、net/httpのハンドラをラップする標準的なパターンそのものです。",
  },
  {
    question: "GORMの特徴として正しいものは？",
    options: ["SQLを書かずActiveRecordパターンでDB操作できる", "コンパイル時にSQLを型検証する", "コード生成ツールが必須である", "リフレクションを一切使わない"],
    answer: 0,
    explanation: "GORMはdb.Create・db.Firstなどのメソッドチェーンで、生SQLを書かずにデータベース操作を行えるORMです。",
  },
  {
    question: "sqlcの設計思想として正しいものは？",
    options: ["ランタイムでSQLを組み立てる", "SQLを書き、コンパイル時に型安全なコードを生成する", "ORMの薄いラッパーである", "マイグレーションを自動生成するツールである"],
    answer: 1,
    explanation: "sqlcは開発者が書いた生SQLを解析し、型安全なGoコードを事前生成します。ランタイムのリフレクションやクエリビルダーを使いません。",
  },
  {
    question: "小規模なAPIで外部フレームワークを使わずnet/httpのみで実装する主な利点は？",
    options: ["依存が増えて保守性が上がる", "依存が少なく学習コストとバイナリサイズを抑えられる", "自動的にフレームワークより高速になる", "標準ライブラリの方が機能が多い"],
    answer: 1,
    explanation: "net/httpのみで完結させると外部依存がゼロになり、バージョンアップの互換性リスクや学習コストを抑えられます。",
  },
];

export default function FrameworksPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-yellow-400 mb-2">フレームワーク入門</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="advanced" />
          <span className="text-gray-500 text-sm">7レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          Goのウェブフレームワークを学びます。net/http標準ライブラリとの関係を出発点に、
          Gin・Echo・chiといった主要フレームワークの設計思想とAPI、GORM・sqlcによるデータ層の扱い、
          そしてどんな場面でフレームワークを選ぶべきかの判断基準までを習得します。
        </p>
      </div>
      <div className="mb-8">
        <ProgressBar categoryId="frameworks" totalLessons={7} color="yellow" />
      </div>
      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全7レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/frameworks" color="yellow" categoryId="frameworks" />
      </section>
      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">Goウェブフレームワーク比較</h2>
        <p className="text-gray-400 mb-4">
          いずれも土台には<code className="text-yellow-300">net/http</code>がありますが、
          ルーティングの実装方式や提供する機能には違いがあります（fiberのみ<code className="text-yellow-300">fasthttp</code>で非互換）。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    frameworks := []struct {
        name    string
        base    string
        feature string
    }{
        {"net/http", "標準ライブラリ", "追加依存ゼロ、ServeMuxで基本ルーティング"},
        {"gin", "net/http（httprouter系）", "radix treeによる高速ルーティング + JSONバインディング"},
        {"echo", "net/http", "統一エラーハンドラ + 豊富な公式ミドルウェア"},
        {"chi", "net/http", "http.Handler完全互換、依存最小の軽量ルーター"},
        {"fiber", "fasthttp（net/http非互換）", "Express.js風API、高スループット志向"},
    }

    fmt.Println("=== Goウェブフレームワーク比較 ===")
    for _, f := range frameworks {
        fmt.Printf("\\n%s\\n  基盤: %s\\n  特徴: %s\\n", f.name, f.base, f.feature)
    }
}`}
          expectedOutput={`=== Goウェブフレームワーク比較 ===

net/http
  基盤: 標準ライブラリ
  特徴: 追加依存ゼロ、ServeMuxで基本ルーティング

gin
  基盤: net/http（httprouter系）
  特徴: radix treeによる高速ルーティング + JSONバインディング

echo
  基盤: net/http
  特徴: 統一エラーハンドラ + 豊富な公式ミドルウェア

chi
  基盤: net/http
  特徴: http.Handler完全互換、依存最小の軽量ルーター

fiber
  基盤: fasthttp（net/http非互換）
  特徴: Express.js風API、高スループット志向
`}
        />
      </section>
      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">フレームワーク選びの軸</h2>
        <p className="text-gray-400 mb-4">
          「どれが一番良いか」ではなく「何を優先するか」で選びます。判断軸を整理してみましょう。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    criteria := []struct {
        axis   string
        detail string
    }{
        {"依存の少なさ", "外部パッケージを増やしたくない → net/http や chi"},
        {"開発速度", "JSONバインディングやバリデーションが欲しい → gin や echo"},
        {"パフォーマンス", "極限のスループットが必要 → fiber（ただし非互換に注意）"},
        {"チーム規模", "大人数・大規模API → 規約とエコシステムが整ったフレームワークが有利"},
        {"長期保守", "依存の少なさが安心感になる場面もある → net/http 系"},
    }

    fmt.Println("=== フレームワーク選定の判断軸 ===")
    for _, c := range criteria {
        fmt.Printf("  ・%s\\n      %s\\n", c.axis, c.detail)
    }
}`}
          expectedOutput={`=== フレームワーク選定の判断軸 ===
  ・依存の少なさ
      外部パッケージを増やしたくない → net/http や chi
  ・開発速度
      JSONバインディングやバリデーションが欲しい → gin や echo
  ・パフォーマンス
      極限のスループットが必要 → fiber（ただし非互換に注意）
  ・チーム規模
      大人数・大規模API → 規約とエコシステムが整ったフレームワークが有利
  ・長期保守
      依存の少なさが安心感になる場面もある → net/http 系
`}
        />
      </section>
      <Quiz questions={quizQuestions} color="yellow" />
    </div>
  );
}
