import { useEffect, useState } from "react";
import type { Course, Syllabus, SyllabusCourse, SyllabusStatus } from "../types";
import { loadAllCourses } from "./courses";
import { lessonCount } from "./progress";

export const STATUS_LABEL: Record<SyllabusStatus, string> = {
  built: "Built",
  "in-progress": "Partly built",
  next: "Next",
  "coming-later": "Coming later",
};

export async function loadSyllabusIds(): Promise<string[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}syllabi/index.json`);
  if (!response.ok) {
    throw new Error("Could not load the syllabus list.");
  }
  const data = (await response.json()) as { syllabi: string[] };
  return data.syllabi;
}

export async function loadSyllabus(id: string): Promise<Syllabus> {
  const response = await fetch(`${import.meta.env.BASE_URL}syllabi/${id}.json`);
  if (!response.ok) {
    throw new Error("Syllabus not found.");
  }
  return (await response.json()) as Syllabus;
}

export async function loadAllSyllabi(): Promise<Syllabus[]> {
  const ids = await loadSyllabusIds();
  return Promise.all(ids.map((id) => loadSyllabus(id)));
}

let cache: Promise<Syllabus[]> | null = null;

/** Syllabi are small and static, so load them once per page visit. */
export function loadAllSyllabiCached(): Promise<Syllabus[]> {
  if (!cache) {
    cache = loadAllSyllabi().catch((err: unknown) => {
      cache = null;
      throw err;
    });
  }
  return cache;
}

/** `null` while loading or if the syllabi could not be loaded. */
export function useSyllabi(): Syllabus[] | null {
  const [syllabi, setSyllabi] = useState<Syllabus[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    loadAllSyllabiCached()
      .then((data) => {
        if (!cancelled) setSyllabi(data);
      })
      .catch(() => {
        if (!cancelled) setSyllabi([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return syllabi;
}

export function syllabusUnitIds(syllabi: Syllabus[]): Set<string> {
  return new Set(
    syllabi.flatMap((s) => s.courses.flatMap((c) => c.units.map((u) => u.courseId))),
  );
}

/** The syllabus that contains this unit course, if any. */
export function syllabusForCourse(
  syllabi: Syllabus[],
  courseId: string,
): Syllabus | null {
  return (
    syllabi.find((s) =>
      s.courses.some((c) => c.units.some((u) => u.courseId === courseId)),
    ) ?? null
  );
}

export type SyllabusStats = {
  totalCourses: number;
  builtCourses: number;
  units: number;
  lessons: number;
};

/** All counts come from the data: unit courses that are published and loaded. */
export function syllabusStats(
  syllabus: Syllabus,
  coursesById: Map<string, Course>,
): SyllabusStats {
  let units = 0;
  let lessons = 0;
  for (const course of syllabus.courses) {
    for (const unit of course.units) {
      const loaded = coursesById.get(unit.courseId);
      if (loaded) {
        units += 1;
        lessons += lessonCount(loaded);
      }
    }
  }
  return {
    totalCourses: syllabus.courses.length,
    builtCourses: syllabus.courses.filter((c) => c.status === "built").length,
    units,
    lessons,
  };
}

export function syllabusCourseLessons(
  course: SyllabusCourse,
  coursesById: Map<string, Course>,
): number {
  return course.units.reduce((sum, unit) => {
    const loaded = coursesById.get(unit.courseId);
    return sum + (loaded ? lessonCount(loaded) : 0);
  }, 0);
}

export async function loadCoursesById(): Promise<Map<string, Course>> {
  const courses = await loadAllCourses();
  return new Map(courses.map((c) => [c.id, c]));
}
