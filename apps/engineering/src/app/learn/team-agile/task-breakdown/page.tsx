import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("team-agile");

export default function TaskBreakdownLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">チーム開発・アジャイル レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">タスク分解と進捗共有</h1>
        <p className="text-gray-400">大きな仕事を着手可能な粒度に分解する方法と、カンバン・デイリーでの詰まり共有のコツを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜタスク分解が実務で重要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「決済機能を作る」「管理画面をリニューアルする」といった大きすぎるタスクをそのまま着手すると、
          どこから手をつければよいか分からず、見積もりも大きく外れやすくなります。
          また、作業が何日も「進行中」のまま動かなくなるため、周囲から見て順調なのか詰まっているのか判断できません。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          タスクを<strong className="text-orange-400">半日〜2日程度で完了し、1つのプルリクエスト（PR）でレビューできる粒度</strong>まで分解すると、
          不明点が事前に洗い出され、複数人での分担や早期の軌道修正が可能になります。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">粒度の目安</p>
          <p className="text-sm text-gray-300">
            「完了したかどうかを第三者がYes/Noで確認できる」「想定時間が1〜2日以内」を目安にすると、
            細かすぎて管理コストが増える状態と、大きすぎて進まない状態の両方を避けられます。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">実践的なタスク分解の切り口</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          大きな機能（ストーリー）を分解するときは、闇雲に割るのではなく代表的な切り口を使うと整理しやすくなります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-2">縦割り（ユーザー価値単位）</h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-2">
              「一覧表示」「検索」「新規作成」「削除」のように、画面からDBまで貫通して小さく動く単位で切る方法です。
            </p>
            <p className="text-xs text-gray-400">
              メリット：1つ終わるごとに動作確認やデモができ、手戻りが少ない。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-2">横割り（技術レイヤー単位）</h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-2">
              「DBスキーマ作成」「API実装」「UIコンポーネント作成」のように技術層ごとに切る方法です。
            </p>
            <p className="text-xs text-gray-400">
              注意点：フロントとバックの結合が最後になりやすいため、APIインターフェースの合意を先に済ませる。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-2">正常系と異常系の分離</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              まず「正常に通る最小フロー」を完成させ、続けて「バリデーション・リトライ・エラー画面」を別タスクにすると見通しが良くなります。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-2">調査タスク（スパイク）の切り出し</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              未知のライブラリや外部APIが絡む場合は、実装前に「2時間で検証して方針を決める」というタイムボックス付きの調査タスクを独立させます。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">カンバンボードとWIP制限の活用</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          分解したタスクは、Jira・Linear・GitHub Projects などの<strong className="text-orange-400">カンバンボード</strong>で可視化します。
          典型的な列は「To Do &#8594; In Progress &#8594; In Review &#8594; Done」です。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          ボード運用で最も効くのが<strong className="text-orange-400">WIP（Work In Progress：仕掛かり）制限</strong>です。
          たとえば「1人あたり In Progress は最大2件まで」と決めておくと、
          新しいタスクに手を広げる前に「レビュー待ちを解消する」「詰まっているメンバーを助ける」という動きが自然に生まれ、
          チーム全体のスループットが上がります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">デイリーとチャットでの進捗・詰まり共有</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          進捗共有の目的は「頑張りをアピールすること」ではなく、
          <strong className="text-orange-400">チームが早く助け合える状態を作ること</strong>です。
          特に「詰まり（ブロッカー）」を早めに共有できる人は、現場で強く信頼されます。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-400 mb-2">伝わりにくい共有の例</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 「引き続きログイン機能を実装中です」（進み具合も完了見込みも分からない）</li>
              <li>&#8226; 「ちょっとハマっていますがもう少し自分で調べます」（半日後に手遅れになる）</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-orange-500/30">
            <h3 className="font-semibold text-orange-400 mb-2">チームが動きやすい共有の例</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 「API実装は完了、今日中にテストを書いて16時ごろPRを出します」</li>
              <li>&#8226; 「認証トークン更新で詰まっています。あと30分調べてダメなら相談させてください」</li>
            </ul>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          「30分〜1時間自力で調べて前に進まなければ一度声をかける（タイムボックス）」を自分ルールにしておくと、
          自走力と相談のバランスがちょうどよくなります。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; タスクは<strong className="text-orange-400">半日〜2日・1PRでレビュー可能</strong>な粒度に分解すると進捗が安定する</li>
          <li>&#8226; 不明点が大きい部分はタイムボックス付きの調査タスク（スパイク）として切り出す</li>
          <li>&#8226; カンバンボードでWIP制限を設けると、仕掛かりの滞留やレビュー詰まりを防げる</li>
          <li>&#8226; 進捗共有では「今どこまで終わり、いつ完了見込みか、詰まりがあるか」を具体的に伝える</li>
          <li>&#8226; 詰まりは抱え込まず、一定のタイムボックスを超えたら早めにチームへ共有する</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "不確実性が高く実装方針が決まらない機能に対して、最初に行うべきタスク分解の工夫はどれか？",
            options: [
              "とりあえず大きめの見積もりを入れてそのまま実装を始める",
              "時間を区切った調査タスク（スパイク）を切り出し、方針を固めてから実装タスクを分解する",
              "調査を省いて他のメンバーに丸投げする",
              "テストをすべて省略して時間短縮する",
            ],
            answer: 1,
            explanation: "未知の要素があるまま実装に入ると手戻りが大きくなります。タイムボックス付きのスパイクで不確実性を減らしてから分解するのが定石です。",
          },
          {
            question: "カンバンボードの「In Review（レビュー待ち）」列にカードが大量に溜まっているとき、チームとして取るべき最優先の行動はどれか？",
            options: [
              "新しいタスクをさらに着工して「In Progress」を増やす",
              "レビューを後回しにして次のスプリントの計画を作る",
              "新規着手を一旦止め、レビューを優先して仕掛かりを完了（Done）へ流す",
              "レビュー工程を廃止して直接マージする",
            ],
            answer: 2,
            explanation: "「新しく始めるより、今あるものを終わらせる」のがカンバンの基本です。ボトルネックになっているレビューを解消することで全体の流れが改善します。",
          },
          {
            question: "デイリースクラムでの進捗共有として最も望ましいものはどれか？",
            options: [
              "「昨日と同じタスクをやっています」とだけ伝える",
              "完了した範囲・今日の完了見込み・詰まっている点があれば相談したい旨を簡潔に伝える",
              "細かなコードの実装詳細を10分かけて全員に説明する",
              "詰まっているが恥ずかしいので「順調です」と答える",
            ],
            answer: 1,
            explanation: "具体的な到達点と見込み、ブロッカーの有無を共有することで、チームが素早くサポートや優先順位調整を行えます。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="team-agile" lessonId="task-breakdown" color="orange" />
      <LessonNav lessons={lessons} currentId="task-breakdown" basePath="/learn/team-agile" color="orange" />
    </div>
  );
}
