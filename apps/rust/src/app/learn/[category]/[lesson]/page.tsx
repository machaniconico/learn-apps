import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, getAllLessons } from "@/lib/lessons-data";
import { CATEGORY_CONTENTS } from "@/data/registry";
import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { RustEditor } from "@/components/rust-editor";
import { Quiz } from "@/components/quiz";

const badgeColorMap: Record<string, string> = {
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
  const params: Array<{ category: string; lesson: string }> = [];
  for (const cat of CATEGORIES) {
    for (const lesson of cat.lessons) {
      params.push({ category: cat.id, lesson: lesson.id });
    }
  }
  return params;
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ category: string; lesson: string }>;
}) {
  const { category, lesson: lessonId } = await params;
  const cat = CATEGORIES.find((c) => c.id === category);
  const catContent = CATEGORY_CONTENTS[category];
  if (!cat || !catContent) notFound();

  const lessons = getAllLessons(cat.id);
  const meta = lessons.find((l) => l.id === lessonId);
  const content = catContent.lessons[lessonId];
  if (!meta || !content) notFound();

  const badgeColor = badgeColorMap[cat.color] ?? "text-orange-400";

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm mb-2">
          <Link href={cat.path} className={`${badgeColor} font-semibold hover:underline`}>
            {cat.name}
          </Link>
          <span className="text-gray-600">/</span>
          <span className="text-gray-400">レッスン {meta.order}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-2">{meta.title}</h1>
        <p className="text-gray-400">{meta.description}</p>
      </div>

      {/* Overview Box */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">{content.summaryTitle}</h2>
        <p className="text-gray-300 leading-relaxed mb-4">{content.summaryBody}</p>
        {content.keyPoints.length > 0 && (
          <ul className="list-disc list-inside text-gray-400 space-y-1.5 text-sm">
            {content.keyPoints.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        )}
      </section>

      {/* Optional Note Blocks (architecture diagrams / config snippets / etc.) */}
      {content.notes?.map((note, idx) => (
        <section key={idx} className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
          <h2 className="text-xl font-bold text-white mb-3">{note.title}</h2>
          <p className="text-gray-300 leading-relaxed mb-4">{note.body}</p>
          {note.bullets && (
            <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm mb-4">
              {note.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
          {note.codeSnippet && (
            <div>
              {note.codeSnippet.label && (
                <p className="text-gray-500 text-xs font-mono mb-2">{note.codeSnippet.label}</p>
              )}
              <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
                <code className="text-gray-300">{note.codeSnippet.code}</code>
              </pre>
            </div>
          )}
        </section>
      ))}

      {/* Executable Rust Examples */}
      {content.examples.map((ex, idx) => (
        <section key={idx} className="mb-10">
          <h2 className="text-xl font-bold text-white mb-3">{ex.title}</h2>
          <p className="text-gray-400 mb-4 leading-relaxed">{ex.description}</p>
          <RustEditor
            defaultCode={ex.code}
            expectedOutput={ex.expectedOutput}
            height={ex.height ?? "280px"}
          />
        </section>
      ))}

      {/* Optional Lesson Quiz */}
      {content.quiz && content.quiz.length > 0 && (
        <section className="mb-10">
          <Quiz questions={content.quiz} color={cat.color} />
        </section>
      )}

      <div className="mb-8">
        <LessonCompleteButton categoryId={cat.id} lessonId={meta.id} />
      </div>
      <LessonNav lessons={lessons} currentId={meta.id} basePath={cat.path} />
    </div>
  );
}
