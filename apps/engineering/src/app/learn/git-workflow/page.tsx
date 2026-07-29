import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("git-workflow");

const quizQuestions: QuizQuestion[] = [
  {
    question: "現代のWebサービス開発で主流となっているブランチ戦略の傾向として正しいものはどれか？",
    options: [
      "リリースごとに長期間分岐したリリースブランチを大量に維持するGit Flowが常に最適",
      "mainブランチを常にリリース可能な状態に保ち、短命なフィーチャーブランチで頻繁に統合するGitHub Flow/トランクベース開発が主流",
      "ブランチを一切使わずmainに直接コミットし続けることが推奨される",
      "ブランチ戦略はCI/CDと無関係なので何でもよい",
    ],
    answer: 1,
    explanation: "デプロイ頻度が高い現代の開発では、mainを常にデプロイ可能に保ち短命なブランチで頻繁に統合するGitHub Flowやトランクベース開発が広く採用されています。",
  },
  {
    question: "atomicなコミット（意味のある単位のコミット）の利点はどれか？",
    options: [
      "コミット数が減ってリポジトリの容量が節約できる",
      "コミットメッセージを書く手間がなくなる",
      "レビューを省略できるようになる",
      "git bisectやrevertで、問題の原因や取り消し対象を1コミット単位で特定・操作しやすくなる",
    ],
    answer: 3,
    explanation: "1コミットが1つの論理的変更にまとまっていると、bisectでの原因特定やrevertでの取り消しがしやすくなります。",
  },
  {
    question: "小さなプルリクエストが推奨される理由はどれか？",
    options: [
      "小さいPRはCIをスキップできるため",
      "コミットメッセージを書かなくてよくなるため",
      "GitHubの仕様上、大きなPRはエラーになるため",
      "レビューにかかる時間が短くなり、フィードバックが具体的になりやすいため",
    ],
    answer: 3,
    explanation: "変更が大きいほどレビューが雑になりがちで、小さなPRはレビュー時間の短縮と具体的なフィードバックにつながります。",
  },
  {
    question: "マージコンフリクトが起きる根本的な仕組みとして正しいものはどれか？",
    options: [
      "同じファイルの同じ箇所を異なる変更が同時に修正しようとし、3-way mergeで自動統合できないため",
      "Gitがランダムにファイルを破損させるため",
      "コミットメッセージが長すぎるため",
      "ブランチ名が重複しているため",
    ],
    answer: 0,
    explanation: "コンフリクトは、共通の祖先から分岐した2つの変更が同じ箇所を異なる内容に変更し、自動マージのアルゴリズムが統合先を判断できない場合に発生します。",
  },
  {
    question: "セマンティックバージョニング（MAJOR.MINOR.PATCH）でMAJORバージョンを上げるべきタイミングはどれか？",
    options: [
      "バグを修正したとき",
      "後方互換性を壊す変更を行ったとき",
      "ドキュメントだけを修正したとき",
      "後方互換性を保ったまま機能を追加したとき",
    ],
    answer: 1,
    explanation: "MAJORバージョンは後方互換性を壊す変更を行った際に上げます。MINORは互換性のある機能追加、PATCHはバグ修正に対応します。",
  },
  {
    question: "git resetとgit revertの使い分けとして適切なものはどれか？",
    options: [
      "resetは常にリモートリポジトリにも安全に使える",
      "公開済み（他の人がpull済み）の履歴を取り消す際は、履歴を書き換えないrevertを使う",
      "どちらも常に同じ結果になるため使い分ける必要はない",
      "revertはローカルの未コミット変更を消すために使う",
    ],
    answer: 1,
    explanation: "resetは履歴自体を書き換えるため共有済みの履歴に使うと他の人と食い違いが生じます。公開済みの変更を打ち消すには、新しい取り消しコミットを追加するrevertが安全です。",
  },
  {
    question: "git reflogが役立つ場面として適切なものはどれか？",
    options: [
      "CIのビルドログを確認する場面",
      "コミットメッセージのスペルチェックをする場面",
      "リモートリポジトリのIssueを検索する場面",
      "誤ってresetやブランチ削除をしてしまった後、HEADの移動履歴から失ったコミットを見つけて復旧する場面",
    ],
    answer: 3,
    explanation: "reflogはHEADやブランチ参照の移動履歴を記録しており、誤った操作で見えなくなったコミットを見つけて復旧する際に役立ちます。",
  },
  {
    question: "Draft PR（下書きプルリクエスト）を活用する目的として適切なものはどれか？",
    options: [
      "CIのテストを実行させないようにするため",
      "レビューを完全にスキップしてマージするため",
      "実装途中でも早い段階で方向性の確認や進捗共有ができ、大きな手戻りを防ぐため",
      "コミットメッセージを省略してよいことにするため",
    ],
    answer: 2,
    explanation: "Draft PRは実装途中の状態を早期に共有し、設計方針のフィードバックを得ることで、後になってからの大きな手戻りを防ぐために活用します。",
  },
];

export default function GitWorkflowCategoryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-orange-400 mb-2">Git運用</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="beginner" />
          <span className="text-gray-500 text-sm">6レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          チーム開発を支えるバージョン管理の実務を学びます。ブランチ戦略、コミットの作法、
          プルリクエストとレビュー、コンフリクトの解消、リリース管理、履歴の修復まで、
          現代のGitHub Flow / トランクベース開発の実務感に基づいて学んでいきます。
        </p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId="git-workflow" totalLessons={lessons.length} color="orange" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全{lessons.length}レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/git-workflow" color="orange" />
      </section>

      <section className="mb-12 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このカテゴリで学ぶこと</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Gitはコマンドの使い方だけを覚えても、チーム開発でうまく機能するとは限りません。
          「なぜそのブランチ戦略を選ぶのか」「なぜコミットを分割するのか」といった、
          <strong className="text-orange-400">チームで安全かつ効率的に協業するための考え方</strong>を
          中心に学んでいきます。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#127807;</div>
            <h3 className="font-semibold text-white mb-1">ブランチとコミットの作法</h3>
            <p className="text-sm text-gray-400">チームに合ったブランチ戦略と、読みやすい履歴の残し方</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128172;</div>
            <h3 className="font-semibold text-white mb-1">レビューと協業</h3>
            <p className="text-sm text-gray-400">良いPRの作り方と、コンフリクトを安全に解消する手順</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128737;&#65039;</div>
            <h3 className="font-semibold text-white mb-1">リリースと復旧</h3>
            <p className="text-sm text-gray-400">バージョニングの考え方と、誤った操作からの安全な復旧方法</p>
          </div>
        </div>
      </section>

      <Quiz questions={quizQuestions} color="orange" />
    </div>
  );
}
