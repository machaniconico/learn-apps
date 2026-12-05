"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/lessons-data";
import {
  getFinalExamResult,
  getUserName,
  getOverallProgress,
  isCategoryComplete,
} from "@/lib/progress";

const categoriesWithCounts = CATEGORIES.map((cat) => ({
  id: cat.id,
  lessonCount: cat.lessons.length,
}));

function formatDate(isoString: string): string {
  const d = new Date(isoString);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

export default function CertificatePage() {
  const [userName, setUserName] = useState("");
  const [examResult, setExamResult] = useState<{ score: number; date: string } | null>(null);
  const [overallProgress, setOverallProgress] = useState({
    completedLessons: 0,
    totalLessons: 0,
    completedCategories: 0,
    totalCategories: CATEGORIES.length,
    percent: 0,
  });
  const [completedCategoryNames, setCompletedCategoryNames] = useState<string[]>([]);
  const [isEligible, setIsEligible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    queueMicrotask(() => {
      const name = getUserName();
      const exam = getFinalExamResult();
      const overall = getOverallProgress(categoriesWithCounts);
      const completedNames = CATEGORIES.filter((cat) =>
        isCategoryComplete(cat.id, cat.lessons.length)
      ).map((cat) => cat.name);
      const examPassed = exam !== null && exam.score >= 80;
      const allCatsComplete =
        overall.completedCategories >= overall.totalCategories && overall.totalCategories > 0;
      setUserName(name);
      setExamResult(exam);
      setOverallProgress(overall);
      setCompletedCategoryNames(completedNames);
      setIsEligible(examPassed || allCatsComplete);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
        <p className="text-gray-400 text-sm">読み込み中...</p>
      </div>
    );
  }

  if (!isEligible) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <h1 className="text-2xl font-bold text-gray-100 mb-3">修了証明書はまだ受け取れません</h1>
            <p className="text-gray-400 text-sm mb-6">
              修了証明書を取得するには、最終試験で80点以上を獲得するか、全カテゴリを修了してください。
            </p>
            <div className="space-y-3">
              <Link
                href="/final-exam"
                className="block w-full bg-orange-500 hover:bg-orange-400 text-gray-950 font-semibold py-3 rounded-lg transition-colors"
              >
                最終試験を受ける
              </Link>
              <Link
                href="/dashboard"
                className="block w-full bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 font-semibold py-3 rounded-lg transition-colors"
              >
                ダッシュボードに戻る
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const issueDate = examResult?.date ? formatDate(examResult.date) : formatDate(new Date().toISOString());

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap gap-4 justify-end mb-6 print:hidden">
          <Link
            href="/dashboard"
            className="px-5 py-2.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 font-semibold rounded-lg text-sm"
          >
            ダッシュボードに戻る
          </Link>
          <button
            onClick={() => window.print()}
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-400 text-gray-950 font-semibold rounded-lg text-sm"
          >
            印刷 / PDF保存
          </button>
        </div>

        <div className="bg-gray-900 border-2 border-orange-500/40 rounded-3xl p-10 text-center shadow-2xl">
          <p className="text-orange-400 text-sm font-semibold tracking-widest uppercase mb-2">
            Certificate of Completion
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-100 mb-6">
            Rust &amp; Tauri 学習課程 修了証明書
          </h1>
          <p className="text-gray-400 text-sm mb-2">本証明書は以下の方が課程を修了したことを証します</p>
          <p className="text-2xl sm:text-3xl font-bold text-orange-300 mb-6">
            {userName || "Rustacean"} 殿
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-6 text-sm">
            <div className="bg-gray-950/60 border border-gray-800 rounded-xl p-3">
              <p className="text-gray-500 text-xs">完了レッスン</p>
              <p className="text-gray-100 font-bold">
                {overallProgress.completedLessons} / {overallProgress.totalLessons}
              </p>
            </div>
            <div className="bg-gray-950/60 border border-gray-800 rounded-xl p-3">
              <p className="text-gray-500 text-xs">最終試験スコア</p>
              <p className="text-gray-100 font-bold">
                {examResult ? `${examResult.score}点` : "全カテゴリ修了"}
              </p>
            </div>
          </div>
          {completedCategoryNames.length > 0 && (
            <p className="text-xs text-gray-400 mb-6">
              修了カテゴリ: {completedCategoryNames.join(" / ")}
            </p>
          )}
          <p className="text-xs text-gray-500">発行日: {issueDate} — RustLearn</p>
        </div>
      </div>
    </div>
  );
}
