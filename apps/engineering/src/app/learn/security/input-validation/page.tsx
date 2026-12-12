import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("security");

export default function InputValidationLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-red-500/20 text-red-400 text-xs font-semibold px-2 py-1 rounded">セキュリティ基礎 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">入力検証と安全なコーディング</h1>
        <p className="text-gray-400">外部入力を信頼しない境界防衛、バリデーション・エスケープ・パラメータ化クエリの基本を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">「すべての外部入力を信頼しない」という原則</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          セキュアコーディングの最も重要な前提は、<strong className="text-red-400">システムの境界を越えて入ってくるすべてのデータは改ざんされ得る</strong>とみなすことです。
          フォーム入力だけでなく、URLパラメータ、HTTPヘッダ、Cookie、アップロードファイル、さらには外部APIのレスポンスもすべて「信頼できない外部入力」です。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">フロントエンド検証の役割</h3>
            <p className="text-sm text-gray-400">
              入力ミスを即座に知らせる<strong>UX向上</strong>が目的。ブラウザの開発者ツールやcurlで簡単に回避できるため、セキュリティ防衛にはならない。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-2">サーバー側検証の役割</h3>
            <p className="text-sm text-gray-300">
              <strong>セキュリティとデータ整合性の最終防衛線</strong>。型・長さ・範囲・形式・業務ルールを必ずサーバー側で検証する。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ホワイトリスト方式のバリデーション</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          入力検証には「危険な文字を禁止する（ブラックリスト / 拒否リスト）」方式と、
          「許可する条件だけを明確に定義する（<strong className="text-red-400">ホワイトリスト / 許可リスト</strong>）」方式があります。
          攻撃手法や文字エンコーディングの抜け道は無数にあるため、原則として<strong className="text-red-400">ホワイトリスト方式</strong>を採用します。
        </p>
        <div className="p-4 rounded-lg bg-gray-800 border border-gray-700 mb-4">
          <h3 className="font-semibold text-white mb-2">スキーマバリデーションの実践例（Zod等の考え方）</h3>
          <pre className="text-xs text-gray-300 overflow-x-auto bg-gray-950 p-3 rounded">
            <code>{`// 許可する型・範囲・選択肢を厳密に定義し、未知のフィールドを排除する
const UpdateProfileSchema = z.object({
  displayName: z.string().trim().min(1).max(50),
  role: z.enum(["member", "editor"]), // 管理者ロール等を勝手に指定させない
  age: z.number().int().min(0).max(150),
});`}</code>
          </pre>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">
          リクエストボディをそのままDBモデルへ流し込むと、本来変更できないはずの <code className="text-red-300">isAdmin: true</code> などの項目を書き換えられる
          <strong className="text-red-400">マスアサインメント（一括代入）脆弱性</strong>につながります。受け取るフィールドは必ず明示的に許可したものだけに絞りましょう。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">入力検証と出力エスケープの使い分け</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          実務でよくある誤解が「入力時にすべてエスケープしてDBに保存すれば安全」という考え方です。
          実際には、<strong>入力検証</strong>と<strong>出力・利用時の無害化</strong>は役割が異なります。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">入口（境界）：バリデーションで不正な形式を弾く</p>
              <p className="text-gray-400 text-sm">
                メールアドレスの形式、数値の上下限、文字数制限、許可された拡張子など「データとして妥当か」を検証します。
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">DB操作時：パラメータ化クエリを使う</p>
              <p className="text-gray-400 text-sm">
                SQL文への文字列結合を避け、バインドパラメータとして渡すことでSQLインジェクションを防ぎます。
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">出力時：出力先の文脈に応じてエスケープする</p>
              <p className="text-gray-400 text-sm">
                同じデータでもHTML本文・HTML属性・JavaScript・URL・CSVでは危険な文字が異なります。DBには元の値を保存し、出力する直前にその文脈に合ったエスケープを行うのが原則です。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ファイル処理・OSコマンド・エラー応答の注意点</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">パストラバーサル対策</h3>
            <p className="text-sm text-gray-400">
              ファイル名に <code className="text-red-300">../../etc/passwd</code> のような相対パスを混ぜて想定外のファイルを読ませる攻撃。ユーザー指定のファイル名をそのままパス結合せず、UUID等でリネームして保存する。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">OSコマンドインジェクション</h3>
            <p className="text-sm text-gray-400">
              シェル経由の文字列実行（<code className="text-red-300">exec</code>）に外部入力を混ぜない。やむを得ず外部コマンドを呼ぶ場合はシェルを介さず引数配列で渡す（<code className="text-red-300">execFile</code> / <code className="text-red-300">spawn</code>）。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">エラー情報・フェイルセーフ</h3>
            <p className="text-sm text-gray-400">
              スタックトレースやSQLエラーをユーザー画面に返さない（内部構造のヒントになる）。例外発生時は安全側（アクセス拒否＝フェイルクローズ）に倒す。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-red-500/10 border border-red-500/30">
        <h2 className="text-xl font-bold text-red-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; フロントエンド検証はUXのため、セキュリティの要は<strong className="text-red-400">サーバー側での境界検証</strong></li>
          <li>&#8226; 検証は拒否リストではなく<strong className="text-red-400">許可リスト（ホワイトリスト）</strong>で行い、未知のフィールドを弾く</li>
          <li>&#8226; 入口のバリデーション・DBのパラメータ化クエリ・出力先の文脈に応じたエスケープを役割分担する</li>
          <li>&#8226; パス結合やシェル実行に外部入力を直接使わず、エラー時は詳細を隠して安全側（フェイルクローズ）に倒す</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "入力値のバリデーションにおいて、ブラックリスト（拒否リスト）よりホワイトリスト（許可リスト）が推奨される理由はどれか？",
            options: [
              "ホワイトリストのほうがコード量が必ず増えるから",
              "攻撃パターンや文字エンコーディングの抜け道をすべて列挙するのは難しく、許可する条件だけを定義するほうが安全だから",
              "ブラックリストはJavaScriptでは実装できないから",
              "ホワイトリストを使えばSQLのパラメータ化クエリが不要になるから",
            ],
            answer: 1,
            explanation: "ブラックリスト方式は想定外の記号やエンコード表現で容易にすり抜けられます。許可する型・形式・範囲を明示するホワイトリスト方式が堅牢です。",
          },
          {
            question: "ユーザーから受け取ったJSONデータをそのままORMのupdate処理に渡してしまうことで発生しやすい脆弱性はどれか？",
            options: [
              "マスアサインメント（意図しない権限フラグ等の書き換え）",
              "DNSキャッシュポイズニング",
              "中間者攻撃（MITM）",
              "レインボーテーブル攻撃",
            ],
            answer: 0,
            explanation: "受け入れるフィールドを明示的に限定せずにリクエストボディをそのまま更新処理へ渡すと、roleやisAdminといった本来更新不可の項目を攻撃者に書き換えられる恐れがあります。",
          },
          {
            question: "ユーザーがアップロードしたファイル名をそのままサーバー上のファイルパスに結合すると発生し得る脆弱性はどれか？",
            options: [
              "パストラバーサル（ディレクトリトラバーサル）",
              "ブルートフォース攻撃",
              "クリックジャッキング",
              "セッションハイジャック",
            ],
            answer: 0,
            explanation: "ファイル名に「../」などを含めることで保存先ディレクトリ外の設定ファイル等を読み書きされるパストラバーサルが発生します。保存時はランダムなID等へリネームするのが安全です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="security" lessonId="input-validation" color="red" />
      <LessonNav lessons={lessons} currentId="input-validation" basePath="/learn/security" color="red" />
    </div>
  );
}
