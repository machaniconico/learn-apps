import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("sklearn");

export default function SklearnPipelinesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-orange-400 text-sm font-semibold">scikit-learn レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">パイプライン</h1>
        <p className="text-gray-400">PipelineとColumnTransformerで前処理とモデルを1つにまとめる方法を学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">なぜPipelineが必要か</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          これまでのレッスンでは、スケーリング・エンコーディング・モデルの学習を1つずつ手作業で
          呼び出してきました。実際のプロジェクトではステップが増えるほど、学習時とテスト時で処理の順序や
          パラメータがずれてしまうミスが起きやすくなります。
          <code className="bg-gray-800 px-1 rounded text-orange-300">Pipeline</code> は複数の処理ステップを
          1つのEstimatorとしてまとめ、fit・predictを一度の呼び出しで一貫して実行できるようにします。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">ColumnTransformer：列ごとに異なる前処理</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          実際のデータには、数値列（年齢・年収など）とカテゴリ列（都市名・性別など）が混在します。
          数値列にはStandardScaler、カテゴリ列にはOneHotEncoderというように、列ごとに異なる変換を
          適用したい場合に <code className="bg-gray-800 px-1 rounded text-orange-300">ColumnTransformer</code> を使います。
        </p>
        <div className="bg-gray-900 border border-orange-500/20 rounded-xl p-4">
          <p className="text-sm text-gray-300">
            <span className="text-orange-400 font-semibold">典型的な構成：</span>
            ColumnTransformer（数値列→StandardScaler、カテゴリ列→OneHotEncoder）→ Pipeline に組み込んで分類器へ接続
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">前処理とモデルを結合してみよう</h2>
        <p className="text-gray-400 mb-4">
          数値列とカテゴリ列が混在するデータに対し、ColumnTransformerとPipelineを組み合わせて学習・予測してみましょう。
        </p>
        <PythonPlayground defaultCode={`import pandas as pd
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

data = pd.DataFrame({
    "age": [25, 32, 47, 51, 23, 36, 41, 29],
    "income": [50000, 62000, 88000, 95000, 42000, 71000, 80000, 58000],
    "city": ["東京", "大阪", "東京", "福岡", "大阪", "東京", "福岡", "大阪"],
    "bought": [0, 0, 1, 1, 0, 1, 1, 0],
})

X = data[["age", "income", "city"]]
y = data["bought"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

# 列ごとに異なる前処理を定義
preprocessor = ColumnTransformer([
    ("num", StandardScaler(), ["age", "income"]),
    ("cat", OneHotEncoder(sparse_output=False, handle_unknown="ignore"), ["city"]),
])

# 前処理とモデルを1つのパイプラインに結合
pipeline = Pipeline([
    ("preprocess", preprocessor),
    ("model", LogisticRegression()),
])

# fit・predictは1回の呼び出しで完結する
pipeline.fit(X_train, y_train)
print("テストデータの精度:", round(pipeline.score(X_test, y_test), 3))
print("予測結果:", pipeline.predict(X_test))`} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">ここまで学んだscikit-learnの全体像</h2>
        <p className="text-gray-400 leading-relaxed">
          scikit-learn入門からここまでで、fit・predictという共通API、train_test_splitとStandardScalerによる
          前処理、分類・回帰モデルの学習、交差検証や各種評価指標によるモデル評価、そしてPipelineによる
          一連の処理の結合という、機械学習プロジェクトの基本的な流れを一通り体験しました。
          次はPyTorchで、より複雑なニューラルネットワークの世界に進んでみましょう。
        </p>
      </section>

      <LessonCompleteButton categoryId="sklearn" lessonId="sklearn-pipelines" />
      <LessonNav lessons={lessons} currentId="sklearn-pipelines" basePath="/learn/sklearn" />
    </div>
  );
}
