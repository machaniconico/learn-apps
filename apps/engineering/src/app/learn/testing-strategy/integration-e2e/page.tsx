import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

export default function IntegrationE2ELesson() {
  const lessons = getAllLessons("testing-strategy");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-pink-500/20 text-pink-400 text-xs font-semibold px-2 py-1 rounded">テスト戦略 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">結合テストとE2E</h1>
        <p className="text-gray-400">複数コンポーネントを組み合わせて検証する結合テストと、ユーザー視点で確認するE2Eテストの役割を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">単体テストだけでは見えないもの</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          個々の関数が正しくても、それらを組み合わせたときに問題が起きることがあります。
          たとえば「関数Aが返すデータ形式を関数Bが正しく期待していない」といった
          <strong className="text-pink-400">境界のズレ</strong>は、単体テストだけでは検出できません。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`// ① repository.ts: DBアクセス層
async function findUserById(db, id) {
  const row = await db.query("SELECT * FROM users WHERE id = ?", [id]);
  return row; // 実は配列を返している(想定は単一オブジェクト)
}

// ② service.ts: ビジネスロジック層
async function getUserName(db, id) {
  const user = await findUserById(db, id);
  return user.name; // user が配列だと undefined になり気づきにくい
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mt-4">
          このような「単体では正しいが組み合わせると壊れる」パターンを検出するのが結合テストの役割です。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">結合テストの書き方</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          結合テストでは、実際のデータベースや外部依存に近いもの（テスト用DB、インメモリDB等）を使い、
          複数のモジュールをまたいだ振る舞いを検証します。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`import { describe, it, expect, beforeEach } from "vitest";
import { setupTestDatabase } from "./test-utils";
import { getUserName } from "./service";

describe("getUserName (結合テスト)", () => {
  let db;

  beforeEach(async () => {
    db = await setupTestDatabase(); // テスト用DBを毎回初期化
    await db.seed("users", [{ id: 1, name: "田中太郎" }]);
  });

  it("実際のDBから正しくユーザー名を取得できる", async () => {
    const name = await getUserName(db, 1);
    expect(name).toBe("田中太郎");
  });
});`}</code>
        </pre>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">E2Eテストの役割</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          E2E(End-to-End)テストは、実際のブラウザを使い、ユーザーが行う操作を最初から最後まで再現します。
          「ログインしてカートに商品を追加し、決済を完了する」といった主要な業務フローの検証に向いています。
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-gray-300">{`import { test, expect } from "@playwright/test";

test("ユーザーが商品を購入できる", async ({ page }) => {
  await page.goto("/login");
  await page.fill("input[name=email]", "user@example.com");
  await page.fill("input[name=password]", "password123");
  await page.click("button[type=submit]");

  await page.click("text=商品Aをカートに追加");
  await page.click("text=購入手続きへ");

  await expect(page.locator("text=注文が完了しました")).toBeVisible();
});`}</code>
        </pre>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            E2Eはすべての画面・パターンを網羅する必要はありません。
            <strong className="text-pink-400">売上に直結する主要なフロー</strong>に絞って書くのが実務的です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">結合テスト・E2Eテストの注意点</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; テスト用DBは各テストの前後で確実にリセットし、テスト間の依存を作らない</li>
          <li>&#8226; E2Eの待機処理は固定の<code className="text-pink-400">sleep</code>ではなく、要素の出現を待つ形にしてフレーキーさを減らす</li>
          <li>&#8226; 外部の決済APIなど本番に影響するものはテスト用のサンドボックス環境を使う</li>
        </ul>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-pink-500/10 border border-pink-500/30">
        <h2 className="text-lg font-bold text-pink-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 結合テストは単体テストでは見えない「境界のズレ」を検出する</li>
          <li>&#8226; E2Eテストはユーザー視点でシステム全体の一気通貫の動作を確認する</li>
          <li>&#8226; E2Eは主要な業務フローに絞り、網羅性より安定性を優先する</li>
          <li>&#8226; テスト間の依存を作らないよう、状態を都度リセットする</li>
        </ul>
      </section>

      <Quiz
        color="pink"
        questions={[
          {
            question: "結合テストが検出しやすい問題として適切なものはどれか？",
            options: [
              "変数名の分かりにくさ",
              "1つの純粋関数の戻り値の誤り",
              "コードのインデントの乱れ",
              "単体では正しいモジュール同士を組み合わせたときに起きる境界のズレ",
            ],
            answer: 3,
            explanation: "結合テストは複数モジュールを組み合わせて検証するため、単体テストでは見えない境界の不整合を検出できます。",
          },
          {
            question: "E2Eテストを書く範囲として実務的な考え方はどれか？",
            options: [
              "すべての画面・すべてのパターンを網羅的にE2Eで書く",
              "売上や業務に直結する主要なユーザーフローに絞って書く",
              "E2Eテストはデザインの見た目確認にのみ使う",
              "E2Eテストは一切書かず単体テストのみに頼る",
            ],
            answer: 1,
            explanation: "E2Eは実行が重く不安定になりやすいため、主要なフローに絞ることで安定運用と実行速度を両立させます。",
          },
          {
            question: "E2Eテストがフレーキー(不安定)になる原因を減らす工夫として適切なものはどれか？",
            options: [
              "要素が表示されるまで待機するなど、状態ベースの待機処理にする",
              "固定のsleep時間で待機し、要素の出現有無を確認しない",
              "テストを並列実行せず必ず1つずつ手動で実行する",
              "本番環境に対して直接テストを実行する",
            ],
            answer: 0,
            explanation: "固定時間の待機は環境差でタイミングがずれやすく不安定の原因になります。要素の出現を待つなど状態ベースの待機が安定します。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="testing-strategy" lessonId="integration-e2e" color="pink" />
      <LessonNav lessons={lessons} currentId="integration-e2e" basePath="/learn/testing-strategy" color="pink" />
    </div>
  );
}
