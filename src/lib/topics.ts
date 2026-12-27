import type { Course, Syllabus } from "../types";
import { syllabusUnitIds } from "./syllabi";

export type Topic = {
  id: string;
  title: string;
  /** Course `category` values shown under this topic. */
  categories: string[];
};

/** Landing page topics, in display order. */
export const TOPICS: Topic[] = [
  { id: "programming", title: "Programming", categories: ["JavaScript", "Python", "Data Structures"] },
  { id: "system-design", title: "System Design", categories: ["System Design"] },
  { id: "ai", title: "AI", categories: ["AI Agents"] },
  { id: "leadership", title: "Leadership", categories: ["Leadership"] },
  { id: "security", title: "Security", categories: ["Security"] },
  { id: "mathematics", title: "Mathematics", categories: ["Mathematics"] },
];

const OTHER: Topic = { id: "more", title: "More courses", categories: [] };

export type TopicGroup = {
  topic: Topic;
  courses: Course[];
  syllabi: Syllabus[];
};

/**
 * Group published courses by topic. Unit courses that belong to a syllabus are
 * left out: the syllabus card stands in for them. Empty topics are dropped.
 */
export function groupLanding(courses: Course[], syllabi: Syllabus[]): TopicGroup[] {
  const inSyllabus = syllabusUnitIds(syllabi);
  const groups = new Map<string, TopicGroup>(
    [...TOPICS, OTHER].map((topic) => [topic.id, { topic, courses: [], syllabi: [] }]),
  );
  for (const course of courses) {
    if (inSyllabus.has(course.id)) continue;
    const topic = TOPICS.find((t) => course.category && t.categories.includes(course.category));
    groups.get(topic?.id ?? OTHER.id)?.courses.push(course);
  }
  for (const syllabus of syllabi) {
    (groups.get(syllabus.topic) ?? groups.get(OTHER.id))?.syllabi.push(syllabus);
  }
  return [...groups.values()].filter((g) => g.courses.length + g.syllabi.length > 0);
}
