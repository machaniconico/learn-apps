import { PythonPlayground } from "@/components/python-playground";
import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("pytorch");

const quizQuestions: QuizQuestion[] = [
  {
    question: "PyTorchのテンソル（Tensor）に最も近いNumPyの概念はどれですか？",
    options: ["リスト", "ndarray（多次元配列）", "辞書", "ジェネレータ"],
    answer: 1,
    explanation: "PyTorchのTensorはNumPyのndarrayとほぼ同じ多次元配列のデータ構造で、加えてGPU計算と自動微分をサポートしています。",
  },
  {
    question: "requires_grad=True を設定したテンソルに対して勾配を計算するメソッドはどれですか？",
    options: ["grad()", "backward()", "differentiate()", "compute_grad()"],
    answer: 1,
    explanation: "backward() を呼び出すと、計算グラフを逆にたどって連鎖律に基づき各テンソルの勾配が自動的に計算され、.grad属性に格納されます。",
  },
  {
    question: "PyTorchでニューラルネットワークの層を定義する際に継承する基底クラスはどれですか？",
    options: ["nn.Layer", "nn.Module", "nn.Network", "nn.Model"],
    answer: 1,
    explanation: "nn.Module はPyTorchの全てのレイヤー・モデルの基底クラスです。__init__でレイヤーを定義し、forward()で順伝播の計算を書きます。",
  },
  {
    question: "典型的な学習ループで、各バッチの学習前に勾配を初期化するために呼び出す処理はどれですか？",
    options: ["optimizer.step()", "optimizer.zero_grad()", "loss.backward()", "model.eval()"],
    answer: 1,
    explanation: "PyTorchでは勾配がデフォルトで累積されるため、各バッチの学習前に optimizer.zero_grad() で前回の勾配をリセットする必要があります。",
  },
  {
    question: "学習ループで optimizer.step() の役割はどれですか？",
    options: [
      "損失を計算する",
      "計算された勾配を使ってモデルのパラメータを更新する",
      "データをバッチに分割する",
      "モデルを評価モードに切り替える",
    ],
    answer: 1,
    explanation: "loss.backward() で計算された勾配をもとに、optimizer.step() が学習率に従ってモデルのパラメータ（重み・バイアス）を更新します。",
  },
  {
    question: "DataLoader の主な役割はどれですか？",
    options: [
      "モデルの構造を定義する",
      "Datasetからデータをバッチ単位で取り出し、必要ならシャッフルする",
      "損失関数を計算する",
      "GPUのメモリを解放する",
    ],
    answer: 1,
    explanation: "DataLoaderはDatasetをラップし、指定したbatch_sizeでデータをまとめて取り出したり、shuffle=Trueで順序をランダム化したりする機能を提供します。",
  },
  {
    question: "自然言語処理で事前学習済みモデルを手軽に使いたいとき、最も適したライブラリはどれですか？",
    options: ["Hugging Face Transformers", "Matplotlib", "pytest", "Flask"],
    answer: 0,
    explanation: "Hugging Face Transformersは、BERTやGPT系などの事前学習済みモデルを簡単にダウンロード・利用できるライブラリで、PyTorchやTensorFlowのバックエンドで動作します。",
  },
  {
    question: "表形式（構造化）データの分類・回帰にまず試すべきライブラリとして適切なのはどれですか？",
    options: ["PyTorch", "scikit-learn", "torchvision", "Matplotlib"],
    answer: 1,
    explanation: "表形式データでは、scikit-learnのロジスティック回帰や決定木・勾配ブースティング系のモデルがシンプルかつ高性能なことが多く、まず試す選択肢として適しています。PyTorchは画像・音声・テキストなど大規模な非構造化データに強みがあります。",
  },
];

export default function PytorchPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-red-400 mb-2">PyTorch</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty="advanced" />
          <span className="text-gray-500 text-sm">6レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">
          ディープラーニングフレームワークPyTorchの基本概念を学びましょう。テンソル演算・自動微分（autograd）・
          nn.Moduleによるネットワーク定義・学習ループの型を理解し、scikit-learnとの使い分けまで体系的に学びます。
          この学習アプリのPython実行環境ではPyTorch自体は動かせないため、実際のコードを確認しながら、
          NumPyで仕組みを手を動かして体験する構成になっています。
        </p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId="pytorch" totalLessons={6} color="red" />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={lessons} basePath="/learn/pytorch" color="red" categoryId="pytorch" />
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-6">PyTorchでできること</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-gray-900 border border-red-500/20">
            <div className="text-2xl mb-2">🔥</div>
            <h3 className="text-red-400 font-bold mb-1">テンソル計算とGPU</h3>
            <p className="text-gray-400 text-sm">NumPyに似たテンソル演算を、GPU上で高速に実行できます。大規模なデータやモデルの学習に不可欠です。</p>
          </div>
          <div className="p-5 rounded-xl bg-gray-900 border border-red-500/20">
            <div className="text-2xl mb-2">🧠</div>
            <h3 className="text-red-400 font-bold mb-1">自動微分（autograd）</h3>
            <p className="text-gray-400 text-sm">複雑なニューラルネットワークでも、backward()一つで全パラメータの勾配を自動的に計算します。</p>
          </div>
          <div className="p-5 rounded-xl bg-gray-900 border border-red-500/20">
            <div className="text-2xl mb-2">🖼️</div>
            <h3 className="text-red-400 font-bold mb-1">画像・音声・テキストに強い</h3>
            <p className="text-gray-400 text-sm">torchvisionやHugging Faceと連携し、画像認識・自然言語処理など非構造化データの深層学習に広く使われます。</p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">この学習アプリでのPyTorchの扱い方</h2>
        <p className="text-gray-400 mb-4">
          ブラウザ上のPython実行環境（Pyodide）にはPyTorchが含まれていないため、各レッスンでは
          「実際のPyTorchコードをテキストとして確認する」パートと、「同じ考え方をNumPyや純粋なPythonで
          手を動かして再現する」パートをセットで用意しています。動かして体感しながら、実際のPyTorchコードの
          読み方も身につけていきましょう。
        </p>
        <PythonPlayground defaultCode={`# 実際のPyTorchコード(この環境では実行できないため文字列として表示します)
pytorch_code = """
import torch

x = torch.tensor([1.0, 2.0, 3.0])
y = torch.tensor([4.0, 5.0, 6.0])
print(x + y)
"""
print(pytorch_code)

# ここから先はNumPyで同じ計算を実際に動かして確認します
import numpy as np
x = np.array([1.0, 2.0, 3.0])
y = np.array([4.0, 5.0, 6.0])
print("NumPyでの計算結果:", x + y)`} />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-3">理解度チェック</h2>
        <Quiz questions={quizQuestions} color="red" />
      </section>
    </div>
  );
}
