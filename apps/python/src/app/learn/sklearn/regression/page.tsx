import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("sklearn");

export default function RegressionPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-orange-400 text-sm font-semibold">scikit-learn レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">回帰</h1>
        <p className="text-gray-400">線形回帰の基本と、MAE・RMSE・R²による評価指標を学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">回帰問題とは</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          回帰（regression）は「連続した数値」を予測するタスクです。家の価格、明日の気温、
          商品の売上など、カテゴリではなく数値そのものを予測したいときに使います。分類が「どのクラスか」を
          予測するのに対し、回帰は「いくつか」を予測します。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">LinearRegression</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          最も基本的な回帰モデルが線形回帰です。特徴量 X と目的変数 y の関係を
          <code className="bg-gray-800 px-1 rounded text-orange-300"> y = w・X + b </code>
          という直線（多次元では超平面）で近似し、実際の値と予測値の誤差の二乗和が最小になるよう
          係数 w と切片 b を求めます。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">回帰モデルの評価指標</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">MAE</h3>
            <p className="text-gray-400 text-sm">Mean Absolute Error（平均絶対誤差）。誤差の絶対値の平均。単位が元のデータと同じで直感的。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">RMSE</h3>
            <p className="text-gray-400 text-sm">Root Mean Squared Error（二乗平均平方根誤差）。誤差を二乗するため大きな外れ値をより強く罰する。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">R²</h3>
            <p className="text-gray-400 text-sm">決定係数。1に近いほどモデルがデータの変動をよく説明できている。0は平均値で予測するのと同程度。</p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">線形回帰を学習・評価してみよう</h2>
        <p className="text-gray-400 mb-4">ノイズを含む合成データに線形回帰を当てはめ、各評価指標を計算してみましょう。</p>
        <PythonPlayground defaultCode={`from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import numpy as np

# ノイズ入りの直線データを生成(random_stateで再現性を確保)
rng = np.random.RandomState(42)
X = rng.uniform(0, 10, size=(50, 1))
y = 3 * X.ravel() + 5 + rng.normal(0, 1, size=50)  # 真の関係: y = 3x + 5 + ノイズ

model = LinearRegression()
model.fit(X, y)
y_pred = model.predict(X)

print("学習された係数(傾き):", round(model.coef_[0], 3))
print("学習された切片:", round(model.intercept_, 3))
print("(真の値は 傾き=3, 切片=5)")

print("\\nMAE :", round(mean_absolute_error(y, y_pred), 3))
print("RMSE:", round(mean_squared_error(y, y_pred) ** 0.5, 3))
print("R2  :", round(r2_score(y, y_pred), 3))`} />
      </section>

      <LessonCompleteButton categoryId="sklearn" lessonId="regression" />
      <LessonNav lessons={lessons} currentId="regression" basePath="/learn/sklearn" />
    </div>
  );
}
