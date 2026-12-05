import { notFound } from "next/navigation";
import { CATEGORIES, getAllLessons } from "@/lib/lessons-data";
import { CATEGORY_CONTENTS } from "@/data/registry";
import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { RustEditor } from "@/components/rust-editor";
import { Quiz } from "@/components/quiz";

const titleColorMap: Record<string, string> = {
  orange: "text-orange-400",
  yellow: "text-yellow-400",
  green: "text-green-400",
  red: "text-red-400",
  indigo: "text-indigo-400",
  teal: "text-teal-400",
  pink: "text-pink-400",
  violet: "text-violet-400",
  purple: "text-purple-400",
  cyan: "text-cyan-400",
  blue: "text-blue-400",
};

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.id }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.id === category);
  const content = CATEGORY_CONTENTS[category];

  if (!cat || !content) {
    notFound();
  }

  const lessons = getAllLessons(cat.id);
  const titleColor = titleColorMap[cat.color] ?? "text-orange-400";

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className={`text-3xl font-extrabold ${titleColor} mb-2`}>{cat.name}</h1>
        <div className="flex items-center gap-3 mb-3">
          <DifficultyBadge difficulty={cat.difficulty} />
          <span className="text-gray-500 text-sm">{lessons.length}レッスン</span>
        </div>
        <p className="text-gray-400 leading-relaxed">{content.intro}</p>
      </div>

      <div className="mb-8">
        <ProgressBar categoryId={cat.id} totalLessons={lessons.length} color={cat.color} />
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全{lessons.length}レッスン</h2>
        <LessonList lessons={lessons} basePath={cat.path} color={cat.color} categoryId={cat.id} />
      </section>

      {content.overviewExamples.map((ex, idx) => (
        <section key={idx} className="mb-10">
          <h2 className="text-xl font-bold text-white mb-3">{ex.title}</h2>
          <p className="text-gray-400 mb-4 leading-relaxed">{ex.description}</p>
          <RustEditor
            defaultCode={ex.code}
            expectedOutput={ex.expectedOutput}
            height={ex.height ?? "300px"}
          />
        </section>
      ))}

      {content.quiz.length > 0 && <Quiz questions={content.quiz} color={cat.color} />}
    </div>
  );
}
