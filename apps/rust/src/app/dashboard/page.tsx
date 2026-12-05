"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/lessons-data";
import {
  getOverallProgress,
  getCategoryCompletionCount,
  getFinalExamResult,
  getUserName,
  setUserName,
  resetAllProgress,
} from "@/lib/progress";

const colorDotMap: Record<string, string> = {
  green: "bg-green-500",
  blue: "bg-blue-500",
  yellow: "bg-yellow-500",
  orange: "bg-orange-500",
  purple: "bg-purple-500",
  red: "bg-red-500",
  cyan: "bg-cyan-500",
  pink: "bg-pink-500",
  teal: "bg-teal-500",
  violet: "bg-violet-500",
  indigo: "bg-indigo-500",
};

const categoriesWithCounts = CATEGORIES.map((cat) => ({
  id: cat.id,
  lessonCount: cat.lessons.length,
}));

export default function DashboardPage() {
  const [userName, setUserNameState] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [progress, setProgress] = useState({
    completedLessons: 0,
    totalLessons: 0,
    completedCategories: 0,
    totalCategories: CATEGORIES.length,
    percent: 0,
  });
  const [examResult, setExamResult] = useState<{ score: number; date: string } | null>(null);
  const [categoryStats, setCategoryStats] = useState<
    Array<{ id: string; name: string; color: string; path: string; completed: number; total: number; percent: number }>
  >([]);

  const loadData = () => {
    const name = getUserName();
    setUserNameState(name);
    setNameInput(name);

    const overall = getOverallProgress(categoriesWithCounts);
    setProgress(overall);

    const exam = getFinalExamResult();
    setExamResult(exam);

    const stats = CATEGORIES.map((cat) => {
      const { completed, total, percent } = getCategoryCompletionCount(cat.id, cat.lessons.length);
      return {
        id: cat.id,
        name: cat.name,
        color: cat.color,
        path: cat.path,
        completed,
        total,
        percent,
      };
    });
    setCategoryStats(stats);
  };

  useEffect(() => {
    queueMicrotask(() => {
      loadData();
    });
    const onStorage = (e: StorageEvent) => {
      if (e.key === "rustlearn-progress") loadData();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleSaveName = () => {
    setUserName(nameInput.trim());
    setUserNameState(nameInput.trim());
    setEditingName(false);
  };

  const handleReset = () => {
    if (confirm("すべての学習進捗をリセットしますか？この操作は取り消せません。")) {
      resetAllProgress();
      loadData();
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-100">学習ダッシュボード</h1>
            <p className="text-gray-400 text-sm mt-1">
              {userName ? `${userName}さんの学習記録` : "Rust & Tauriの学習進捗を確認しよう"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {editingName ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="名前を入力"
                  className="px-3 py-1.5 bg-gray-900 border border-gray-700 rounded-lg text-sm text-gray-100 outline-none focus:border-orange-500"
                />
                <button
                  onClick={handleSaveName}
                  className="px-3 py-1.5 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-sm font-medium"
                >
                  保存
                </button>
              </div>
            ) : (
              <button
                onClick={() => setEditingName(true)}
                className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 rounded-lg text-sm"
              >
                {userName ? "名前を変更" : "名前を設定"}
              </button>
            )}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <p className="text-sm text-gray-400 mb-1">全体進捗</p>
            <p className="text-3xl font-extrabold text-orange-400">{progress.percent}%</p>
            <p className="text-xs text-gray-500 mt-1">
              {progress.completedLessons} / {progress.totalLessons} レッスン完了
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <p className="text-sm text-gray-400 mb-1">修了カテゴリ</p>
            <p className="text-3xl font-extrabold text-amber-400">
              {progress.completedCategories} / {progress.totalCategories}
            </p>
            <p className="text-xs text-gray-500 mt-1">全カテゴリ制覇を目指そう</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <p className="text-sm text-gray-400 mb-1">最終試験</p>
            <p className="text-3xl font-extrabold text-yellow-400">
              {examResult ? `${examResult.score}点` : "未受験"}
            </p>
            <div className="mt-2 flex gap-2">
              <Link href="/final-exam" className="text-xs text-orange-400 hover:underline">
                試験を受ける →
              </Link>
              <Link href="/certificate" className="text-xs text-gray-400 hover:underline">
                修了証明書
              </Link>
            </div>
          </div>
        </div>

        {/* Category Progress */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-100 mb-4">カテゴリ別進捗</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {categoryStats.map((cat) => {
              const dot = colorDotMap[cat.color] ?? "bg-orange-500";
              return (
                <Link
                  key={cat.id}
                  href={cat.path}
                  className="block p-4 rounded-xl bg-gray-950/60 border border-gray-800 hover:border-gray-700 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${dot}`} />
                      <span className="text-sm font-semibold text-gray-200">{cat.name}</span>
                    </div>
                    <span className="text-xs text-gray-400">
                      {cat.completed} / {cat.total} ({cat.percent}%)
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${dot}`} style={{ width: `${cat.percent}%` }} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleReset}
            className="text-xs text-red-400 hover:text-red-300 border border-red-500/30 px-3 py-1.5 rounded-lg"
          >
            進捗をリセット
          </button>
        </div>
      </div>
    </div>
  );
}
