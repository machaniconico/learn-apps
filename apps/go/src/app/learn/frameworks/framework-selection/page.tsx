import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { GoEditor } from "@/components/go-editor";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("frameworks");

export default function FrameworkSelectionPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-yellow-400 text-sm font-semibold">フレームワーク入門 レッスン7</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">フレームワーク選定基準</h1>
        <p className="text-gray-400">標準ライブラリとフレームワークの使い分けを学びます。</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">「どれが最強か」ではなく「何を優先するか」</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ここまで学んだgin・echo・chi・net/httpにはそれぞれ得意分野があります。
          選定で見るべきなのは性能ベンチマークの数字よりも、プロジェクトの規模・チーム構成・
          長期保守の見通しといった実務上の条件です。
        </p>
        <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
          <li>エンドポイント数が少ない・小規模 → <code className="text-cyan-300">net/http</code>のみで十分なことが多い</li>
          <li>チームが大きい・規約を揃えたい → <code className="text-cyan-300">gin</code>や<code className="text-cyan-300">echo</code>のエコシステムが有利</li>
          <li>net/httpの資産・知識を活かしたい → <code className="text-cyan-300">chi</code>が橋渡しになる</li>
          <li>極限のスループットが必要 → <code className="text-cyan-300">fiber</code>（ただしnet/http非互換という制約を理解した上で）</li>
          <li>長期保守を重視する → 依存が少ないほど将来のアップグレード・移行コストが下がる</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">標準ライブラリで十分なケース・フレームワークが効くケース</h2>
        <p className="text-gray-400 mb-4">
          迷ったときの判断材料を一覧にしてみます。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    cases := []struct {
        situation  string
        choice     string
    }{
        {"エンドポイントが数個の小さなAPI", "net/http のみ"},
        {"社内ツール・プロトタイプ", "net/http か chi"},
        {"REST APIを多人数で長期開発", "gin か echo"},
        {"JSONバインディング・バリデーションを多用", "gin か echo"},
        {"net/httpの資産を活かしつつ薄い便利機能が欲しい", "chi"},
        {"極限のスループットが最優先", "fiber（非互換を理解した上で）"},
    }

    fmt.Println("=== 状況別の選び方 ===")
    for _, c := range cases {
        fmt.Printf("  %s\\n    → %s\\n", c.situation, c.choice)
    }
}`}
          expectedOutput={`=== 状況別の選び方 ===
  エンドポイントが数個の小さなAPI
    → net/http のみ
  社内ツール・プロトタイプ
    → net/http か chi
  REST APIを多人数で長期開発
    → gin か echo
  JSONバインディング・バリデーションを多用
    → gin か echo
  net/httpの資産を活かしつつ薄い便利機能が欲しい
    → chi
  極限のスループットが最優先
    → fiber（非互換を理解した上で）
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">依存を増やすことのコスト</h2>
        <p className="text-gray-400 mb-4">
          フレームワークを追加する判断は「便利さ」と「依存コスト」のトレードオフです。
          何を得て、何を背負うのかを明確にしておきましょう。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func main() {
    tradeoffs := []struct {
        gain string
        cost string
    }{
        {"ルーティングDSLで開発速度が上がる", "フレームワーク独自のAPIを学習する必要がある"},
        {"バリデーション・バインディングが標準装備", "メジャーバージョンアップで破壊的変更に追従が必要"},
        {"公式・コミュニティ製ミドルウェアが豊富", "依存パッケージの脆弱性・保守停止リスクを負う"},
        {"チームの実装スタイルが揃いやすい", "標準ライブラリだけの知識では読めないコードが増える"},
    }

    fmt.Println("=== フレームワーク導入のトレードオフ ===")
    for _, t := range tradeoffs {
        fmt.Printf("\\n得られるもの: %s\\n背負うコスト: %s\\n", t.gain, t.cost)
    }
}`}
          expectedOutput={`=== フレームワーク導入のトレードオフ ===

得られるもの: ルーティングDSLで開発速度が上がる
背負うコスト: フレームワーク独自のAPIを学習する必要がある

得られるもの: バリデーション・バインディングが標準装備
背負うコスト: メジャーバージョンアップで破壊的変更に追従が必要

得られるもの: 公式・コミュニティ製ミドルウェアが豊富
背負うコスト: 依存パッケージの脆弱性・保守停止リスクを負う

得られるもの: チームの実装スタイルが揃いやすい
背負うコスト: 標準ライブラリだけの知識では読めないコードが増える
`}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">簡易な選定ロジックを書いてみる</h2>
        <p className="text-gray-400 mb-4">
          エンドポイント数・チーム規模・速度要件を入力に、推奨を出す簡単な関数で判断基準を整理してみましょう。
        </p>
        <GoEditor
          defaultCode={`package main

import "fmt"

func recommend(endpoints int, teamSize int, needsSpeed bool) string {
    switch {
    case needsSpeed && endpoints > 50:
        return "fiber（fasthttpベース、高スループット。ただしnet/http非互換に注意）"
    case endpoints <= 5 && teamSize <= 2:
        return "net/http のみ（依存ゼロ、学習コストも最小）"
    case teamSize >= 5:
        return "gin または echo（規約とエコシステムでチーム開発を支える）"
    default:
        return "chi（net/http互換を保ちつつ最小限の便利機能を追加）"
    }
}

func main() {
    cases := []struct {
        endpoints  int
        teamSize   int
        needsSpeed bool
    }{
        {3, 1, false},
        {30, 6, false},
        {80, 4, true},
        {15, 3, false},
    }

    fmt.Println("=== 状況別のフレームワーク推奨 ===")
    for _, c := range cases {
        fmt.Printf("エンドポイント数:%d チーム:%d名 速度重視:%v → %s\\n",
            c.endpoints, c.teamSize, c.needsSpeed, recommend(c.endpoints, c.teamSize, c.needsSpeed))
    }
}`}
          expectedOutput={`=== 状況別のフレームワーク推奨 ===
エンドポイント数:3 チーム:1名 速度重視:false → net/http のみ（依存ゼロ、学習コストも最小）
エンドポイント数:30 チーム:6名 速度重視:false → gin または echo（規約とエコシステムでチーム開発を支える）
エンドポイント数:80 チーム:4名 速度重視:true → fiber（fasthttpベース、高スループット。ただしnet/http非互換に注意）
エンドポイント数:15 チーム:3名 速度重視:false → chi（net/http互換を保ちつつ最小限の便利機能を追加）
`}
        />
      </section>

      <div className="mb-8">
        <LessonCompleteButton categoryId="frameworks" lessonId="framework-selection" />
      </div>
      <LessonNav lessons={lessons} currentId="framework-selection" basePath="/learn/frameworks" />
    </div>
  );
}
