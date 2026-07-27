import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("sklearn");

export default function PreprocessingPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-orange-400 text-sm font-semibold">scikit-learn レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">データの前処理</h1>
        <p className="text-gray-400">StandardScaler・LabelEncoder・train_test_splitを使ったデータ前処理の基本を学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">なぜ前処理が必要か</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          現実のデータは特徴量ごとにスケール（値の範囲）が大きく異なることがほとんどです。例えば「年齢」は
          数十程度、「年収」は数万〜数十万という桁になります。距離や勾配を使うアルゴリズム（k近傍法・ロジスティック回帰・
          ニューラルネットワークなど）では、スケールの大きい特徴量が結果を支配してしまうため、
          学習前に前処理でスケールを揃えることが重要です。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">主な前処理ツール</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">train_test_split()</h3>
            <p className="text-gray-400 text-sm">データを学習用とテスト用に分割する。test_sizeで比率、random_stateで再現性を指定できる。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">StandardScaler</h3>
            <p className="text-gray-400 text-sm">各特徴量を平均0・標準偏差1に標準化する。fit_transform()で学習と変換を同時に行う。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">LabelEncoder</h3>
            <p className="text-gray-400 text-sm">"A"・"B"のような文字列ラベルを0・1のような整数に変換する。分類モデルの正解ラベル用。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">fit_transform vs transform</h3>
            <p className="text-gray-400 text-sm">学習データにはfit_transform()、テストデータには学習済みの統計量を使うtransform()のみを使う。</p>
          </div>
        </div>
        <div className="bg-gray-900 border border-orange-500/20 rounded-xl p-4">
          <p className="text-sm text-gray-300">
            <span className="text-orange-400 font-semibold">重要な注意：</span>
            テストデータに対してfit_transform()を呼んではいけません。テストデータの統計量を学習に使ってしまうと、
            未知データへの汎化性能を正しく評価できなくなります（データリークと呼ばれる典型的な失敗です）。
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">前処理を試してみよう</h2>
        <p className="text-gray-400 mb-4">
          年齢・年収のデータを分割し、標準化とラベルエンコーディングを行ってみましょう。
        </p>
        <PythonPlayground defaultCode={`from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.model_selection import train_test_split
import numpy as np

X = np.array([[25, 50000], [32, 62000], [47, 88000], [51, 95000], [23, 42000], [36, 71000]])
y = np.array(["A", "B", "A", "B", "A", "B"])

# データを学習用・テスト用に分割
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=42)
print("学習データ数:", len(X_train), " テストデータ数:", len(X_test))

# 学習データで標準化の統計量を計算し、変換する
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
print("\\nスケーリング後の平均(約0):", np.round(X_train_scaled.mean(axis=0), 2))
print("スケーリング後の標準偏差(約1):", np.round(X_train_scaled.std(axis=0), 2))

# テストデータはtransform()のみ(学習データの統計量を使う)
X_test_scaled = scaler.transform(X_test)

# ラベルを整数にエンコード
encoder = LabelEncoder()
y_encoded = encoder.fit_transform(y)
print("\\n元のラベル:", y.tolist())
print("エンコード後:", y_encoded.tolist())`} />
      </section>

      <LessonCompleteButton categoryId="sklearn" lessonId="preprocessing" />
      <LessonNav lessons={lessons} currentId="preprocessing" basePath="/learn/sklearn" />
    </div>
  );
}
