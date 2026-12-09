import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { pageHtml, pageOutputs, shorten, syllabusOutputs } from "../../scripts/course-pages.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const indexHtml = readFileSync(join(root, "index.html"), "utf8");

describe("pageHtml", () => {
  it("sets the title and keeps the rest of the page", () => {
    const html = pageHtml(indexHtml, "Lecture 9 · Unit 2");
    expect(html).toContain("<title>Lecture 9 · Unit 2</title>");
    expect(html).toContain('id="root"');
  });

  it("replaces the multi-line meta description when one is given", () => {
    const html = pageHtml(indexHtml, "T", 'Near x₀, f(x) ≈ f(x₀) & more "quotes"');
    expect(html).toMatch(
      /name="description"\s+content="Near x₀, f\(x\) ≈ f\(x₀\) &amp; more &quot;quotes&quot;"/,
    );
    expect(html).not.toContain("Structured courses from freeCodeCamp and MIT");
  });

  it("leaves the default description when none is given", () => {
    expect(pageHtml(indexHtml, "Course")).toContain(
      "Structured courses from freeCodeCamp and MIT",
    );
  });
});

describe("shorten", () => {
  it("keeps short text and cuts long text at a word boundary", () => {
    expect(shorten("Short summary.")).toBe("Short summary.");
    const long = "word ".repeat(60);
    const out = shorten(long);
    expect(out.length).toBeLessThanOrEqual(160);
    expect(out.endsWith("word…")).toBe(true);
  });
});

describe("pageOutputs", () => {
  it("emits a .html file and a folder index.html with the same content", () => {
    const outs = pageOutputs(join("courses", "c1", "lessons", "l1"), "<html>x</html>");
    expect(outs.map((o) => o.file)).toEqual([
      join("courses", "c1", "lessons", "l1.html"),
      join("courses", "c1", "lessons", "l1", "index.html"),
    ]);
    expect(outs[0].html).toBe(outs[1].html);
  });
});

describe("syllabusOutputs", () => {
  it("emits the slashless and trailing-slash syllabus pages with the syllabus title", () => {
    const outs = syllabusOutputs(indexHtml, {
      id: "mathematics",
      title: "MIT Mathematics syllabus",
      description: "Six courses.",
    });
    expect(outs.map((o) => o.file)).toEqual([
      join("syllabus", "mathematics.html"),
      join("syllabus", "mathematics", "index.html"),
    ]);
    expect(outs[0].html).toContain("<title>MIT Mathematics syllabus</title>");
    expect(outs[0].html).toContain('id="root"');
  });
});
