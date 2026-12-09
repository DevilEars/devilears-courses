import { describe, expect, it } from "vitest";
import type { Syllabus } from "../types";
import { backTarget } from "./nav";

const syllabi = [
  {
    id: "mathematics",
    courses: [{ units: [{ courseId: "unit-a" }] }],
  },
] as unknown as Syllabus[];

describe("backTarget", () => {
  it("sends a unit course back to its syllabus", () => {
    expect(backTarget("/courses/unit-a", syllabi)).toBe("/syllabus/mathematics");
  });

  it("keeps other courses going back to the landing page", () => {
    expect(backTarget("/courses/other", syllabi)).toBe("/");
    expect(backTarget("/courses/unit-a")).toBe("/");
  });

  it("keeps lessons going back to their course and the syllabus to the landing page", () => {
    expect(backTarget("/courses/unit-a/lessons/l1", syllabi)).toBe("/courses/unit-a");
    expect(backTarget("/syllabus/mathematics", syllabi)).toBe("/");
    expect(backTarget("/", syllabi)).toBeNull();
  });
});
