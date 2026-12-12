import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("cloud-containers");

export default function DockerBasicsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-indigo-500/20 text-indigo-400 text-xs font-semibold px-2 py-1 rounded">コンテナ・クラウド基礎 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">Dockerとコンテナの基本</h1>
        <p className="text-gray-400">仮想マシンとコンテナの違い、イメージとコンテナの関係、開発環境を揃えるメリットを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜDockerとコンテナが必要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          チーム開発でよくあるトラブルに「<strong className="text-indigo-400">自分のPCでは動くのに、他のメンバーや本番環境では動かない</strong>」という問題があります。
          原因の多くは、OSの違い、Node.jsやPythonのバージョン差、インストールされているシステムライブラリや環境変数の違いといった「実行環境の差異」です。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-indigo-400">コンテナ</strong>は、アプリケーション本体だけでなく、動作に必要なランタイム・ライブラリ・設定ファイルをひとまとめにパッケージし、
          ホストOSから隔離された空間で実行する技術です。<strong className="text-indigo-400">Docker</strong>はそのコンテナを簡単に作成・配布・実行できる代表的なプラットフォームです。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">現場でのメリット</p>
          <p className="text-sm text-gray-300">
            新メンバーが参加したときも、手順書を見ながら何時間もかけてDBや言語バージョンを手動構築する必要がなくなります。
            コマンド1つで全員が同じ環境を立ち上げられ、開発・テスト・本番の環境差異によるバグを大幅に減らせます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">仮想マシン(VM)とコンテナの違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          環境を分離する技術には、以前から使われている<strong className="text-indigo-400">仮想マシン(VM)</strong>もあります。
          両者の決定的な違いは「ゲストOSを丸ごと持つかどうか」です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-indigo-400 mb-2">コンテナ（Dockerなど）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; ホストOSのカーネルを共有し、プロセスやファイルシステムを隔離する</li>
              <li>&#8226; ゲストOSを持たないため、数秒で起動できメモリ消費も少ない</li>
              <li>&#8226; イメージサイズが数十MB〜数百MB程度と軽量で配布しやすい</li>
              <li>&#8226; マイクロサービスやCI/CDでのテスト実行と相性が良い</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-300 mb-2">仮想マシン（VM）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; ハイパーバイザ上でハードウェアを仮想化し、VMごとにゲストOSを起動する</li>
              <li>&#8226; OSの起動が必要なため立ち上がりに数十秒〜数分かかる</li>
              <li>&#8226; メモリやディスク消費が大きく、数GB単位になりやすい</li>
              <li>&#8226; カーネルレベルで強く隔離でき、異なるOSを混在させやすい</li>
            </ul>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          なお、コンテナはLinuxカーネルの機能（Namespaceやcgroups）を利用してプロセスを隔離しています。
          macOSやWindowsでDocker Desktopを使う場合は、裏側で軽量なLinux仮想マシンが動き、その上でLinuxコンテナが実行されています。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">イメージとコンテナとレジストリの関係</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Dockerを使いこなすうえで最初に押さえるべき3つの概念が
          <strong className="text-indigo-400">イメージ</strong>・<strong className="text-indigo-400">コンテナ</strong>・<strong className="text-indigo-400">レジストリ</strong>です。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">イメージ（Image）</p>
              <p className="text-gray-400 text-sm">アプリと実行環境を固めた読み取り専用のテンプレート。オブジェクト指向でいう「クラス」や「設計図」に相当します。</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">コンテナ（Container）</p>
              <p className="text-gray-400 text-sm">イメージから作成され実行されている実体。「インスタンス」に相当し、1つのイメージから同じコンテナをいくつでも起動できます。</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">レジストリ（Registry）</p>
              <p className="text-gray-400 text-sm">イメージを保存・共有する場所。Docker Hub、GitHub Container Registry(GHCR)、AWS ECRなどが代表例です。</p>
            </div>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          コンテナ自体は<strong className="text-indigo-400">使い捨て（エフェメラル）</strong>が基本です。
          コンテナを削除すると内部の書き込みデータは消えるため、変更を加えたいときはコンテナ内で直接作業せず、
          イメージを作り直して新しいコンテナを起動するのが正しい運用です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">現場でよく使う基本コマンド</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          日常の開発やトラブルシュートでは、以下のコマンドを頻繁に利用します。
          「イメージの取得・一覧」「コンテナの起動・停止・ログ確認・シェル接続」の流れを覚えておきましょう。
        </p>
        <pre className="p-4 rounded-lg bg-gray-950 border border-gray-800 text-sm text-gray-200 overflow-x-auto font-mono leading-relaxed">
{`# Nginxイメージを取得し、ポート8080でバックグラウンド起動
docker run -d --name my-web -p 8080:80 nginx:1.27

# 稼働中のコンテナ一覧を確認（-a を付けると停止中も表示）
docker ps -a

# コンテナの標準出力ログを追う
docker logs -f my-web

# 稼働中のコンテナに入って状態を確認する
docker exec -it my-web sh

# コンテナの停止と削除
docker stop my-web
docker rm my-web`}
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded text-sm">-p 8080:80</code> は
          「ホスト側の8080番ポートへのアクセスをコンテナ内の80番ポートへ転送する」という指定です。
          コンテナは隔離されたネットワーク空間にいるため、外部からアクセスするにはこのように明示的にポートを公開します。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
        <h2 className="text-xl font-bold text-indigo-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; コンテナはアプリと実行環境をまとめて隔離し、<strong className="text-indigo-400">環境差異による不具合</strong>を防ぐ</li>
          <li>&#8226; 仮想マシンと違いゲストOSを持たずホストOSのカーネルを共有するため、軽量かつ高速に起動できる</li>
          <li>&#8226; イメージは読み取り専用の設計図、コンテナはその実行インスタンス、レジストリはイメージの配布場所</li>
          <li>&#8226; コンテナは使い捨てが前提。設定変更や更新はイメージを作り直して反映する</li>
          <li>&#8226; <code className="text-indigo-400">docker run / ps / logs / exec</code> が日々の調査・開発の基本操作になる</li>
        </ul>
      </section>

      <Quiz
        color="indigo"
        questions={[
          {
            question: "仮想マシン(VM)と比較したときのコンテナの特徴として正しいものはどれか？",
            options: [
              "ホストOSのカーネルを共有するため、ゲストOSの起動が不要で軽量・高速である",
              "コンテナごとに完全なハードウェア仮想化を行うため、VMより常に起動が遅い",
              "1台のホスト上で起動できるコンテナは1つに制限される",
              "コンテナ内ではアプリケーションの依存ライブラリを含めることができない",
            ],
            answer: 0,
            explanation: "コンテナはホストOSのカーネルを共有してプロセスを隔離する仕組みのため、ゲストOSを丸ごと起動するVMより軽量で高速に起動できます。",
          },
          {
            question: "稼働中のコンテナ my-web の標準出力ログを確認するためのコマンドはどれか？",
            options: [
              "docker images my-web",
              "docker logs my-web",
              "docker build my-web",
              "docker pull my-web",
            ],
            answer: 1,
            explanation: "docker logs <コンテナ名> でコンテナの標準出力・標準エラー出力のログを確認できます。-f オプションを付けるとリアルタイムに追跡できます。",
          },
          {
            question: "コンテナ運用における基本的な考え方として適切なのはどれか？",
            options: [
              "コンテナにSSHで入り、手動でパッケージを更新しながら長期間使い続ける",
              "コンテナは使い捨て(エフェメラル)と捉え、変更はイメージを作り直して反映する",
              "データベースの永続データは必ずコンテナの書き込み層だけに保存する",
              "イメージとコンテナは常に1対1でしか対応しない",
            ],
            answer: 1,
            explanation: "コンテナを削除すると内部の書き込み層は失われます。手動修正を積み重ねるのではなく、イメージをビルドし直してコンテナを入れ替える運用が基本です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="cloud-containers" lessonId="docker-basics" color="indigo" />
      <LessonNav lessons={lessons} currentId="docker-basics" basePath="/learn/cloud-containers" color="indigo" />
    </div>
  );
}
