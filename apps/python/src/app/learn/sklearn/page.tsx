import { PythonPlayground } from "@/components/python-playground";
import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("sklearn");

const quizQuestions: QuizQuestion[] = [
  {
    question: "scikit-learnの全てのモデルに共通するAPIの組み合わせはどれですか？",
    options: [
      "compile() と execute()",
      "fit() と predict()",
      "train() と infer()",
      "learn() と guess()",
    ],
    answer: 1,
    explanation: "scikit-learnはEstimator APIという設計思想を持ち、どのモデルでも fit(X, y) で学習し predict(X) で予測するという共通のインターフェースで扱えます。",
  },
  {
    question: "train_test_split() の主な役割はどれですか？",
    options: [
      "モデルの精度を計算する",
      "データを学習用とテスト用に分割する",
      "欠損値を補完する",
      "特徴量を正規化する",
    ],
    answer: 1,
    explanation: "train_test_split() はデータセットを学習用（train）とテスト用（test）に分割し、未知データに対する性能を公正に評価できるようにします。",
  },
  {
    question: "StandardScaler がデータに対して行う変換はどれですか？",
    options: [
      "全ての値を0〜1の範囲に収める",
      "平均0・標準偏差1になるよう標準化する",
      "文字列を数値に変換する",
      "欠損値を平均値で埋める",
    ],
    answer: 1,
    explanation: "StandardScaler は各特徴量から平均を引き、標準偏差で割ることで、平均0・標準偏差1のスケールに標準化します。距離ベースや勾配ベースのアルゴリズムで重要な前処理です。",
  },
  {
    question: "LogisticRegression で predict_proba() を呼び出すと何が得られますか？",
    options: [
      "各クラスに分類される確率",
      "予測クラスのラベルのみ",
      "モデルの学習にかかった時間",
      "特徴量の重要度",
    ],
    answer: 0,
    explanation: "predict_proba() は各サンプルが各クラスに属する確率を返します。predict() はこの確率が最大のクラスラベルだけを返します。",
  },
  {
    question: "回帰モデルの評価指標のうち、誤差の二乗平均の平方根を表すのはどれですか？",
    options: ["MAE", "RMSE", "R²", "Accuracy"],
    answer: 1,
    explanation: "RMSE（Root Mean Squared Error）は予測誤差を二乗して平均し、平方根を取った指標です。大きな誤差をより強く罰する性質があります。",
  },
  {
    question: "交差検証（cross-validation）を行う目的として最も適切なものはどれですか？",
    options: [
      "学習を高速化するため",
      "データの分割方法による評価のばらつきを抑え、汎化性能を安定して見積もるため",
      "特徴量の数を減らすため",
      "ハイパーパラメータを自動生成するため",
    ],
    answer: 1,
    explanation: "交差検証はデータを複数のグループに分け、学習と評価の組み合わせを変えながら複数回評価することで、1回の分割に依存しない安定した性能評価を得られます。",
  },
  {
    question: "混同行列（confusion matrix）から計算できないものはどれですか？",
    options: ["precision（適合率）", "recall（再現率）", "f1スコア", "学習にかかったエポック数"],
    answer: 3,
    explanation: "混同行列は真陽性・偽陽性・真陰性・偽陰性の件数を表し、precision・recall・f1スコアはここから計算できます。エポック数は学習の反復回数であり、混同行列とは無関係です。",
  },
  {
    question: "Pipeline を使う主な利点はどれですか？",
    options: [
      "モデルの精度が自動的に上がる",
      "前処理とモデルを1つのオブジェクトにまとめ、学習・予測の手順を一貫して管理できる",
      "GPUを自動的に使うようになる",
      "データの読み込み速度が上がる",
    ],
    answer: 1,
    explanation: "Pipeline は前処理（スケーリングやエンコーディング）とモデルを1つの流れとして結合し、fit・predictを一度の呼び出しで実行できるため、学習時とテスト時の前処理漏れを防げます。",
  },
];

export default function SklearnPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-orange-400 mb-2">scikit-learn</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="intermediate" />
          <span className="text-gray-500 text-sm">6レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          Pythonで最も使われている機械学習ライブラリscikit-learnを学びましょう。fit・predictという
          共通のEstimator APIを軸に、前処理・分類・回帰・モデル評価・パイプラインまで、
          機械学習の一連の流れを体系的に身につけます。
        </p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId="sklearn" totalLessons={6} color="orange" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/sklearn" color="orange" categoryId="sklearn" />
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-6">scikit-learnでできること</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-gray-900 border border-orange-500/20">
            <div className="text-2xl mb-2">🎯</div>
            <h3 className="text-orange-400 font-bold mb-1">統一されたAPI</h3>
            <p className="text-gray-400 text-sm">どのアルゴリズムもfit・predictという同じ手順で扱えるため、モデルの比較や差し替えが容易です。</p>
          </div>
          <div className="p-5 rounded-xl bg-gray-900 border border-orange-500/20">
            <div className="text-2xl mb-2">🧪</div>
            <h3 className="text-orange-400 font-bold mb-1">前処理からモデル評価まで</h3>
            <p className="text-gray-400 text-sm">スケーリング・分割・交差検証・各種評価指標が揃っており、機械学習の一連の流れを一つのライブラリで完結できます。</p>
          </div>
          <div className="p-5 rounded-xl bg-gray-900 border border-orange-500/20">
            <div className="text-2xl mb-2">🔗</div>
            <h3 className="text-orange-400 font-bold mb-1">NumPy・Pandasとの連携</h3>
            <p className="text-gray-400 text-sm">ndarrayやDataFrameをそのまま入力に使え、これまで学んだNumPy・Pandasの知識をそのまま活かせます。</p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">分類モデルを学習してみよう</h2>
        <p className="text-gray-400 mb-4">Estimator APIのfit・predictの流れを、実際に小さなデータで体験してみましょう。</p>
        <PythonPlayground defaultCode={`from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.datasets import make_classification

# 合成データを生成(random_stateで再現性を確保)
X, y = make_classification(
    n_samples=200, n_features=4, n_informative=2, n_redundant=0, random_state=42
)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

# モデルの作成・学習・予測はどのアルゴリズムでも同じ手順
model = LogisticRegression()
model.fit(X_train, y_train)

print("テストデータでの精度:", round(model.score(X_test, y_test), 3))
print("先頭5件の予測:", model.predict(X_test[:5]))
print("先頭5件の正解:", y_test[:5])`} />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">理解度チェック</h2>
        <Quiz questions={quizQuestions} color="orange" />
      </section>
    </div>
  );
}
