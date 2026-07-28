import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("pytorch");

export default function AutogradPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-red-400 text-sm font-semibold">PyTorch レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">自動微分（autograd）</h1>
        <p className="text-gray-400">requires_grad・backward・勾配という、ニューラルネットワーク学習の中心となる考え方を学びます。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">なぜ勾配が必要か</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          ニューラルネットワークの学習とは、損失関数（予測と正解のズレ）を最小化するように
          パラメータを少しずつ調整していくプロセスです。「どの方向にどれだけパラメータを動かせば
          損失が減るか」を知るために、損失関数のパラメータに対する勾配（微分値）が必要になります。
          PyTorchの<code className="bg-gray-800 px-1 rounded text-red-300">autograd</code>は、
          この勾配計算を自動的に行う仕組みです。
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">requires_gradとbackward</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">requires_grad=True</h3>
            <p className="text-gray-400 text-sm">このテンソルに対する勾配を計算・記録したい、とPyTorchに伝えるフラグ。学習対象のパラメータに設定する。</p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">backward()</h3>
            <p className="text-gray-400 text-sm">計算の履歴（計算グラフ）を逆方向にたどり、連鎖律で各テンソルの勾配を自動計算し.grad属性に格納する。</p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">実際のPyTorchコード</h2>
        <p className="text-gray-400 mb-4">y = x² という単純な式に対して、自動微分で勾配を求めるコードです。</p>
        <PythonPlayground defaultCode={`pytorch_code = """
import torch

# requires_grad=True で勾配を追跡する
x = torch.tensor(2.0, requires_grad=True)
y = x ** 2

# backward() で dy/dx を自動計算
y.backward()

print("y =", y.item())
print("dy/dx =", x.grad.item())  # 2x = 4.0
"""
print(pytorch_code)`} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">手動微分でautogradの仕組みを再現しよう</h2>
        <p className="text-gray-400 mb-4">
          autogradが自動で行っていることは、実は手計算でも求められます。y = x² + 3x + 1 の微分
          （dy/dx = 2x + 3）を手動で実装し、数値微分（有限差分）で検算してみましょう。
        </p>
        <PythonPlayground defaultCode={`def f(x):
    return x ** 2 + 3 * x + 1

def grad_f(x):
    # 手動微分: d/dx(x^2 + 3x + 1) = 2x + 3
    return 2 * x + 3

x = 2.0
print(f"f({x}) = {f(x)}")
print(f"手動微分 grad_f({x}) = {grad_f(x)}")

# 数値微分(有限差分)で検算: f'(x) ≈ (f(x+h) - f(x-h)) / (2h)
h = 1e-5
numerical_grad = (f(x + h) - f(x - h)) / (2 * h)
print(f"数値微分による検算: {numerical_grad:.4f}")
print("\\nautogradのbackward()は、この微分計算を任意の複雑な式に対して自動で行う仕組みです。")`} />
      </section>

      <LessonCompleteButton categoryId="pytorch" lessonId="autograd" />
      <LessonNav lessons={lessons} currentId="autograd" basePath="/learn/pytorch" />
    </div>
  );
}
