import type { Syllabus } from "../types";
import { syllabusForCourse } from "./syllabi";

/** Where the header "Back" link goes from a page, or null on the landing page. */
export function backTarget(pathname: string, syllabi: Syllabus[] = []): string | null {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "courses" && parts.length >= 4) {
    return `/courses/${parts[1]}`;
  }
  if (parts[0] === "courses" && parts.length >= 2) {
    const syllabus = syllabusForCourse(syllabi, parts[1]);
    return syllabus ? `/syllabus/${syllabus.id}` : "/";
  }
  if (parts[0] === "syllabus" && parts.length >= 2) {
    return "/";
  }
  return null;
}
