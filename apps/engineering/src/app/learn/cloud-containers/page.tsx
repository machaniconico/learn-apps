import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("cloud-containers");

const quizQuestions: QuizQuestion[] = [
  {
    question: "コンテナが仮想マシン(VM)と比べて起動が速く軽量である主な理由はどれか？",
    options: [
      "コンテナごとに専用のゲストOSを起動せず、ホストOSのカーネルを共有しているため",
      "コンテナはCPUやメモリを一切消費しないため",
      "コンテナはセキュリティ機能をすべて無効化しているため",
      "コンテナはネットワーク通信を行わないため",
    ],
    answer: 0,
    explanation: "仮想マシンはハイパーバイザ上にゲストOSを丸ごと載せますが、コンテナはホストOSのカーネルを共有しプロセスを隔離するため、軽量かつ高速に起動できます。",
  },
  {
    question: "Dockerにおける「イメージ」と「コンテナ」の関係として最も適切な説明はどれか？",
    options: [
      "イメージは実行中のプロセスであり、コンテナはその設計図である",
      "イメージはアプリと実行環境をまとめた読み取り専用の設計図(テンプレート)、コンテナはそれを起動した実体である",
      "イメージとコンテナは同じ意味の別名である",
      "1つのイメージから起動できるコンテナは常に1つだけである",
    ],
    answer: 1,
    explanation: "イメージは実行環境を固めた不変のテンプレートで、コンテナはそのイメージから作成・起動される実行インスタンスです。1つのイメージから複数コンテナを起動できます。",
  },
  {
    question: "Dockerfileでビルドキャッシュを効率よく活かすための記述順として適切なのはどれか？",
    options: [
      "毎回変更されるアプリケーションコードを先にCOPYし、その後に依存パッケージをインストールする",
      "キャッシュを効かせるためにすべての命令を1行のRUNにまとめる必要はないが、順序はどれでも同じである",
      "変更頻度の低いベースイメージや依存関係ファイル(package.json等)のコピー・インストールを先に書き、変更頻度の高いソースコードのCOPYを後に書く",
      "Dockerfileの末尾にFROM命令を書く",
    ],
    answer: 2,
    explanation: "Dockerのレイヤーキャッシュは変更があった命令以降がすべて無効化されます。変更頻度の低い依存インストールを上に、頻繁に変わるアプリコードのCOPYを下に置くことでビルドを高速化できます。",
  },
  {
    question: "マルチステージビルド(Multi-stage build)を使う主な目的はどれか？",
    options: [
      "ビルド用ツールやコンパイラを最終イメージから除外し、軽量かつ攻撃面の小さい本番イメージを作ること",
      "1つのコンテナ内で複数のOSを同時に起動すること",
      "Docker Composeを使わずにデータベースを永続化すること",
      "ビルド時間を常にゼロにすること",
    ],
    answer: 0,
    explanation: "マルチステージビルドでは、ビルド専用ステージで生成した成果物だけを軽量な実行用ステージへコピーすることで、イメージサイズ削減とセキュリティ向上を両立できます。",
  },
  {
    question: "Docker Composeで定義したサービス間（例: app と db）が通信する際のホスト名として正しいのはどれか？",
    options: [
      "常に localhost を使えば別コンテナのDBに接続できる",
      "compose.yamlで定義したサービス名（例: db）をホスト名として接続できる",
      "毎回コンテナのIPアドレスを手動で調べてコードに直書きする",
      "ホストマシンのMACアドレスを指定する",
    ],
    answer: 1,
    explanation: "Docker Composeはデフォルトで専用ネットワークを作成し、内部DNSでサービス名を解決します。そのため app コンテナからはホスト名 db でデータベースに接続できます。",
  },
  {
    question: "クラウドのサービスモデル(IaaS・PaaS・サーバーレス)のうち、OSパッチ適用やランタイム管理までクラウド事業者に任せ、開発者がコードと設定に集中しやすいのはどれか？",
    options: [
      "オンプレミス",
      "IaaS",
      "PaaSやサーバーレス(FaaS等)",
      "物理サーバーのハウジング",
    ],
    answer: 2,
    explanation: "IaaSではOSやミドルウェアの管理を自社で行う必要がありますが、PaaSやサーバーレスではインフラやOSの管理をクラウド事業者に委ね、アプリケーション開発に集中できます。",
  },
  {
    question: "IaC(Infrastructure as Code)で宣言的(Declarative)なツール（例: Terraform）を使うメリットとして最も適切なのはどれか？",
    options: [
      "本番環境のコンソールを直接クリックして変更した履歴が自動でドキュメント化される",
      "「あるべき構成」をコードで記述し、適用前に差分(plan)を確認・レビューでき、環境を再現性高く構築できる",
      "インフラの知識が一切不要になり、セキュリティ設定も自動で完璧になる",
      "クラウド利用料が自動的に無料になる",
    ],
    answer: 1,
    explanation: "IaCによりインフラ構成をGit管理・コードレビューでき、terraform planのような差分確認を経て安全かつ再現性高く環境を構築・変更できます。",
  },
  {
    question: "クラウドの従量課金モデルで予期せぬ高額請求を防ぐための基本対策として適切でないものはどれか？",
    options: [
      "予算アラート(Billing Alert)を設定し、しきい値を超えたら通知されるようにする",
      "開発・検証用の不要なインスタンスや未使用ストレージを定期的に棚卸し・削除する",
      "本番環境のピーク負荷に備えて、開発環境も常に最大スペックで24時間稼働させ続ける",
      "トラフィック変動に合わせてリソースを自動増減させるオートスケーリングを活用する",
    ],
    answer: 2,
    explanation: "開発環境を常に最大スペックで24時間動かし続けると無駄なコストが膨らみます。夜間停止や最小スペック運用、オートスケール、予算アラートの組み合わせが重要です。",
  },
];

export default function CloudContainersCategoryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-indigo-400 mb-2">コンテナ・クラウド基礎</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="intermediate" />
          <span className="text-gray-500 text-sm">6レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          現代のWeb開発・運用に欠かせないDockerコンテナとクラウドインフラの基礎を学びます。
          「自分のPCでは動くのに本番で動かない」を解消するコンテナ技術から、Dockerfile・Docker Composeの実践、
          IaaS/PaaS/サーバーレスの選び方、IaC、コスト意識を持ったクラウド設計まで体系的に身につけましょう。
        </p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId="cloud-containers" totalLessons={6} color="indigo" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/cloud-containers" color="indigo" />
      </section>

      <section className="mb-12 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">このカテゴリで学ぶこと</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          アプリケーションはコードを書くだけでは価値を届けられません。開発環境・検証環境・本番環境で
          同じように動き、安全かつ継続的に運用できる土台が必要です。このカテゴリでは、
          <strong className="text-indigo-400">コンテナによる再現性の高い実行環境</strong>と
          <strong className="text-indigo-400">クラウドの特性を活かしたインフラ設計</strong>を6つのステップで学びます。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128230;</div>
            <h3 className="font-semibold text-white mb-1">コンテナで環境を揃える</h3>
            <p className="text-sm text-gray-400">Docker・Dockerfile・Composeで誰のPCでも同じ開発環境を再現する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9729;&#65039;</div>
            <h3 className="font-semibold text-white mb-1">クラウドの仕組みと選定軸</h3>
            <p className="text-sm text-gray-400">IaaS/PaaS/サーバーレスの違いと責任共有モデルを理解して選ぶ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128200;</div>
            <h3 className="font-semibold text-white mb-1">コード化とコスト設計</h3>
            <p className="text-sm text-gray-400">IaCで安全に変更を管理し、従量課金を意識したリソース設計を行う</p>
          </div>
        </div>
      </section>

      <Quiz questions={quizQuestions} color="indigo" />
    </div>
  );
}
