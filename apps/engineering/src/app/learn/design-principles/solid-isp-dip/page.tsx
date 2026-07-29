import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("design-principles");

export default function SolidIspDipLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-violet-500/20 text-violet-400 text-xs font-semibold px-2 py-1 rounded">設計原則 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">インターフェース分離と依存性逆転(ISP/DIP)</h1>
        <p className="text-gray-400">肥大化したインターフェースを分割するISPと、上位モジュールが抽象に依存するDIPの実践方法を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">インターフェース分離の原則（ISP）とは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">インターフェース分離の原則（Interface Segregation Principle）</strong>は、
          「クライアントは、自分が使わないメソッドへの依存を強制されるべきではない」という原則です。
          1つの巨大なインターフェースにあらゆるメソッドを詰め込むと、
          一部の実装しか必要としないクラスにも不要なメソッドの実装を強制してしまいます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 悪い例: 印刷・スキャン・FAXすべてを1つのインターフェースに詰め込む
interface MultiFunctionDevice {
  print(doc): void
  scan(doc): void
  fax(doc): void
}

// シンプルなプリンターなのに、使わないメソッドの実装を強制される
class SimplePrinter implements MultiFunctionDevice {
  print(doc) { /* 印刷処理 */ }
  scan(doc) { throw new Error("この機種はスキャンに対応していません") }
  fax(doc) { throw new Error("この機種はFAXに対応していません") }
}`}</code>
        </pre>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm mt-4">
          <code className="text-gray-300">{`// 良い例: 機能ごとにインターフェースを分割する
interface Printer {
  print(doc): void
}

interface Scanner {
  scan(doc): void
}

interface FaxMachine {
  fax(doc): void
}

// 必要なインターフェースだけを実装すればよい
class SimplePrinter implements Printer {
  print(doc) { /* 印刷処理 */ }
}

class OfficeMultiDevice implements Printer, Scanner, FaxMachine {
  print(doc) { /* 印刷処理 */ }
  scan(doc) { /* スキャン処理 */ }
  fax(doc) { /* FAX処理 */ }
}`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            「使わないメソッドを呼ばれたら例外を投げる」実装が必要になっている場合は、
            ISP違反のサインです。インターフェースを利用側の必要に応じて分割しましょう。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">依存性逆転の原則（DIP）とは</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-violet-400">依存性逆転の原則（Dependency Inversion Principle）</strong>は、
          「上位モジュールは下位モジュールの実装の詳細に依存すべきではなく、
          両者とも抽象（インターフェース）に依存すべき」という原則です。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// 悪い例: 上位モジュール（NotificationService）が具体的な実装に直接依存している
class EmailSender {
  send(message) { /* メール送信の実装 */ }
}

class NotificationService {
  private emailSender = new EmailSender()

  notify(message) {
    this.emailSender.send(message)
    // SMS通知を追加したくなると、このクラス自体を書き換える必要が出てくる
  }
}`}</code>
        </pre>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm mt-4">
          <code className="text-gray-300">{`// 良い例: 上位・下位の両方が抽象（インターフェース）に依存する
interface MessageSender {
  send(message): void
}

class EmailSender implements MessageSender {
  send(message) { /* メール送信の実装 */ }
}

class SmsSender implements MessageSender {
  send(message) { /* SMS送信の実装 */ }
}

class NotificationService {
  // 具体的な実装ではなく、インターフェースに依存する
  constructor(private sender: MessageSender) {}

  notify(message) {
    this.sender.send(message)
  }
}

// 呼び出し側で具体的な実装を注入する（依存性注入）
const service = new NotificationService(new SmsSender())`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">DIPと依存性注入（DI）の関係</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          DIPは「何に依存すべきか」という設計上の方針であり、
          <strong className="text-violet-400">依存性注入（Dependency Injection）</strong>は
          その方針を実現するための具体的な手段の1つです。
          クラスの内部で具体的な実装をnewするのではなく、コンストラクタや関数の引数として
          外部から渡す（注入する）ことで、DIPが求める「抽象への依存」を実現します。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-violet-400 mb-2">DIPを守るメリット</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 実装を差し替えやすくなる（テスト時にモックを注入できる）</li>
              <li>&#8226; 上位モジュールが下位モジュールの変更の影響を受けにくくなる</li>
              <li>&#8226; 新しい実装（通知手段など）の追加がOCPの形で行いやすくなる</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-violet-400 mb-2">注意点</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; すべてのクラスをインターフェース化すると、かえって間接参照が増え読みにくくなる</li>
              <li>&#8226; 実装が1つしかなく変化する見込みもない箇所まで抽象化する必要はない</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-violet-500/10 border border-violet-500/30">
        <h2 className="text-xl font-bold text-violet-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; ISPは、クライアントに使わないメソッドへの依存を強制しないよう、インターフェースを分割する原則</li>
          <li>&#8226; 「使わないメソッドで例外を投げる」実装はISP違反のサイン</li>
          <li>&#8226; DIPは、上位モジュール・下位モジュールの両方が具体的な実装ではなく抽象に依存すべきという原則</li>
          <li>&#8226; 依存性注入（DI）は、DIPを実現するための具体的な手段の1つ</li>
          <li>&#8226; 変化する見込みのない箇所まで過度に抽象化すると、かえって読みにくくなる</li>
        </ul>
      </section>

      <Quiz
        color="violet"
        questions={[
          {
            question: "ISP違反が起きているサインとして代表的なものはどれか？",
            options: [
              "インターフェースにメソッドが1つしかない",
              "実装クラスの中で、使わないメソッドが呼ばれたときに例外を投げる処理を書いている",
              "クラスがインターフェースを1つも実装していない",
              "インターフェース名が英語で書かれている",
            ],
            answer: 1,
            explanation: "使わないメソッドの実装を強制され、やむを得ず例外を投げるような実装になっている場合は、インターフェースが肥大化しているサインです。",
          },
          {
            question: "依存性逆転の原則（DIP）が求める依存の方向として正しいものはどれか？",
            options: [
              "上位モジュールが下位モジュールの具体的な実装クラスに直接依存する",
              "上位モジュール・下位モジュールの両方が抽象（インターフェース）に依存する",
              "下位モジュールが上位モジュールを継承する",
              "すべてのモジュールを1つのファイルにまとめる",
            ],
            answer: 1,
            explanation: "DIPは、上位・下位どちらのモジュールも具体的な実装ではなく抽象に依存すべきという原則です。",
          },
          {
            question: "依存性注入（DI）とDIPの関係として正しい説明はどれか？",
            options: [
              "DIとDIPはまったく同じものであり区別する必要はない",
              "DIは、DIPが求める「抽象への依存」を実現するための具体的な手段の1つである",
              "DIPを採用するとDIは使えなくなる",
              "DIはテストにのみ使われ、本番コードでは使うべきではない",
            ],
            answer: 1,
            explanation: "DIPは「何に依存すべきか」という設計方針、DIはその方針を実現するために具体的な実装を外部から注入する手段です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="design-principles" lessonId="solid-isp-dip" color="violet" />
      <LessonNav lessons={lessons} currentId="solid-isp-dip" basePath="/learn/design-principles" color="violet" />
    </div>
  );
}
