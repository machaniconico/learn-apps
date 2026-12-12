import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("team-agile");

const quizQuestions: QuizQuestion[] = [
  {
    question: "アジャイル開発の基本的な考え方として最も適切なものはどれか？",
    options: [
      "プロジェクト開始時に全仕様を確定し、最後まで変更しないこと",
      "短い反復（イテレーション）で動くソフトウェアを届け、フィードバックをもとに継続的に改善すること",
      "ドキュメントを一切書かず、思いついた機能から実装すること",
      "テスト工程をすべて省略して開発速度だけを上げること",
    ],
    answer: 1,
    explanation: "アジャイル開発は、変化を前提として短いサイクルで価値を届け、得られた学びを次の計画に反映し続ける進め方です。",
  },
  {
    question: "スクラムにおけるプロダクトオーナー（PO）の主な役割はどれか？",
    options: [
      "ソースコードのすべてのプルリクエストを承認すること",
      "サーバーの構築や障害対応を単独で行うこと",
      "プロダクトの価値を最大化するため、プロダクトバックログの優先順位を決めること",
      "各メンバーの毎日の勤務時間を管理すること",
    ],
    answer: 2,
    explanation: "プロダクトオーナーは「何を作れば最も価値が大きいか」を判断し、プロダクトバックログの優先順位付けに責任を持ちます。",
  },
  {
    question: "大きなタスクを着手可能な粒度に分解する主なメリットはどれか？",
    options: [
      "作業の見通しが立ち、見積もり精度向上・並列作業・早期の詰まり検知ができる",
      "チケットの枚数が増えて成果が多く見える",
      "コードレビューを省略できるようになる",
      "タスクの担当者同士で会話する必要がなくなる",
    ],
    answer: 0,
    explanation: "適切な粒度に分解することで不明点が早期に明らかになり、進捗の可視化や手戻りの防止につながります。",
  },
  {
    question: "カンバンボードで「WIP（Work In Progress）制限」を設ける目的は何か？",
    options: [
      "チームのメンバー数を減らすため",
      "同時に抱える仕掛かり作業を絞り、タスクの切り替えコストを減らして完了を早めるため",
      "完了したタスクの履歴を削除するため",
      "新しい要望を一切受け付けないようにするため",
    ],
    answer: 1,
    explanation: "仕掛かりタスクが多すぎるとコンテキストスイッチが増えてどれも終わらなくなります。WIP制限は「着手するより完了させる」流れを作る仕組みです。",
  },
  {
    question: "チャットやIssueなどの非同期コミュニケーションで質問するときに最も効果的な書き方はどれか？",
    options: [
      "「ちょっと質問いいですか？」とだけ送り、返事を待ってから本題を書く",
      "エラー画面の言葉だけを貼り、背景や試したことは書かない",
      "結論・背景・試したこと・期待する結果と実際の結果を簡潔にまとめて1回の投稿で伝える",
      "長文で日記のように時系列をすべて書き、質問内容は最後にぼかす",
    ],
    answer: 2,
    explanation: "非同期のやり取りでは往復回数を減らすことが重要です。結論先出しと再現情報・試行内容の共有で、相手が一度で的確に回答できるようになります。",
  },
  {
    question: "レトロスペクティブ（振り返り）を機能させるために最も重要な前提はどれか？",
    options: [
      "失敗の原因となった個人を特定して厳しく追及すること",
      "心理的安全性を保ち、人ではなく仕組みやプロセスに焦点を当てて具体的な改善アクションを決めること",
      "良かったことだけを話し、課題には一切触れないこと",
      "改善案を20個以上出し、全部を次のスプリントで同時に試すこと",
    ],
    answer: 1,
    explanation: "個人攻撃になると問題が隠蔽されてしまいます。安心して本音を話せる場を作り、実行可能な1〜2個の改善アクション（Try）に絞ることが定着のコツです。",
  },
  {
    question: "非エンジニアの関係者に技術的な制約やトレードオフを伝える際の適切な姿勢はどれか？",
    options: [
      "専門用語をそのまま使い、技術的に無理だと断る",
      "技術的な懸念は黙っておき、納期直前に遅延を報告する",
      "ユーザー体験・納期・コスト・リスクといった事業価値の言葉に翻訳し、選択肢と推奨案を提示する",
      "すべての要望に無条件で「できます」と答える",
    ],
    answer: 2,
    explanation: "技術的な事情をそのまま伝えるのではなく、事業への影響や複数の選択肢・トレードオフを示すことで、納得感のある合意形成ができます。",
  },
  {
    question: "エンジニアが新しい技術を学ぶ際に「公式ドキュメント（一次情報）」を優先して参照すべき理由はどれか？",
    options: [
      "個人のブログ記事より常に短く、翻訳も完璧だから",
      "最新バージョンに準拠した正確な仕様や推奨パターン、制約事項が最も信頼できる形で書かれているから",
      "検索エンジンで必ず1番上に表示されるから",
      "コード例をそのままコピーすれば設計を考える必要がないから",
    ],
    answer: 1,
    explanation: "解説記事やQ&Aは古いバージョンや特定環境に依存している場合があります。一次情報である公式ドキュメントにあたる習慣が、正確な理解と問題解決力を育てます。",
  },
];

export default function TeamAgileCategoryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-orange-400 mb-2">チーム開発・アジャイル</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="beginner" />
          <span className="text-gray-500 text-sm">6レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          実務のソフトウェア開発は一人ではなくチームで進めます。アジャイルとスクラムの基本、
          タスク分解と進捗共有、非同期コミュニケーション、振り返り（レトロスペクティブ）、
          非エンジニアとの合意形成、そして学び続けるキャリア戦略まで、現場で信頼されるエンジニアの働き方を身につけましょう。
        </p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId="team-agile" totalLessons={6} color="orange" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/team-agile" color="orange" />
      </section>

      <section className="mb-12 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このカテゴリで学ぶこと</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          どれほど高いコーディング力があっても、認識がズレたまま作ったり、詰まりを一人で抱え込んだりすると
          プロダクトの価値は最大化されません。このカテゴリでは、
          <strong className="text-orange-400">チームで成果を出し続けるための開発プロセスとコミュニケーション技術</strong>を
          体系的に学びます。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128260;</div>
            <h3 className="font-semibold text-white mb-1">アジャイルに回す</h3>
            <p className="text-sm text-gray-400">スクラム・タスク分解・振り返りで継続的に価値を届ける</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128172;</div>
            <h3 className="font-semibold text-white mb-1">伝わるコミュニケーション</h3>
            <p className="text-sm text-gray-400">非同期テキスト術と関係者との合意形成で認識齟齬を防ぐ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128640;</div>
            <h3 className="font-semibold text-white mb-1">自走して成長し続ける</h3>
            <p className="text-sm text-gray-400">一次情報の読み方・アウトプット・キャリア設計の軸を持つ</p>
          </div>
        </div>
      </section>

      <Quiz questions={quizQuestions} color="orange" />
    </div>
  );
}
