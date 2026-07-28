import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("pytorch");

export default function TrainingLoopPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-red-400 text-sm font-semibold">PyTorch レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">学習ループ</h1>
        <p className="text-gray-400">損失関数・オプティマイザ・学習ループという、PyTorchの学習コードに共通する「型」を学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">学習ループの基本パーツ</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">損失関数（loss）</h3>
            <p className="text-gray-400 text-sm">予測と正解のズレを数値化する関数。回帰ならMSELoss、分類ならCrossEntropyLossがよく使われる。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">オプティマイザ（optimizer）</h3>
            <p className="text-gray-400 text-sm">勾配をもとにパラメータを更新するアルゴリズム。SGDやAdamが代表的。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">エポック（epoch）</h3>
            <p className="text-gray-400 text-sm">学習データ全体を1周すること。通常、数十〜数百エポック繰り返して学習する。</p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">実際のPyTorchコード</h2>
        <p className="text-gray-400 mb-4">
          どんなPyTorchのモデルでも、学習ループは基本的に次の型に沿って書かれます。
        </p>
        <PythonPlayground defaultCode={`pytorch_code = """
import torch
import torch.nn as nn

model = nn.Linear(1, 1)
loss_fn = nn.MSELoss()
optimizer = torch.optim.SGD(model.parameters(), lr=0.01)

for epoch in range(100):
    optimizer.zero_grad()          # 1. 前回の勾配をリセット
    y_pred = model(X_train)        # 2. 順伝播で予測
    loss = loss_fn(y_pred, y_train)  # 3. 損失を計算
    loss.backward()                # 4. 逆伝播で勾配を計算
    optimizer.step()               # 5. 勾配を使ってパラメータを更新

    if epoch % 20 == 0:
        print(f"epoch {epoch}: loss={loss.item():.4f}")
"""
print(pytorch_code)`} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">学習ループをNumPyで手作りしよう</h2>
        <p className="text-gray-400 mb-4">
          optimizer.zero_grad()・loss.backward()・optimizer.step()がやっていることを、
          単純な線形回帰 y = wx + b の勾配降下法として手動で実装してみましょう。
        </p>
        <PythonPlayground defaultCode={`import numpy as np

# 学習データ(random_stateで再現性を確保)
rng = np.random.RandomState(0)
X = rng.uniform(-5, 5, size=20)
y_true = 2 * X + 1 + rng.normal(0, 0.5, size=20)  # 真の関係: y = 2x + 1 + ノイズ

w, b = 0.0, 0.0   # パラメータの初期値
lr = 0.05         # 学習率

for epoch in range(40):
    y_pred = w * X + b                              # 順伝播に相当
    loss = np.mean((y_pred - y_true) ** 2)           # 損失関数(MSE)に相当

    # 勾配を手動で計算(MSEをw, bで微分した式)
    grad_w = np.mean(2 * (y_pred - y_true) * X)
    grad_b = np.mean(2 * (y_pred - y_true))

    # パラメータの更新: optimizer.step() に相当
    w -= lr * grad_w
    b -= lr * grad_b

    if (epoch + 1) % 10 == 0 or epoch == 0:
        print(f"epoch {epoch+1}: loss={loss:.4f} w={w:.4f} b={b:.4f}")

print("\\nエポックを重ねるごとにlossが減り、w・bが真の値(w=2, b=1)に近づいていきます。")`} />
      </section>

      <LessonCompleteButton categoryId="pytorch" lessonId="training-loop" />
      <LessonNav lessons={lessons} currentId="training-loop" basePath="/learn/pytorch" />
    </div>
  );
}
