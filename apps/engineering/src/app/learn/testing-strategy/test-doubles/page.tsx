import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function TestDoublesLesson() {
  const lessons = getAllLessons("testing-strategy");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-pink-500/20 text-pink-400 text-xs font-semibold px-2 py-1 rounded">テスト戦略 レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">テストダブル</h1>
        <p className="text-gray-400">モック・スタブ・フェイクなど、依存を置き換えてテストを容易にするテストダブルの種類と使い分けを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜ依存を置き換える必要があるのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          外部APIやデータベース、現在時刻など「本物」に依存したままテストすると、
          実行が遅くなったり、ネットワーク状況で結果が変わったり、料金が発生したりします。
          <strong className="text-pink-400">テストダブル</strong>は、これらの依存を本物に似せた代役に置き換える技術です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">代表的なテストダブルの種類</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">スタブ(Stub)</h3>
            <p className="text-gray-300 text-sm mb-2">
              呼び出されると、あらかじめ決めた固定の値を返すだけの代役。
            </p>
            <pre className="bg-gray-950 rounded-lg p-3 overflow-x-auto text-xs">
              <code className="text-gray-300">{`const weatherApiStub = {
  getTemperature: () => 25, // 常に25を返すだけ
};`}</code>
            </pre>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">モック(Mock)</h3>
            <p className="text-gray-300 text-sm mb-2">
              値を返すだけでなく「正しい引数で呼ばれたか」「何回呼ばれたか」まで検証できる代役。
            </p>
            <pre className="bg-gray-950 rounded-lg p-3 overflow-x-auto text-xs">
              <code className="text-gray-300">{`import { vi, expect } from "vitest";

const sendEmailMock = vi.fn();
await notifyUser(sendEmailMock, "user@example.com");

expect(sendEmailMock).toHaveBeenCalledWith("user@example.com");
expect(sendEmailMock).toHaveBeenCalledTimes(1);`}</code>
            </pre>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">フェイク(Fake)</h3>
            <p className="text-gray-300 text-sm">
              本物と同じインターフェースを持ちつつ、簡易的な実装で動作する代役。
              例: 実際のDBの代わりにメモリ上の配列でデータを管理するインメモリリポジトリ。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">スパイ(Spy)</h3>
            <p className="text-gray-300 text-sm">
              本物の実装を実行しつつ、呼び出し履歴だけを記録する代役。挙動を変えずに監視したいときに使う。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">使い分けの考え方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          「戻り値だけ確認したい」のか「呼び出され方まで検証したい」のかによって使い分けます。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// ① order-service.ts: 注文確定後にメール通知を送る処理
async function completeOrder(order, emailSender) {
  await saveOrder(order);
  await emailSender.send(order.userEmail, "ご注文ありがとうございます");
  return { status: "completed" };
}

// ② order-service.test.ts
it("注文確定後にユーザーへ通知メールを送る", async () => {
  const emailSenderMock = { send: vi.fn() };
  const order = { userEmail: "user@example.com" };

  await completeOrder(order, emailSenderMock);

  // 戻り値だけでなく「正しい相手に送られたか」まで検証する
  expect(emailSenderMock.send).toHaveBeenCalledWith(
    "user@example.com",
    expect.stringContaining("ありがとうございます")
  );
});`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-yellow-500/10 border border-yellow-500/30">
        <p className="text-sm text-yellow-400 font-semibold mb-1">使いすぎへの注意</p>
        <p className="text-sm text-gray-300">
          モックを多用しすぎると、内部の実装詳細に強く依存したテストになり、
          リファクタリングのたびにテストが壊れやすくなります。
          「本当に置き換える必要がある依存か」を都度検討しましょう。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-pink-500/10 border border-pink-500/30">
        <h2 className="text-lg font-bold text-pink-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; テストダブルは外部依存を置き換え、テストを高速かつ決定的にする</li>
          <li>&#8226; スタブは値を返すだけ、モックは呼ばれ方まで検証できる</li>
          <li>&#8226; フェイクは簡易実装、スパイは本物を実行しつつ記録する</li>
          <li>&#8226; モックの使いすぎは実装詳細への依存を生み、リファクタリング耐性を下げる</li>
        </ul>
      </section>

      <Quiz
        color="pink"
        questions={[
          {
            question: "スタブとモックの違いとして適切なものはどれか？",
            options: [
              "スタブは呼び出され方を検証でき、モックは値を返すだけである",
              "スタブは固定値を返すだけ、モックは呼び出された引数や回数まで検証できる",
              "スタブとモックは全く同じものを指す別名である",
              "モックは本物のAPIに実際に接続する",
            ],
            answer: 1,
            explanation: "スタブは値を返すだけの代役、モックはさらに「呼ばれ方」まで検証できる代役です。",
          },
          {
            question: "インメモリの配列でデータを管理する簡易的なリポジトリ実装は、どのテストダブルに分類されるか？",
            options: ["スタブ", "モック", "フェイク", "スパイ"],
            answer: 2,
            explanation: "本物と同じインターフェースを持ちながら簡易的な実装で動くものはフェイクと呼ばれます。",
          },
          {
            question: "モックを多用しすぎることの弊害として適切なものはどれか？",
            options: [
              "テストの実行速度が上がりすぎる",
              "実装の詳細に強く依存したテストになり、リファクタリングのたびに壊れやすくなる",
              "本番環境のデータが破壊される",
              "テストが自動で削除される",
            ],
            answer: 1,
            explanation: "モックの多用は内部実装への依存を強め、振る舞いが変わっていなくても構造を変えただけでテストが壊れやすくなります。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="testing-strategy" lessonId="test-doubles" color="pink" />
      <LessonNav lessons={lessons} currentId="test-doubles" basePath="/learn/testing-strategy" color="pink" />
    </div>
  );
}
