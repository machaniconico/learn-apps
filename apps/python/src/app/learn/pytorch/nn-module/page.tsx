import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("pytorch");

export default function NnModulePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-red-400 text-sm font-semibold">PyTorch レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">nn.Moduleとネットワーク定義</h1>
        <p className="text-gray-400">nn.Module・nn.Linear・活性化関数を使ってニューラルネットワークを組み立てる方法を学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">nn.Moduleとは</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          PyTorchでニューラルネットワークを定義するときは、
          <code className="bg-gray-800 px-1 rounded text-red-300">nn.Module</code>を継承したクラスを作ります。
          <code className="bg-gray-800 px-1 rounded text-red-300">__init__</code>で使用する層（レイヤー）を定義し、
          <code className="bg-gray-800 px-1 rounded text-red-300">forward()</code>メソッドにデータがどう流れるか（順伝播）を書きます。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">nn.Linearと活性化関数</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">nn.Linear(in, out)</h3>
            <p className="text-gray-400 text-sm">全結合層。入力に重み行列を掛けてバイアスを足す線形変換 y = Wx + b を行う。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">活性化関数</h3>
            <p className="text-gray-400 text-sm">ReLUやSigmoidなど、線形変換の間に非線形性を加える関数。これがないと層を重ねても線形変換のままになる。</p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">実際のPyTorchコード</h2>
        <p className="text-gray-400 mb-4">全結合層とReLUを組み合わせた、シンプルな2層ネットワークの定義です。</p>
        <PythonPlayground defaultCode={`pytorch_code = """
import torch
import torch.nn as nn

class SimpleNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.fc1 = nn.Linear(2, 3)   # 入力2次元 -> 隠れ層3次元
        self.relu = nn.ReLU()
        self.fc2 = nn.Linear(3, 1)   # 隠れ層3次元 -> 出力1次元

    def forward(self, x):
        x = self.fc1(x)
        x = self.relu(x)
        x = self.fc2(x)
        return x

model = SimpleNet()
x = torch.tensor([1.0, 0.5])
output = model(x)
print(output)
"""
print(pytorch_code)`} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">同じネットワークをNumPyで手作りしよう</h2>
        <p className="text-gray-400 mb-4">
          nn.Linearの正体は「行列とベクトルの掛け算＋足し算」、ReLUは「負の値を0にする関数」に過ぎません。
          NumPyだけを使って、上と同じ構造の順伝播を手作りしてみましょう。
        </p>
        <PythonPlayground defaultCode={`import numpy as np

np.random.seed(0)
# nn.Linear(2, 3) 相当: 重み行列とバイアス
W1 = np.random.randn(3, 2) * 0.1
b1 = np.zeros(3)
# nn.Linear(3, 1) 相当
W2 = np.random.randn(1, 3) * 0.1
b2 = np.zeros(1)

def relu(x):
    return np.maximum(0, x)

x = np.array([1.0, 0.5])

# forward(): fc1 -> relu -> fc2 を手動で再現
hidden = relu(W1 @ x + b1)
output = W2 @ hidden + b2

print("入力:", x)
print("隠れ層出力(ReLU後):", hidden.round(4))
print("最終出力:", output.round(4))
print("\\nnn.Linearは「重み行列との掛け算＋バイアス」、nn.ReLUは「負の値を0にする」だけの処理です。")`} />
      </section>

      <LessonCompleteButton categoryId="pytorch" lessonId="nn-module" />
      <LessonNav lessons={lessons} currentId="nn-module" basePath="/learn/pytorch" />
    </div>
  );
}
