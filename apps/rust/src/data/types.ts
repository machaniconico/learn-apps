import type { QuizQuestion } from "@/components/quiz";

export interface LessonCodeExample {
  title: string;
  description: string;
  code: string;
  expectedOutput?: string;
  height?: string;
}

export interface LessonNoteBlock {
  title: string;
  body: string;
  bullets?: string[];
  codeSnippet?: {
    label?: string;
    code: string;
  };
}

export interface LessonContent {
  id: string;
  summaryTitle: string;
  summaryBody: string;
  keyPoints: string[];
  notes?: LessonNoteBlock[];
  examples: LessonCodeExample[];
  quiz?: QuizQuestion[];
}

export interface CategoryContent {
  id: string;
  intro: string;
  overviewExamples: LessonCodeExample[];
  quiz: QuizQuestion[];
  lessons: Record<string, LessonContent>;
}
