export type Chapter = {
  title: string;
  startSeconds: number;
};

export type QuizQuestion = {
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
};

export type Exercise = {
  prompt: string;
  hint: string;
};

/** Whether the written lesson is complete or only a chapter outline. */
export type LessonContentStatus = "full" | "outline-pending-transcript";

export type Lesson = {
  id: string;
  title: string;
  startSeconds: number;
  endSeconds: number;
  chapters: Chapter[];
  /** Short abstract for course cards and previews. */
  summary: string;
  /**
   * Standalone written lesson in Markdown.
   * See CONTENT_FORMAT.md for the required shape and subset.
   */
  content: string;
  contentStatus: LessonContentStatus;
  quiz: QuizQuestion[];
  exercise: Exercise;
  /**
   * Optional per-lesson video, for courses made of separate videos
   * (for example one OpenCourseWare lecture per lesson). Falls back to
   * `course.source.videoId`.
   */
  videoId?: string;
  /** Optional page for this lesson at the original publisher, e.g. an OCW lecture page. */
  sourceUrl?: string;
  /** Optional note when someone other than the course instructor teaches this lesson. */
  speaker?: string;
};

export type Module = {
  id: string;
  title: string;
  lessons: Lesson[];
};

export type CourseSource = {
  name: string;
  channelUrl: string;
  creator: string;
  videoTitle: string;
  videoId: string;
  videoUrl: string;
  duration: string;
  durationSeconds: number;
  /**
   * `youtube` (default) is a single YouTube video credited to a channel such
   * as freeCodeCamp. `ocw` is an openly licensed MIT OpenCourseWare course.
   */
  kind?: "youtube" | "ocw";
  /** Course page at the original publisher (used for `ocw` credits). */
  courseUrl?: string;
  /** Content licence shown in the credit, e.g. CC BY-NC-SA 4.0. */
  license?: { name: string; url: string };
};

export type SummarySource = "chapters-and-description" | "transcript";

export type Course = {
  id: string;
  title: string;
  description: string;
  level: string;
  /** Optional topic tag shown on course cards, e.g. "Leadership". */
  category?: string;
  summarySource: SummarySource;
  source: CourseSource;
  thumbnailUrl: string;
  modules: Module[];
};

export type LessonQuizScore = {
  correct: number;
  total: number;
};

export type CourseProgress = {
  completedLessons: string[];
  quizScores: Record<string, LessonQuizScore>;
};

export type ProgressState = Record<string, CourseProgress>;

/** Where a course in a syllabus is: `built` has all its units, `in-progress` has some units, `next` is queued, `coming-later` is planned. */
export type SyllabusStatus = "built" | "in-progress" | "next" | "coming-later";

/** One unit course (a normal course in index.json) inside a syllabus course. */
export type SyllabusUnit = {
  courseId: string;
  label: string;
};

export type SyllabusCourse = {
  /** Course number at the publisher, e.g. 18.01. */
  code: string;
  title: string;
  instructor: string;
  status: SyllabusStatus;
  units: SyllabusUnit[];
};

/** An ordered series of parent courses, grouping existing unit courses. */
export type Syllabus = {
  id: string;
  title: string;
  description: string;
  /** Landing page topic id this syllabus is shown under. */
  topic: string;
  courses: SyllabusCourse[];
};
