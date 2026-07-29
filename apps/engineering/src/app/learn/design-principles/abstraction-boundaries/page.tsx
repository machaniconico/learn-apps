import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("design-principles");

export default function AbstractionBoundariesLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-violet-500/20 text-violet-400 text-xs font-semibold px-2 py-1 rounded">設計原則 レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">抽象化と境界設計</h1>
        <p className="text-gray-400">適切な抽象化のレベルを見極め、モジュール間の境界とインターフェースを設計する考え方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">適切な抽象化レベルとは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          抽象化は「詳細を隠して、本質だけを見せる」ための手段ですが、
          抽象化のレベルを誤ると、かえってコードを理解しにくくします。
          抽象化しすぎと、抽象化しなさすぎの両方に問題があります。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">抽象化しすぎ</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 実装が1つしかないのに何段階もインターフェースを重ねる</li>
              <li>&#8226; 汎用的すぎて、結局何をするクラスなのか名前から読み取れない</li>
              <li>&#8226; コードを追うために何ファイルも行き来する必要がある</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <h3 className="font-semibold text-red-400 mb-2">抽象化しなさすぎ</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 具体的な実装の詳細（SQL文やHTTPの詳細など）が、あらゆる場所に露出している</li>
              <li>&#8226; 同じような処理があちこちにベタ書きされ、変更のたびに全箇所を修正する</li>
            </ul>
          </div>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            「実装が2つ以上必要になった時に抽象化する」という経験則は、
            抽象化しすぎを防ぐ実践的な目安としてよく使われます（YAGNIとも関連する考え方です）。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">モジュール間の境界の引き方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          境界を引く際に有効な視点の1つが、「何が一緒に変わりやすいか」で分割することです。
          同じ理由で一緒に変更されることが多い処理は同じモジュールにまとめ、
          変更理由が異なるものは別のモジュールに分けます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`境界の引き方の例: ECサイトの注文ドメイン

Order（注文）モジュール
  - 注文の作成、注文ステータスの遷移ルール
  - 注文金額の計算ロジック

Payment（決済）モジュール
  - 決済手段ごとの処理（クレジットカード、コンビニ払い）
  - 決済プロバイダとの通信詳細

Shipping（配送）モジュール
  - 配送業者の選定ロジック
  - 配送状況の追跡

→ 「決済方法が増える」変更は Payment モジュール内で完結し、
   Order や Shipping のコードに影響しない境界になっている`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">インターフェース設計: 最小限の公開面積</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          モジュールの境界を引いたら、外部に公開するインターフェース（公開API）は
          <strong className="text-violet-400">必要最小限</strong>にとどめるべきです。
          公開する情報が多いほど、内部の実装を自由に変更できる余地が狭くなります。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 悪い例: 内部のデータ構造をそのまま公開してしまう
class ShoppingCart {
  items: CartItemInternal[] // 呼び出し側が内部配列を直接操作できてしまう
}

// 良い例: 必要な操作だけを公開し、内部構造は隠す
class ShoppingCart {
  private items: CartItemInternal[] = []

  addItem(item: CartItem) { /* ... */ }
  removeItem(itemId: string) { /* ... */ }
  getTotal(): number { /* ... */ }
  // 内部のitems配列そのものは公開しない
}`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">リーキーアブストラクションを避ける</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">リーキーアブストラクション（抽象化の漏れ）</strong>とは、
          抽象化によって隠したはずの実装の詳細が、インターフェース越しに利用者側へ
          意図せず露出してしまう状態です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// リーキーアブストラクションの例
interface UserRepository {
  // 戻り値の型がSQLクライアント固有のResultRow型になっている
  // 呼び出し側がSQL実装の詳細を知らないと使いこなせない
  findById(id: string): SqlResultRow
}

// 改善例: ドメインの言葉で表現された型を返す
interface UserRepository {
  findById(id: string): User
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          インターフェースを設計するときは、「利用者がこのインターフェースの向こう側にある
          実装技術（SQL・HTTP・ファイル形式など）を知らなくても使えるか」を確認する習慣をつけましょう。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-violet-500/10 border border-violet-500/30">
        <h2 className="text-xl font-bold text-violet-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 抽象化はしすぎても、しなさすぎても理解しにくいコードになる</li>
          <li>&#8226; 「実装が2つ以上必要になったら抽象化する」は抽象化しすぎを防ぐ目安になる</li>
          <li>&#8226; モジュールの境界は「何が一緒に変わりやすいか」を基準に引く</li>
          <li>&#8226; 公開インターフェースは必要最小限にし、内部のデータ構造をそのまま公開しない</li>
          <li>&#8226; リーキーアブストラクションを避け、利用者が実装技術を知らずに使えるインターフェースを設計する</li>
        </ul>
      </section>

      <Quiz
        color="violet"
        questions={[
          {
            question: "抽象化しすぎることで起こりやすい問題はどれか？",
            options: [
              "実装が1つしかないのに何段階もインターフェースを重ね、コードの見通しが悪くなる",
              "同じ処理があちこちにベタ書きされる",
              "テストが書きやすくなりすぎる",
              "実装の詳細があらゆる場所に露出してしまう",
            ],
            answer: 0,
            explanation: "実装が1つしかない場合にまで多段の抽象化を重ねると、コードを追うために何ファイルも行き来する必要が生まれ、見通しが悪くなります。",
          },
          {
            question: "モジュール間の境界を引く際に有効な考え方はどれか？",
            options: [
              "ファイルの行数が均等になるように分割する",
              "アルファベット順にクラスをグループ分けする",
              "作成した日付順にモジュールを分ける",
              "何が一緒に変わりやすいか（変更理由の単位）を基準に分割する",
            ],
            answer: 3,
            explanation: "同じ理由で一緒に変更されやすい処理を同じモジュールにまとめることで、変更の影響範囲を境界の内側に閉じ込められます。",
          },
          {
            question: "リーキーアブストラクションの説明として正しいものはどれか？",
            options: [
              "抽象化をまったく行っていない状態",
              "すべてのクラスが同じ責任を持っている状態",
              "抽象化によって隠したはずの実装の詳細が、インターフェース越しに利用者側へ漏れ出してしまう状態",
              "インターフェースの命名が長すぎる状態",
            ],
            answer: 2,
            explanation: "リーキーアブストラクションは、抽象化の裏にあるはずの実装詳細（SQLクライアントの型など）が利用者側に漏れ出し、抽象化の意味が薄れる状態を指します。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="design-principles" lessonId="abstraction-boundaries" color="violet" />
      <LessonNav lessons={lessons} currentId="abstraction-boundaries" basePath="/learn/design-principles" color="violet" />
    </div>
  );
}
