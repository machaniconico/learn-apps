import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function DocumentationLesson() {
  const lessons = getAllLessons("code-quality");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2 py-1 rounded">コード品質 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">ドキュメンテーション</h1>
        <p className="text-gray-400">README・コードコメント・設計ドキュメントなど、目的に応じたドキュメントの書き分け方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ドキュメントの種類と目的</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ドキュメントは一種類ではありません。<strong className="text-blue-400">読み手が誰で、いつ必要とするか</strong>によって、
          書くべき内容と形式が変わります。目的に合わないドキュメントは、書いても読まれず、
          すぐに実態と乖離して「嘘の情報源」になってしまいます。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">README</h3>
            <p className="text-sm text-gray-300">初めてプロジェクトに触れる人向け。概要・セットアップ・使い方。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">コードコメント</h3>
            <p className="text-sm text-gray-300">そのコードを読む人向け。「なぜ」そう書いたかの背景。</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-blue-400 mb-1">設計ドキュメント</h3>
            <p className="text-sm text-gray-300">意思決定に関わる人向け。選択肢・トレードオフ・理由。</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">良いREADMEの構成</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          READMEは「このプロジェクトに初めて触れた人が迷わず動かせるようになる」ことがゴールです。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`# ① README.md の構成例
# プロジェクト名

1行でこのプロジェクトが何をするものかを説明する。

## セットアップ
\`\`\`bash
npm install
npm run dev
\`\`\`

## 使い方
主要なコマンドや、最初に試すべき操作を書く。

## ディレクトリ構成
迷わないための最小限の地図（詳細はコードを読ませる）。

## 開発への参加方法
テストの実行方法、コーディング規約へのリンクなど。`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          すべての詳細を書き切ろうとせず、<strong className="text-blue-400">「まず動かす」までの最短距離</strong>を示すことに集中します。
          詳細な仕様は別ドキュメントやコードそのものに任せます。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コードコメントの書き方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「何をしているか」はコード自体と良い命名で語らせ、コメントは
          <strong className="text-blue-400">コードだけでは伝わらない背景・理由</strong>を補うために使います。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">冗長なコメント</h3>
            <pre className="text-xs text-gray-300 overflow-x-auto"><code>{`// ユーザーを取得する
const user = getUser(id);`}</code></pre>
          </div>
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <h3 className="font-semibold text-green-400 mb-2">価値のあるコメント</h3>
            <pre className="text-xs text-gray-300 overflow-x-auto"><code>{`// 決済APIの仕様上、キャンセル済み
// ユーザーもここで取得できてしまうため
// 呼び出し側で状態チェックが必須
const user = getUser(id);`}</code></pre>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ドキュメントを腐らせないために</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; コードの変更とドキュメントの更新を同じPRに含める</li>
          <li>&#8226; 実装から自動生成できる部分（APIスキーマ等）は自動生成に任せる</li>
          <li>&#8226; 古くなったドキュメントは削除する勇気を持つ（誤情報より無い方がまし）</li>
          <li>&#8226; 「なぜ」を記録するADR等は変更せず追記していく（歴史として残す）</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <h2 className="text-lg font-bold text-blue-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; ドキュメントは読み手と目的に応じて種類を使い分ける</li>
          <li>&#8226; READMEは「まず動かす」までの最短距離を示す</li>
          <li>&#8226; コメントは「なぜ」を書き、「何を」はコードと命名に語らせる</li>
          <li>&#8226; コード変更とドキュメント更新は同じPRで行い、乖離を防ぐ</li>
        </ul>
      </section>

      <Quiz
        color="blue"
        questions={[
          {
            question: "READMEに書くべき内容として最も適切なものはどれか？",
            options: [
              "すべての関数の実装詳細を1行ずつ解説する",
              "初めてプロジェクトに触れる人が迷わず動かせるようになるための概要とセットアップ手順",
              "開発者個人のToDoリスト",
              "過去に発生したすべてのバグの履歴",
            ],
            answer: 1,
            explanation: "READMEのゴールは初見の人が「まず動かせる」ようになることです。詳細な仕様は別ドキュメントやコードに任せます。",
          },
          {
            question: "コードコメントに書くべき内容として推奨されるものはどれか？",
            options: [
              "コードを読めば分かる「何をしているか」をそのまま日本語に翻訳したもの",
              "コードだけでは伝わらない「なぜそう書いたか」という背景",
              "コミット者の名前と日付だけ",
              "コメントは一切不要なので何も書かない",
            ],
            answer: 1,
            explanation: "「何を」はコードと良い命名が語ります。コメントはそれだけでは伝わらない背景・理由を補うために使います。",
          },
          {
            question: "ドキュメントが実態と乖離してしまう(腐る)ことを防ぐ工夫として適切なものはどれか？",
            options: [
              "ドキュメントは一度書いたら二度と更新しない",
              "コードの変更とドキュメントの更新を同じプルリクエストに含める",
              "ドキュメントはコードとは別のリポジトリで管理し、更新のタイミングをずらす",
              "ドキュメントには常に最新の日付だけ記載しておく",
            ],
            answer: 1,
            explanation: "同じPRで更新することで、コード変更とドキュメント更新の乖離が起きにくくなります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="code-quality" lessonId="documentation" color="blue" />
      <LessonNav lessons={lessons} currentId="documentation" basePath="/learn/code-quality" color="blue" />
    </div>
  );
}
