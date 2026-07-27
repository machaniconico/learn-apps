import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("pytorch");

export default function PytorchIntroPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-red-400 text-sm font-semibold">PyTorch レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">PyTorch入門</h1>
        <p className="text-gray-400">テンソルの生成と演算、そしてNumPyとの関係を学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">PyTorchとは</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          PyTorchはMeta社（旧Facebook）が開発するディープラーニングフレームワークです。
          研究分野で特に人気が高く、画像認識・自然言語処理・音声処理など幅広い分野で使われています。
          中心となるデータ構造は<code className="bg-gray-800 px-1 rounded text-red-300">Tensor</code>（テンソル）で、
          これはNumPyのndarrayと非常によく似た多次元配列です。
        </p>
        <div className="bg-gray-900 border border-red-500/20 rounded-xl p-4 mb-4">
          <p className="text-sm text-gray-300">
            <span className="text-red-400 font-semibold">重要な注意：</span>
            この学習アプリのPythonプレイグラウンドはブラウザ上のPyodideで動いており、PyTorch自体は
            インストールされていません。以降、実際のPyTorchコードは文字列として表示し、
            同じ考え方をNumPyで実際に動かして体験する、という2段構成で進めます。
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">テンソルとNumPy配列の対応関係</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          PyTorchのテンソル操作は、NumPyの配列操作とほぼ1対1で対応しています。
          <code className="bg-gray-800 px-1 rounded text-red-300">torch.tensor()</code> は
          <code className="bg-gray-800 px-1 rounded text-red-300">np.array()</code> に、
          <code className="bg-gray-800 px-1 rounded text-red-300">torch.zeros()</code> は
          <code className="bg-gray-800 px-1 rounded text-red-300">np.zeros()</code> に相当し、
          四則演算・行列積（@）・reshapeなどの操作もほとんど同じ書き方になります。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">実際のPyTorchコード</h2>
        <p className="text-gray-400 mb-4">まずは実際のPyTorchでテンソルを作成・演算するコードを見てみましょう。</p>
        <PythonPlayground defaultCode={`pytorch_code = """
import torch

# テンソルの作成
a = torch.tensor([1.0, 2.0, 3.0])
b = torch.tensor([4.0, 5.0, 6.0])

print("a + b =", a + b)
print("a * b =", a * b)
print("内積 a @ b =", a @ b)

# ゼロ埋めテンソル
c = torch.zeros(2, 3)
print(c)
"""
print(pytorch_code)`} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">NumPyで同じ操作を体験しよう</h2>
        <p className="text-gray-400 mb-4">
          テンソル演算の考え方は、これまで学んだNumPyの配列演算そのものです。実際に動かして確認しましょう。
        </p>
        <PythonPlayground defaultCode={`import numpy as np

# NumPyの配列 = PyTorchのテンソルと同じ発想のデータ構造
a = np.array([1.0, 2.0, 3.0])
b = np.array([4.0, 5.0, 6.0])

print("a + b =", a + b)
print("a * b =", a * b)
print("内積 a @ b =", a @ b)

c = np.zeros((2, 3))
print("\\nzeros((2, 3)):")
print(c)`} />
      </section>

      <LessonCompleteButton categoryId="pytorch" lessonId="pytorch-intro" />
      <LessonNav lessons={lessons} currentId="pytorch-intro" basePath="/learn/pytorch" />
    </div>
  );
}
