import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("sklearn");

export default function SklearnIntroPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-orange-400 text-sm font-semibold">scikit-learn レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">scikit-learn入門</h1>
        <p className="text-gray-400">Estimator APIとfit・predictという、scikit-learn共通の基本思想を学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">scikit-learnとは</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          scikit-learnはPythonで最も広く使われている機械学習ライブラリです。NumPyとSciPyの上に構築されており、
          分類・回帰・クラスタリング・次元削減など、機械学習の代表的なアルゴリズムを共通のインターフェースで提供します。
          データの前処理からモデルの評価まで、機械学習プロジェクトの一連の流れをこのライブラリだけで完結できます。
        </p>
        <div className="bg-gray-900 border border-orange-500/20 rounded-xl p-4 mb-4">
          <p className="text-sm text-gray-300">
            <span className="text-orange-400 font-semibold">scikit-learnの特徴：</span>
            統一されたEstimator API・豊富なアルゴリズム・NumPy/Pandasとの高い親和性
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">Estimator API：fitとpredict</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          scikit-learnの核心となる設計思想が「Estimator API」です。分類モデルでも回帰モデルでも、
          どのアルゴリズムを使う場合でも次の2つのメソッドで統一的に扱えます。
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">fit(X, y)</h3>
            <p className="text-gray-400 text-sm">
              特徴量 X と正解ラベル y を渡してモデルを学習させる。学習後のパラメータはモデル内部に保持される。
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">predict(X)</h3>
            <p className="text-gray-400 text-sm">
              学習済みモデルに新しいデータ X を渡し、予測結果を得る。分類なら予測クラス、回帰なら予測値。
            </p>
          </div>
        </div>
        <p className="text-gray-400 leading-relaxed">
          この統一されたインターフェースのおかげで、<code className="bg-gray-800 px-1 rounded text-orange-300">LogisticRegression()</code> を
          <code className="bg-gray-800 px-1 rounded text-orange-300">DecisionTreeClassifier()</code> に差し替えても、
          コードの書き方はほとんど変わりません。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">最初のモデルを作ってみよう</h2>
        <p className="text-gray-400 mb-4">
          k近傍法（KNeighborsClassifier）を使って、2つのグループに分かれた小さなデータを分類してみましょう。
        </p>
        <PythonPlayground defaultCode={`from sklearn.neighbors import KNeighborsClassifier
import numpy as np

# 小さな合成データ: 2つの特徴量から2クラスに分類
X_train = np.array([[1, 1], [1, 2], [2, 1], [8, 8], [8, 9], [9, 8]])
y_train = np.array([0, 0, 0, 1, 1, 1])

# ① モデルを作成
model = KNeighborsClassifier(n_neighbors=3)

# ② fit() で学習
model.fit(X_train, y_train)

# ③ predict() で新しいデータを予測
X_new = np.array([[1.5, 1.5], [8.5, 8.5]])
predictions = model.predict(X_new)

print("予測クラス:", predictions)
print("学習データの精度:", model.score(X_train, y_train))`} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">典型的な機械学習の流れ</h2>
        <p className="text-gray-400 mb-4">
          scikit-learnを使う実際のプロジェクトでは、次のような流れが基本形になります。この後のレッスンで各ステップを詳しく学びます。
        </p>
        <ol className="list-decimal list-inside text-gray-400 space-y-1.5 text-sm bg-gray-900 border border-gray-700 rounded-xl p-4">
          <li>データを読み込み、特徴量 X と正解ラベル y に分ける</li>
          <li>train_test_split() で学習用とテスト用に分割する</li>
          <li>必要に応じてStandardScalerなどで前処理する</li>
          <li>モデルを作成し fit() で学習する</li>
          <li>predict() で予測し、テストデータで性能を評価する</li>
        </ol>
      </section>

      <LessonCompleteButton categoryId="sklearn" lessonId="sklearn-intro" />
      <LessonNav lessons={lessons} currentId="sklearn-intro" basePath="/learn/sklearn" />
    </div>
  );
}
