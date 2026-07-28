import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("sklearn");

export default function ModelEvaluationPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-orange-400 text-sm font-semibold">scikit-learn レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">モデル評価</h1>
        <p className="text-gray-400">交差検証・混同行列・precision/recall/F1スコアでモデルの性能を正しく評価する方法を学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">なぜ交差検証が必要か</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          train_test_splitで1回だけ分割して評価すると、たまたま分割が偏っていた場合に評価結果が不安定になります。
          交差検証（cross-validation）はデータをk個のグループ（fold）に分割し、
          1つを検証用・残りを学習用として使う組み合わせをk回繰り返して評価します。これによりデータの分割に
          依存しない、より信頼できる性能の見積もりが得られます。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">混同行列と分類の評価指標</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          精度（accuracy）だけでは分類モデルの性能を正しく把握できないことがあります。
          特に「陽性が少ない」ような偏ったデータでは、混同行列（confusion matrix）を使って
          誤りの種類を詳しく見る必要があります。
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">precision（適合率）</h3>
            <p className="text-gray-400 text-sm">「陽性と予測した」うち実際に陽性だった割合。誤検出を避けたいときに重視する。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">recall（再現率）</h3>
            <p className="text-gray-400 text-sm">「実際に陽性」のうち正しく陽性と予測できた割合。見逃しを避けたいときに重視する。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">F1スコア</h3>
            <p className="text-gray-400 text-sm">precisionとrecallの調和平均。両者のバランスを1つの数値で表す。</p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">交差検証とモデル評価を試してみよう</h2>
        <p className="text-gray-400 mb-4">cross_val_scoreで5分割の交差検証を行い、混同行列と各評価指標を確認しましょう。</p>
        <PythonPlayground defaultCode={`from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score
from sklearn.datasets import make_classification

X, y = make_classification(
    n_samples=200, n_features=4, n_informative=2, n_redundant=0, random_state=42
)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

# 交差検証: データを5分割して5回評価する
scores = cross_val_score(LogisticRegression(), X, y, cv=5)
print("交差検証スコア(5分割):", scores.round(3))
print("平均スコア:", round(scores.mean(), 3))

# テストデータで混同行列と各指標を確認
model = LogisticRegression()
model.fit(X_train, y_train)
y_pred = model.predict(X_test)

print("\\n混同行列:")
print(confusion_matrix(y_test, y_pred))

print("\\nprecision:", round(precision_score(y_test, y_pred), 3))
print("recall   :", round(recall_score(y_test, y_pred), 3))
print("f1       :", round(f1_score(y_test, y_pred), 3))`} />
      </section>

      <LessonCompleteButton categoryId="sklearn" lessonId="model-evaluation" />
      <LessonNav lessons={lessons} currentId="model-evaluation" basePath="/learn/sklearn" />
    </div>
  );
}
