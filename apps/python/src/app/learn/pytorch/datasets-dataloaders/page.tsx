import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("pytorch");

export default function DatasetsDataloadersPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-red-400 text-sm font-semibold">PyTorch レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Dataset・DataLoader</h1>
        <p className="text-gray-400">DatasetとDataLoaderを使ったデータの管理とバッチ処理の仕組みを学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">なぜバッチ処理が必要か</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          大規模なデータセットを一度に全てメモリに載せて計算するのは非効率、あるいは不可能なことがあります。
          そこで学習データを「バッチ」と呼ばれる小さなまとまりに分割し、1バッチずつ順伝播・逆伝播・更新を
          繰り返すのが一般的です。PyTorchでは
          <code className="bg-gray-800 px-1 rounded text-red-300">Dataset</code>と
          <code className="bg-gray-800 px-1 rounded text-red-300">DataLoader</code>がこの役割を担います。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">DatasetとDataLoaderの役割</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">Dataset</h3>
            <p className="text-gray-400 text-sm">
              <code className="text-red-300">__len__</code>（データ数を返す）と
              <code className="text-red-300">__getitem__</code>（i番目のデータを返す）を実装したクラス。
              「1件のデータをどう取得するか」を定義する。
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">DataLoader</h3>
            <p className="text-gray-400 text-sm">
              Datasetをラップし、batch_sizeで指定した件数ごとにまとめて取り出す。shuffle=Trueで毎エポック順序をランダム化できる。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">実際のPyTorchコード</h2>
        <p className="text-gray-400 mb-4">自作のDatasetクラスとDataLoaderを組み合わせる典型的なコードです。</p>
        <PythonPlayground defaultCode={`pytorch_code = """
import torch
from torch.utils.data import Dataset, DataLoader

class MyDataset(Dataset):
    def __init__(self, data):
        self.data = data

    def __len__(self):
        return len(self.data)

    def __getitem__(self, idx):
        return self.data[idx]

dataset = MyDataset(list(range(10)))
loader = DataLoader(dataset, batch_size=3, shuffle=False)

for i, batch in enumerate(loader):
    print(f"バッチ{i+1}: {batch}")
"""
print(pytorch_code)`} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">バッチ分割をPythonで手作りしよう</h2>
        <p className="text-gray-400 mb-4">
          DataLoaderがやっていることの核心は「データをbatch_size件ずつ区切って順番に取り出す」ことです。
          スライスを使って同じ動きを再現してみましょう。
        </p>
        <PythonPlayground defaultCode={`data = list(range(10))
batch_size = 3

# DataLoader(dataset, batch_size=3, shuffle=False) と同じ動きを再現
batches = [data[i:i + batch_size] for i in range(0, len(data), batch_size)]

for i, batch in enumerate(batches):
    print(f"バッチ{i+1}: {batch}")

print(f"\\n全{len(data)}件のデータを、{len(batches)}個のバッチに分割しました。")
print("最後のバッチは端数のため、他より件数が少なくなることがあります。")`} />
      </section>

      <LessonCompleteButton categoryId="pytorch" lessonId="datasets-dataloaders" />
      <LessonNav lessons={lessons} currentId="datasets-dataloaders" basePath="/learn/pytorch" />
    </div>
  );
}
