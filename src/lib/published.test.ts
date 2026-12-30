import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { Course, Lesson } from "../types";
import { isPublishedCourse } from "./published";

const coursesDir = join(
  dirname(fileURLToPath(import.meta.url)),
  "../../public/courses",
);

function lesson(contentStatus: Lesson["contentStatus"]): Lesson {
  return {
    id: "lesson",
    title: "Lesson",
    startSeconds: 0,
    endSeconds: 1,
    chapters: [],
    summary: "",
    content: "",
    contentStatus,
    quiz: [],
    exercise: { prompt: "", hint: "" },
  };
}

function course(lessons: Lesson[]): Course {
  return {
    id: "course",
    title: "Course",
    description: "",
    level: "beginner",
    summarySource: "transcript",
    source: {
      name: "",
      channelUrl: "",
      creator: "",
      videoTitle: "",
      videoId: "",
      videoUrl: "",
      duration: "",
      durationSeconds: 0,
    },
    thumbnailUrl: "",
    modules: [{ id: "module", title: "Module", lessons }],
  };
}

describe("isPublishedCourse", () => {
  it("is true only when every lesson has contentStatus full", () => {
    expect(isPublishedCourse(course([lesson("full")]))).toBe(true);
    expect(isPublishedCourse(course([lesson("full"), lesson("full")]))).toBe(
      true,
    );
    expect(
      isPublishedCourse(
        course([lesson("full"), lesson("outline-pending-transcript")]),
      ),
    ).toBe(false);
    expect(
      isPublishedCourse(course([lesson("outline-pending-transcript")])),
    ).toBe(false);

    const index = JSON.parse(
      readFileSync(join(coursesDir, "index.json"), "utf8"),
    ) as { courses: string[] };
    const published: string[] = [];
    const hidden: string[] = [];
    for (const id of index.courses) {
      const data = JSON.parse(
        readFileSync(join(coursesDir, `${id}.json`), "utf8"),
      ) as Course;
      if (isPublishedCourse(data)) {
        published.push(id);
      } else {
        hidden.push(id);
      }
    }
    expect(published).toEqual([
      "learn-javascript-beginners",
      "system-design-concepts",
      "system-design-apis-infra",
      "system-design-senior-engineer",
      "ai-agents-openclaw",
      "mit-18-01-unit-1-differentiation",
      "mit-18-01-unit-2-applications",
      "mit-18-01-unit-3-integration",
      "mit-18-01-unit-4-techniques",
      "mit-18-01-unit-5-infinite",
      "mit-18-02-unit-1-vectors-matrices",
      "mit-18-02-unit-2-partial-derivatives",
      "mit-18-02-unit-3-double-integrals-line-integrals",
      "mit-18-02-unit-4-triple-integrals-surface-integrals",
      "mit-18-06-unit-1-ax-b-four-subspaces",
      "mit-18-06-unit-2-least-squares-determinants-eigenvalues",
      "mit-18-06-unit-3-positive-definite-matrices-and-applications",
      "data-structures-big-o",
      "mit-6-0001-intro-computer-science-python",
      "mit-18-03-unit-1-first-order-differential-equations",
      "mit-18-03-unit-2-second-order-linear-equations",
      "mit-18-03-unit-3-fourier-series-and-laplace-transform",
      "mit-18-03-unit-4-first-order-systems",
      "mit-6-042-unit-1-proofs",
      "mit-6-042-unit-2-structures",
      "mit-6-042-unit-3-counting",
      "mit-6-042-unit-4-probability",
      "mit-6-042-unit-5-logic-sets-and-recursion",
      "mit-6-041-unit-1-probability-models-and-discrete-random-variables",
      "mit-6-041-unit-2-continuous-random-variables",
      "mit-6-041-unit-3-bernoulli-poisson-and-markov-processes",
      "mit-6-041-unit-4-limit-theorems-and-inference",
      "mit-6-041-unit-5-estimation-and-supplements",
      "parallel-ai-agents-mobile-apps",
      "hands-on-cybersecurity-ethical-hacking-kali",
    ]);
    expect(hidden).toEqual([
      "become-great-engineering-manager",
    ]);
  });
});
