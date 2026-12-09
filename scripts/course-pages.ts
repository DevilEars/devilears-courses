import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { isPublishedCourse } from "../src/lib/published.ts";
import type { Course, Syllabus } from "../src/types.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const coursesDir = join(root, "public/courses");
const indexPath = join(distDir, "index.html");

/** Shorten text for a meta description, cutting at a word boundary. */
export function shorten(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.]+$/, "")}…`;
}

export function pageHtml(
  indexHtml: string,
  title: string,
  description?: string,
): string {
  let html = indexHtml.replace(
    /<title>[^<]*<\/title>/,
    () => `<title>${escapeHtml(title)}</title>`,
  );
  if (description) {
    html = html.replace(
      /(<meta\s+name="description"\s+content=")[^"]*(")/,
      (_m, open: string, close: string) =>
        `${open}${escapeHtml(shorten(description))}${close}`,
    );
  }
  return html;
}

/**
 * Static files to emit for one page so GitHub Pages answers both the
 * slashless URL and the trailing-slash URL with 200:
 * - `<path>.html` serves `/<path>`
 * - `<path>/index.html` serves `/<path>/`
 */
export function pageOutputs(path: string, html: string): { file: string; html: string }[] {
  return [
    { file: `${path}.html`, html },
    { file: join(path, "index.html"), html },
  ];
}

/** Static pages for one syllabus: `/syllabus/<id>` and `/syllabus/<id>/`. */
export function syllabusOutputs(
  indexHtml: string,
  syllabus: Pick<Syllabus, "id" | "title" | "description">,
): { file: string; html: string }[] {
  return pageOutputs(
    join("syllabus", syllabus.id),
    pageHtml(indexHtml, syllabus.title, syllabus.description),
  );
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const isMain =
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === process.argv[1];

const indexHtml = isMain ? readFileSync(indexPath, "utf8") : "";
if (isMain) main();

function main() {
cpSync(indexPath, join(distDir, "404.html"));

const index = JSON.parse(
  readFileSync(join(coursesDir, "index.json"), "utf8"),
) as { courses: string[] };

mkdirSync(join(distDir, "courses"), { recursive: true });

for (const id of index.courses) {
  const course = JSON.parse(
    readFileSync(join(coursesDir, `${id}.json`), "utf8"),
  ) as Course;
  if (!isPublishedCourse(course)) {
    continue;
  }
  for (const out of pageOutputs(
    join("courses", id),
    pageHtml(indexHtml, course.title),
  )) {
    const target = join(distDir, out.file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, out.html);
  }

  // GitHub Pages serves courses/<id>/lessons/<lesson>.html at the
  // extensionless lesson URL /courses/<id>/lessons/<lesson>.
  for (const module of course.modules) {
    for (const lesson of module.lessons) {
      for (const out of pageOutputs(
        join("courses", id, "lessons", lesson.id),
        pageHtml(
          indexHtml,
          `${lesson.title} · ${course.title}`,
          lesson.summary || course.description,
        ),
      )) {
        const target = join(distDir, out.file);
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, out.html);
      }
    }
  }
}

const syllabusIndex = JSON.parse(
  readFileSync(join(root, "public/syllabi/index.json"), "utf8"),
) as { syllabi: string[] };

for (const id of syllabusIndex.syllabi) {
  const syllabus = JSON.parse(
    readFileSync(join(root, "public/syllabi", `${id}.json`), "utf8"),
  ) as Syllabus;
  for (const out of syllabusOutputs(indexHtml, syllabus)) {
    const target = join(distDir, out.file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, out.html);
  }
}
}
