"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { saveFinalExamScore } from "@/lib/progress";

interface Question {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    question: "「システムは99.9%の可用性を維持しなければならない」という記述はどの要件に分類されるか？",
    options: ["非機能要件", "機能要件", "ユーザーストーリー", "受け入れ基準"],
    answer: 0,
    explanation: "可用性・性能・セキュリティなど「システムがどのように動作するか」を示すものは非機能要件です。",
  },
  {
    question: "MVP(Minimum Viable Product)の目的として最も適切なものはどれか？",
    options: [
      "完璧な製品を最初から作ること",
      "最小限の機能で仮説を検証し学びを得ること",
      "コストを度外視して機能を詰め込むこと",
      "テストを省略して早くリリースすること",
    ],
    answer: 1,
    explanation: "MVPは最小限の機能で市場やユーザーの反応を検証し、学びを得ながら製品を育てる考え方です。",
  },
  {
    question: "単一責任の原則(SRP)が意図することはどれか？",
    options: [
      "クラスは1つのメソッドしか持ってはいけない",
      "クラスは継承してはいけない",
      "クラスを変更する理由は1つだけであるべき",
      "クラスはインターフェースを実装してはいけない",
    ],
    answer: 2,
    explanation: "SRPは「クラスを変更する理由は1つだけであるべき」という原則で、責任を分割することで変更の影響範囲を限定します。",
  },
  {
    question: "「将来使うかもしれない機能を先取りして実装しない」という考え方を表す原則はどれか？",
    options: ["DRY", "KISS", "SRP", "YAGNI"],
    answer: 3,
    explanation: "YAGNI(You Aren't Gonna Need It)は、今必要でない機能を先取りして実装しないという原則です。",
  },
  {
    question: "レイヤードアーキテクチャの一般的な層構成に含まれないものはどれか？",
    options: ["ロードバランサー層", "プレゼンテーション層", "ビジネスロジック層", "データアクセス層"],
    answer: 0,
    explanation: "ロードバランサーはインフラ上の分散装置であり、アプリケーションの論理層(プレゼンテーション/ビジネスロジック/データアクセス)には含まれません。",
  },
  {
    question: "マイクロサービスアーキテクチャの一般的なデメリットはどれか？",
    options: [
      "デプロイの独立性が失われる",
      "サービス間通信や運用の複雑さが増す",
      "スケールする単位を選べなくなる",
      "単一障害点が必ず発生する",
    ],
    answer: 1,
    explanation: "マイクロサービスは独立したデプロイやスケールが可能になる一方、サービス間通信の管理や運用の複雑さが増加します。",
  },
  {
    question: "キャッシュを導入する際に最も注意すべき課題はどれか？",
    options: ["ディスク容量の圧迫", "CPU使用率の低下", "キャッシュと元データの整合性(無効化)", "ネットワーク帯域の増加"],
    answer: 2,
    explanation: "キャッシュは速度を向上させる一方、元データが更新された際にキャッシュをどう無効化・更新するかという整合性の課題が生じます。",
  },
  {
    question: "CAP定理においてネットワーク分断(Partition)が発生した際、システムが選択を迫られる2つの特性はどれか？",
    options: [
      "一貫性(Consistency)と分断耐性(Partition tolerance)",
      "可用性(Availability)と分断耐性(Partition tolerance)",
      "スケーラビリティとレイテンシ",
      "一貫性(Consistency)と可用性(Availability)",
    ],
    answer: 3,
    explanation: "分断は現実に避けられないため、分断発生時は一貫性(C)と可用性(A)のどちらを優先するかの選択が求められます。",
  },
  {
    question: "GitHub Flowの特徴として正しいものはどれか？",
    options: [
      "mainブランチから機能ブランチを切り、レビュー後すぐmainにマージするシンプルな運用",
      "developブランチを常設し複雑なリリースサイクルを管理する",
      "リリースごとに専用のreleaseブランチを長期運用する",
      "ブランチを一切使わずmainに直接コミットする",
    ],
    answer: 0,
    explanation: "GitHub Flowはmainから機能ブランチを切り、プルリクエストでレビューしてすぐmainにマージするシンプルなモデルです。",
  },
  {
    question: "既存のAPIを削除する破壊的変更を行った場合、セマンティックバージョニングではどの番号を上げるべきか？",
    options: ["パッチバージョン", "メジャーバージョン", "マイナーバージョン", "ビルド番号"],
    answer: 1,
    explanation: "後方互換性を壊す変更はメジャーバージョンを上げることで、利用者に影響範囲を明示します。",
  },
  {
    question: "建設的なコードレビューのあり方として適切なものはどれか？",
    options: [
      "個人の書き方の癖を強く否定する",
      "好みの違いだけで大量の指摘を入れる",
      "「なぜこの実装にしたか」を尋ねながら改善案を提案する",
      "レビューを省略して素早くマージする",
    ],
    answer: 2,
    explanation: "コードレビューは人格攻撃ではなく、意図を確認しながら改善案を共有する建設的な対話であるべきです。",
  },
  {
    question: "リファクタリングの定義として最も適切なものはどれか？",
    options: [
      "バグを修正しながら機能を追加すること",
      "テストを削除してコードを簡略化すること",
      "新機能のために大幅な仕様変更を行うこと",
      "外部から見た振る舞いを変えずに内部構造を改善すること",
    ],
    answer: 3,
    explanation: "リファクタリングは動作(振る舞い)を変えずに、内部の構造を読みやすく・変更しやすく整理することです。",
  },
  {
    question: "テストピラミッドの考え方として正しいものはどれか？",
    options: [
      "単体テストを土台に多く配置し、E2Eテストは少なく保つ",
      "E2Eテストを最も多く書くべき",
      "すべてのテストを結合テストだけで済ませる",
      "テストの種類は区別する必要がない",
    ],
    answer: 0,
    explanation: "実行が速く安価な単体テストを土台に多く配置し、実行コストの高いE2Eテストは頂点に少なく配置するのがテストピラミッドの考え方です。",
  },
  {
    question: "テスト駆動開発(TDD)のサイクルとして正しい順序はどれか？",
    options: [
      "実装 → テスト → リファクタリング",
      "テスト(Red) → 実装(Green) → リファクタリング(Refactor)",
      "リファクタリング → テスト → 実装",
      "テスト → リファクタリング → 実装",
    ],
    answer: 1,
    explanation: "TDDはRed(失敗するテストを書く)→Green(通す実装をする)→Refactor(整理する)のサイクルで進めます。",
  },
  {
    question: "継続的インテグレーション(CI)の主な目的はどれか？",
    options: [
      "リリース作業を手動で慎重に行うこと",
      "コードレビューを廃止すること",
      "変更を頻繁に統合しビルド・テストを自動実行して問題を早期発見すること",
      "本番環境への直接デプロイを推奨すること",
    ],
    answer: 2,
    explanation: "CIは変更を頻繁に統合し、自動テストで問題を早期に検出することでコンフリクトや不具合の発見を早めます。",
  },
  {
    question: "カナリアリリースの特徴として正しいものはどれか？",
    options: [
      "全ユーザーに一斉に新バージョンを公開する",
      "旧バージョンを完全に削除してから新バージョンを公開する",
      "リリース後のロールバックを想定しない",
      "一部のユーザーやサーバーにまず公開し、問題がないか確認しながら対象を広げる",
    ],
    answer: 3,
    explanation: "カナリアリリースは段階的に公開範囲を広げることで、障害発生時の影響範囲を小さく抑える手法です。",
  },
  {
    question: "オブザーバビリティを構成する3本柱として正しい組み合わせはどれか？",
    options: ["ログ・メトリクス・トレース", "バックアップ・冗長化・監視", "CPU・メモリ・ディスク", "テスト・レビュー・デプロイ"],
    answer: 0,
    explanation: "ログ・メトリクス・トレースの3種類のデータを組み合わせることで、システム内部の状態を外部から把握できます。",
  },
  {
    question: "ポストモーテム(振り返り)を行う上で最も重要な姿勢はどれか？",
    options: [
      "原因を作った個人を特定し責任を追及する",
      "個人を責めず、根本原因と再発防止策に焦点を当てる",
      "障害の詳細を記録せず口頭のみで共有する",
      "軽微な障害は振り返りの対象外とする",
    ],
    answer: 1,
    explanation: "ポストモーテムは非難ではなく学習を目的とし、根本原因の特定と再発防止策の合意に焦点を当てます。",
  },
  {
    question: "技術的負債への向き合い方として適切なものはどれか？",
    options: [
      "一切気にせず開発速度だけを優先する",
      "見つけ次第すべて即座に修正しリリースを止める",
      "影響の大きい箇所から優先順位をつけて計画的に返済する",
      "負債は自然に消えるので放置してよい",
    ],
    answer: 2,
    explanation: "技術的負債はゼロにする必要はなく、ビジネスへの影響度を見極めて優先順位をつけながら計画的に解消するのが現実的です。",
  },
  {
    question: "後方互換性を維持する上で重要なことはどれか？",
    options: [
      "既存の利用者への影響を考慮せず自由に変更する",
      "古いAPIは通知なく即座に削除する",
      "ドキュメントの更新は不要である",
      "破壊的変更を行う際はバージョン番号や移行期間を通じて利用者に明確に伝える",
    ],
    answer: 3,
    explanation: "後方互換性を壊す変更は、バージョニングや移行期間の提供を通じて利用者に十分な事前通知を行うことが重要です。",
  },
];

export default function FinalExamPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(QUESTIONS.length).fill(null)
  );

  if (!mounted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="animate-pulse h-8 w-64 bg-gray-800 rounded mb-8" />
      </div>
    );
  }

  const q = QUESTIONS[currentQ];
  const totalQ = QUESTIONS.length;
  const progressPercent = finished
    ? 100
    : Math.round((currentQ / totalQ) * 100);

  function handleSelect(idx: number) {
    if (showExplanation) return;
    setSelected(idx);
    setShowExplanation(true);

    const newAnswers = [...answers];
    newAnswers[currentQ] = idx;
    setAnswers(newAnswers);

    if (idx === q.answer) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (currentQ < totalQ - 1) {
      setCurrentQ((c) => c + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      // score is already updated via setState; compute from answers
      let correct = 0;
      const updatedAnswers = [...answers];
      updatedAnswers[currentQ] = selected;
      for (let i = 0; i < totalQ; i++) {
        if (updatedAnswers[i] === QUESTIONS[i].answer) correct++;
      }
      const computedScore = Math.round((correct / totalQ) * 100);
      saveFinalExamScore(computedScore);
      setScore(correct);
      setFinished(true);
    }
  }

  function handleRetry() {
    setCurrentQ(0);
    setSelected(null);
    setShowExplanation(false);
    setScore(0);
    setFinished(false);
    setAnswers(Array(QUESTIONS.length).fill(null));
  }

  if (finished) {
    const finalPercent = Math.round((score / totalQ) * 100);
    const passed = finalPercent >= 80;

    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-extrabold text-white mb-8">
          最終試験 - 結果
        </h1>

        <div className="p-8 rounded-2xl bg-gray-900 border border-gray-800 text-center">
          <div
            className={`text-6xl font-extrabold mb-4 ${
              passed ? "text-green-400" : "text-red-400"
            }`}
          >
            {finalPercent}点
          </div>
          <p className="text-xl text-gray-300 mb-2">
            {score}/{totalQ} 問正解
          </p>
          <div
            className={`inline-block px-4 py-2 rounded-full text-lg font-bold mb-6 ${
              passed
                ? "bg-green-500/20 text-green-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {passed ? "合格" : "不合格"}
          </div>
          <p className="text-gray-400 mb-8">
            {passed
              ? "おめでとうございます！全課程の修了証明書を取得できます。"
              : "80点以上で合格です。もう一度挑戦してみましょう！"}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={handleRetry}
              className="px-6 py-3 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-medium transition-colors"
            >
              もう一度挑戦
            </button>
            {passed && (
              <Link
                href="/certificate"
                className="px-6 py-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium transition-colors"
              >
                修了証明書を見る
              </Link>
            )}
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-medium transition-colors"
            >
              ダッシュボードに戻る
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-white mb-2">最終試験</h1>
      <p className="text-gray-400 mb-6">
        全{totalQ}問 / 80点以上で合格
      </p>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-400 mb-1">
          <span>
            第{currentQ + 1}問 / 全{totalQ}問
          </span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-gray-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 mb-6">
        <h2 className="text-lg font-bold text-white mb-6">
          Q{currentQ + 1}. {q.question}
        </h2>

        <div className="space-y-3">
          {q.options.map((opt, idx) => {
            let classes =
              "w-full text-left px-4 py-3 rounded-xl border transition-colors font-medium ";

            if (!showExplanation) {
              classes +=
                "border-gray-700 bg-gray-800 text-gray-200 hover:border-emerald-500 hover:bg-gray-750 cursor-pointer";
            } else if (idx === q.answer) {
              classes +=
                "border-green-500 bg-green-500/10 text-green-400";
            } else if (idx === selected && idx !== q.answer) {
              classes += "border-red-500 bg-red-500/10 text-red-400";
            } else {
              classes +=
                "border-gray-700 bg-gray-800 text-gray-500";
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={showExplanation}
                className={classes}
              >
                <span className="mr-2 text-gray-500">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="mt-6 p-4 rounded-xl bg-gray-800 border border-gray-700">
            <p className="text-sm font-medium text-emerald-400 mb-1">解説</p>
            <p className="text-gray-300 text-sm">{q.explanation}</p>
          </div>
        )}
      </div>

      {showExplanation && (
        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition-colors"
          >
            {currentQ < totalQ - 1 ? "次の問題へ" : "結果を見る"}
          </button>
        </div>
      )}
    </div>
  );
}
