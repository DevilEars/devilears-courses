import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { Course, Syllabus } from "../types";
import { isPublishedCourse } from "./published";
import { syllabusForCourse, syllabusStats, syllabusUnitIds } from "./syllabi";
import { groupLanding, TOPICS } from "./topics";

const publicDir = join(dirname(fileURLToPath(import.meta.url)), "../../public");

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(join(publicDir, path), "utf8")) as T;
}

const courseIds = readJson<{ courses: string[] }>("courses/index.json").courses;
const courses = courseIds.map((id) => readJson<Course>(`courses/${id}.json`));
const published = courses.filter(isPublishedCourse);
const syllabi = readJson<{ syllabi: string[] }>("syllabi/index.json").syllabi.map(
  (id) => readJson<Syllabus>(`syllabi/${id}.json`),
);

function fakeCourse(id: string, category?: string): Course {
  return { id, category, modules: [{ id: "m", title: "M", lessons: [] }] } as unknown as Course;
}

describe("syllabus JSON", () => {
  it("has a file whose id matches each entry in the index", () => {
    expect(syllabi.length).toBeGreaterThan(0);
    for (const s of syllabi) {
      expect(s.courses.length).toBeGreaterThan(0);
      expect(TOPICS.some((t) => t.id === s.topic), `${s.id} topic`).toBe(true);
    }
  });

  it("points every unit at a published course, once", () => {
    const seen = new Set<string>();
    for (const s of syllabi) {
      for (const c of s.courses) {
        for (const u of c.units) {
          expect(published.some((p) => p.id === u.courseId), u.courseId).toBe(true);
          expect(seen.has(u.courseId), `${u.courseId} listed twice`).toBe(false);
          seen.add(u.courseId);
        }
      }
    }
  });

  it("gives built and partly built courses units and the others none", () => {
    for (const s of syllabi) {
      for (const c of s.courses) {
        expect(["built", "in-progress", "next", "coming-later"]).toContain(c.status);
        if (c.status === "built" || c.status === "in-progress")
          expect(c.units.length, c.code).toBeGreaterThan(0);
        else expect(c.units.length, c.code).toBe(0);
      }
    }
  });

  it("keeps the maths syllabus in the planned order", () => {
    const maths = syllabi.find((s) => s.id === "mathematics");
    expect(maths?.courses.map((c) => c.code)).toEqual([
      "18.01",
      "18.02",
      "18.06",
      "18.03",
      "6.042",
      "6.041",
    ]);
  });
});

describe("groupLanding", () => {
  const groups = groupLanding(published, syllabi);

  it("shows every published course exactly once: in a topic or inside a syllabus", () => {
    const inSyllabus = syllabusUnitIds(syllabi);
    const shown = groups.flatMap((g) => g.courses.map((c) => c.id));
    expect(new Set(shown).size).toBe(shown.length);
    for (const course of published) {
      const count = shown.filter((id) => id === course.id).length;
      expect(count, course.id).toBe(inSyllabus.has(course.id) ? 0 : 1);
    }
  });

  it("puts the maths syllabus under Mathematics and not the unit courses", () => {
    const maths = groups.find((g) => g.topic.id === "mathematics");
    expect(maths?.syllabi.map((s) => s.id)).toEqual(["mathematics"]);
    expect(maths?.courses).toEqual([]);
  });

  it("hides unpublished courses and empty topics", () => {
    expect(groups.some((g) => g.topic.id === "leadership")).toBe(
      published.some((c) => c.category === "Leadership"),
    );
    expect(groups.every((g) => g.courses.length + g.syllabi.length > 0)).toBe(true);
  });

  it("puts the Data Structures category under Programming", () => {
    const out = groupLanding([fakeCourse("ds", "Data Structures")], []);
    expect(out.map((g) => g.topic.id)).toEqual(["programming"]);
  });

  it("puts the Security category under Security", () => {
    const out = groupLanding([fakeCourse("sec", "Security")], []);
    expect(out.map((g) => g.topic.id)).toEqual(["security"]);
  });

  it("places the Security topic after Leadership and before Mathematics", () => {
    const ids = TOPICS.map((t) => t.id);
    expect(ids.indexOf("security")).toBe(ids.indexOf("leadership") + 1);
    expect(ids.indexOf("mathematics")).toBe(ids.indexOf("security") + 1);
  });

  it("puts the Python category under Programming", () => {
    const out = groupLanding([fakeCourse("py", "Python")], []);
    expect(out.map((g) => g.topic.id)).toEqual(["programming"]);
  });

  it("keeps topic order and sends unknown categories to More courses", () => {
    const out = groupLanding(
      [fakeCourse("a", "Mathematics"), fakeCourse("b", "Cooking"), fakeCourse("c", "JavaScript")],
      [],
    );
    expect(out.map((g) => g.topic.id)).toEqual(["programming", "mathematics", "more"]);
  });
});

describe("syllabus helpers", () => {
  it("finds the syllabus for a unit course", () => {
    expect(syllabusForCourse(syllabi, "mit-18-01-unit-1-differentiation")?.id).toBe("mathematics");
    expect(syllabusForCourse(syllabi, "learn-javascript-beginners")).toBeNull();
  });

  it("derives counts from the course data", () => {
    const byId = new Map(published.map((c) => [c.id, c]));
    const maths = syllabi[0];
    const stats = syllabusStats(maths, byId);
    const expectedUnits = maths.courses.reduce((n, c) => n + c.units.length, 0);
    const expectedLessons = maths.courses
      .flatMap((c) => c.units)
      .reduce(
        (n, u) =>
          n + (byId.get(u.courseId)?.modules.reduce((m, mod) => m + mod.lessons.length, 0) ?? 0),
        0,
      );
    expect(stats.units).toBe(expectedUnits);
    expect(stats.lessons).toBe(expectedLessons);
    expect(stats.totalCourses).toBe(6);
  });
});
