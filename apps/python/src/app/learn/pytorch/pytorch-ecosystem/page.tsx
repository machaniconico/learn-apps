import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { PythonPlayground } from "@/components/python-playground";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("pytorch");

export default function PytorchEcosystemPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="text-red-400 text-sm font-semibold">PyTorch レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">PyTorchエコシステム</h1>
        <p className="text-gray-400">torchvision・Hugging Face・scikit-learnとの使い分けを学び、機械学習ツールの全体像を整理します。</p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">PyTorch周辺のライブラリ</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">torchvision</h3>
            <p className="text-gray-400 text-sm">
              画像処理向けの公式ライブラリ。定番のデータセット、画像の前処理（transforms）、
              ResNetなどの学習済みモデルを提供する。
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
            <h3 className="text-red-400 font-semibold mb-2">Hugging Face Transformers</h3>
            <p className="text-gray-400 text-sm">
              BERT・GPT系など事前学習済みの大規模言語モデルを、数行のコードで利用できるライブラリ。
              内部でPyTorch（またはTensorFlow/JAX）を使用する。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">実際のコード例</h2>
        <p className="text-gray-400 mb-4">torchvisionでの画像前処理と、Hugging Faceでの推論の雰囲気をコードで確認しましょう。</p>
        <PythonPlayground defaultCode={`ecosystem_code = """
# torchvision: 画像の前処理とデータセット
import torchvision.transforms as transforms
from torchvision.datasets import CIFAR10

transform = transforms.Compose([
    transforms.ToTensor(),
    transforms.Normalize((0.5,), (0.5,)),
])
dataset = CIFAR10(root="./data", train=True, transform=transform, download=True)

# Hugging Face Transformers: 事前学習済みモデルで推論
from transformers import pipeline

classifier = pipeline("sentiment-analysis")
result = classifier("This movie was fantastic!")
print(result)
"""
print(ecosystem_code)`} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">scikit-learn・PyTorch・Hugging Faceの使い分け</h2>
        <p className="text-gray-400 leading-relaxed mb-4">
          「機械学習をやりたい」と思ったとき、最初にどのツールを選ぶべきかは扱うデータの種類によって変わります。
          この判断基準をPythonの辞書で整理してみましょう（実際に動くコードです）。
        </p>
        <PythonPlayground defaultCode={`tool_guide = {
    "表形式データ(顧客データ・売上など)": "scikit-learn（ロジスティック回帰・決定木など）",
    "画像認識をゼロから作り込みたい": "PyTorch + torchvision",
    "文章の感情分析・要約など自然言語処理": "Hugging Face Transformers（内部はPyTorch）",
    "既存の分類・回帰をとにかく素早く試したい": "scikit-learn",
    "独自のニューラルネットワーク構造を研究したい": "PyTorch",
}

for use_case, recommendation in tool_guide.items():
    print(f"・{use_case}")
    print(f"  → {recommendation}\\n")

print("表形式データにはscikit-learnがシンプルで十分なことが多く、")
print("画像・音声・テキストなど大規模な非構造化データではPyTorchが力を発揮します。")`} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-3">ここまでの学習を振り返る</h2>
        <p className="text-gray-400 leading-relaxed">
          scikit-learnでは「与えられた特徴量から効率よく予測する」実務寄りの機械学習を、PyTorchでは
          「テンソル・自動微分・nn.Module・学習ループ」というニューラルネットワークの基礎を学びました。
          どちらも機械学習エンジニアにとって欠かせない基盤であり、扱う問題の性質に応じて適切な方を選ぶ判断力が重要です。
        </p>
      </section>

      <LessonCompleteButton categoryId="pytorch" lessonId="pytorch-ecosystem" />
      <LessonNav lessons={lessons} currentId="pytorch-ecosystem" basePath="/learn/pytorch" />
    </div>
  );
}
