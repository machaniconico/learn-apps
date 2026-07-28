import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("sklearn");

export default function ClassificationPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-orange-400 text-sm font-semibold">scikit-learn レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">分類</h1>
        <p className="text-gray-400">ロジスティック回帰・決定木を使った分類と、確率予測の考え方を学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">分類問題とは</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          分類（classification）は、データを「あらかじめ決まったカテゴリのどれかに割り当てる」タスクです。
          メールがスパムか否か、画像が犬か猫か、顧客が商品を購入するかしないか、といった問題が分類にあたります。
          scikit-learnには様々な分類アルゴリズムがありますが、名前は「Classifier」で統一されています。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">代表的な分類アルゴリズム</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">LogisticRegression</h3>
            <p className="text-gray-400 text-sm">
              名前に「回帰」とあるが分類アルゴリズム。線形の決定境界を学習し、シグモイド関数で確率に変換する。解釈しやすく高速。
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-orange-400 font-semibold mb-2">DecisionTreeClassifier</h3>
            <p className="text-gray-400 text-sm">
              条件分岐を木構造で繰り返してクラスを判定する。max_depthで木の深さを制限し過学習を抑える。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">predict と predict_proba の違い</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          <code className="bg-gray-800 px-1 rounded text-orange-300">predict()</code> は最終的な予測クラスラベルだけを返しますが、
          <code className="bg-gray-800 px-1 rounded text-orange-300">predict_proba()</code> は各クラスに属する確率を返します。
          「どのくらい自信を持って予測しているか」を知りたい場合や、閾値を自分で調整したい場合に
          predict_probaが役立ちます。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">2つの分類器を比較してみよう</h2>
        <p className="text-gray-400 mb-4">同じデータでロジスティック回帰と決定木を学習し、精度と確率予測を確認しましょう。</p>
        <PythonPlayground defaultCode={`from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split

# 合成データを生成(2クラス分類)
X, y = make_classification(
    n_samples=200, n_features=4, n_informative=2, n_redundant=0, random_state=42
)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

# ロジスティック回帰
log_reg = LogisticRegression()
log_reg.fit(X_train, y_train)
print("ロジスティック回帰の精度:", round(log_reg.score(X_test, y_test), 3))

# 決定木(深さを3に制限して過学習を抑える)
tree = DecisionTreeClassifier(max_depth=3, random_state=42)
tree.fit(X_train, y_train)
print("決定木の精度:", round(tree.score(X_test, y_test), 3))

# 確率予測(predict_proba)
proba = log_reg.predict_proba(X_test[:3])
print("\\n先頭3件の確率予測(クラス0, クラス1):")
print(proba.round(3))`} />
      </section>

      <LessonCompleteButton categoryId="sklearn" lessonId="classification" />
      <LessonNav lessons={lessons} currentId="classification" basePath="/learn/sklearn" />
    </div>
  );
}
