// Progress tracking using localStorage

const STORAGE_KEY = "rustlearn-progress";

export interface LessonProgress {
  completedAt: string;
  quizScore?: number;
}

export interface CategoryProgress {
  lessons: Record<string, LessonProgress>;
}

export interface UserProgress {
  categories: Record<string, CategoryProgress>;
  finalExamScore?: number;
  finalExamDate?: string;
  userName?: string;
}

function getProgress(): UserProgress {
  if (typeof window === "undefined") return { categories: {} };
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        const categories =
          parsed.categories && typeof parsed.categories === "object" && !Array.isArray(parsed.categories)
            ? parsed.categories
            : {};
        return {
          categories,
          finalExamScore: typeof parsed.finalExamScore === "number" ? parsed.finalExamScore : undefined,
          finalExamDate: typeof parsed.finalExamDate === "string" ? parsed.finalExamDate : undefined,
          userName: typeof parsed.userName === "string" ? parsed.userName : undefined,
        };
      }
    }
  } catch {
    // corrupted data or storage denied
  }
  return { categories: {} };
}

function saveProgress(progress: UserProgress) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // quota exceeded or storage denied
  }
}

export function markLessonComplete(categoryId: string, lessonId: string, quizScore?: number) {
  const progress = getProgress();
  if (!progress.categories[categoryId]) {
    progress.categories[categoryId] = { lessons: {} };
  }
  progress.categories[categoryId].lessons[lessonId] = {
    completedAt: new Date().toISOString(),
    quizScore,
  };
  saveProgress(progress);
}

export function isLessonComplete(categoryId: string, lessonId: string): boolean {
  const progress = getProgress();
  return !!progress.categories[categoryId]?.lessons[lessonId];
}

export function getLessonProgress(categoryId: string, lessonId: string): LessonProgress | null {
  const progress = getProgress();
  return progress.categories[categoryId]?.lessons[lessonId] || null;
}

export function getCategoryCompletionCount(
  categoryId: string,
  totalLessons: number,
): { completed: number; total: number; percent: number } {
  const progress = getProgress();
  const completed = Object.keys(progress.categories[categoryId]?.lessons || {}).length;
  return {
    completed,
    total: totalLessons,
    percent: totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0,
  };
}

export function isCategoryComplete(categoryId: string, totalLessons: number): boolean {
  const { completed, total } = getCategoryCompletionCount(categoryId, totalLessons);
  return completed >= total && total > 0;
}

export function getOverallProgress(categoriesWithCounts: Array<{ id: string; lessonCount: number }>): {
  completedLessons: number;
  totalLessons: number;
  completedCategories: number;
  totalCategories: number;
  percent: number;
} {
  let completedLessons = 0;
  let totalLessons = 0;
  let completedCategories = 0;

  for (const cat of categoriesWithCounts) {
    const { completed, total } = getCategoryCompletionCount(cat.id, cat.lessonCount);
    completedLessons += completed;
    totalLessons += total;
    if (completed >= total && total > 0) completedCategories++;
  }

  return {
    completedLessons,
    totalLessons,
    completedCategories,
    totalCategories: categoriesWithCounts.length,
    percent: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
  };
}

export function saveFinalExamScore(score: number) {
  const progress = getProgress();
  // Preserve highest score so retrying does not revoke an earned certificate.
  if (progress.finalExamScore === undefined || score >= progress.finalExamScore) {
    progress.finalExamScore = score;
    progress.finalExamDate = new Date().toISOString();
    saveProgress(progress);
  }
}

export function getFinalExamResult(): { score: number; date: string } | null {
  const progress = getProgress();
  if (progress.finalExamScore !== undefined && progress.finalExamDate) {
    return { score: progress.finalExamScore, date: progress.finalExamDate };
  }
  return null;
}

export function setUserName(name: string) {
  const progress = getProgress();
  progress.userName = name;
  saveProgress(progress);
}

export function getUserName(): string {
  return getProgress().userName || "";
}

export function resetAllProgress() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
