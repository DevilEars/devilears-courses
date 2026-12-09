import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { loadAllSyllabiCached, loadCoursesById, STATUS_LABEL, syllabusCourseLessons, syllabusStats } from "../lib/syllabi";
import { getCourseProgress, lessonCount, useProgress } from "../lib/progress";
import type { Course, Syllabus } from "../types";

export default function SyllabusPage() {
  const { syllabusId } = useParams();
  const [syllabus, setSyllabus] = useState<Syllabus | null>(null);
  const [coursesById, setCoursesById] = useState<Map<string, Course> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { state } = useProgress();

  useEffect(() => {
    let cancelled = false;
    Promise.all([loadAllSyllabiCached(), loadCoursesById()])
      .then(([all, byId]) => {
        if (cancelled) return;
        const found = all.find((s) => s.id === syllabusId);
        if (found) {
          setSyllabus(found);
          setCoursesById(byId);
        } else {
          setError("Syllabus not found.");
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Syllabus not found.");
      });
    return () => {
      cancelled = true;
    };
  }, [syllabusId]);

  if (error) {
    return (
      <div className="error">
        <h1>Syllabus not found</h1>
        <p>{error}</p>
        <p>
          <Link to="/">Back to all courses</Link>
        </p>
      </div>
    );
  }
  if (!syllabus || !coursesById) {
    return <p className="loading">Loading syllabus…</p>;
  }

  const stats = syllabusStats(syllabus, coursesById);
  const ocwUrl = syllabus.courses
    .flatMap((c) => c.units)
    .map((u) => coursesById.get(u.courseId)?.source.courseUrl)
    .find(Boolean);

  return (
    <div>
      <header className="page-intro">
        <p className="page-kicker">MIT OpenCourseWare</p>
        <h1>{syllabus.title}</h1>
        <p className="lede">{syllabus.description}</p>
        <div className="chip-row syllabus-stats">
          <span className="chip">
            {stats.builtCourses} of {stats.totalCourses} courses built
          </span>
          <span className="chip">{stats.units} units</span>
          <span className="chip">{stats.lessons} lessons</span>
        </div>
        <div
          className="progress-track syllabus-progress"
          role="progressbar"
          aria-label="Courses built"
          aria-valuemin={0}
          aria-valuemax={stats.totalCourses}
          aria-valuenow={stats.builtCourses}
        >
          <div
            className="progress-fill"
            style={{ width: `${Math.round((stats.builtCourses / stats.totalCourses) * 100)}%` }}
          />
        </div>
      </header>

      <ol className="syllabus-list">
        {syllabus.courses.map((course, index) => {
          const lessons = syllabusCourseLessons(course, coursesById);
          const header = (
            <>
              <span className="syllabus-number" aria-hidden="true">
                {index + 1}
              </span>
              <span className="module-summary-text">
                <h2>
                  <span className="syllabus-code">{course.code}</span> {course.title}
                </h2>
                <span className="progress-label">
                  {course.instructor}
                  {course.units.length > 0
                    ? ` · ${course.units.length} units · ${lessons} lessons`
                    : ""}
                </span>
              </span>
              <span className={`status-badge status-${course.status}`}>
                {STATUS_LABEL[course.status]}
              </span>
            </>
          );
          return (
            <li key={course.code}>
              {course.units.length > 0 ? (
                <details className="module syllabus-course" open>
                  <summary>{header}</summary>
                  <ol>
                    {course.units.map((unit) => {
                      const unitCourse = coursesById.get(unit.courseId);
                      if (!unitCourse) return null;
                      const total = lessonCount(unitCourse);
                      const done = getCourseProgress(state, unit.courseId).completedLessons.length;
                      return (
                        <li key={unit.courseId}>
                          <Link
                            className={`lesson-link syllabus-unit${done === total && total > 0 ? " is-complete" : ""}`}
                            to={`/courses/${unit.courseId}`}
                          >
                            <span className="lesson-index" aria-hidden="true">
                              →
                            </span>
                            <span>
                              {unit.label}
                              <br />
                              <small>
                                {total} lessons · {done} complete
                              </small>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </details>
              ) : (
                <div className={`module syllabus-course syllabus-pending status-box-${course.status}`}>
                  <div className="syllabus-pending-row">{header}</div>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <aside className="credit syllabus-credit">
        <p className="credit-kicker">MIT OpenCourseWare credit</p>
        <p>
          These courses are adapted from{" "}
          {ocwUrl ? (
            <a href={ocwUrl} target="_blank" rel="noreferrer">
              MIT OpenCourseWare
            </a>
          ) : (
            "MIT OpenCourseWare"
          )}{" "}
          lectures. Each unit and lesson page credits its original lecture and instructor.
        </p>
        <p>
          Licensed under{" "}
          <a
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
            target="_blank"
            rel="noreferrer license"
          >
            CC BY-NC-SA 4.0
          </a>
          . Changes were made: the written text, quizzes and exercises are adapted from the
          lecture transcripts. This is an unofficial adaptation and is not endorsed by MIT or MIT
          OpenCourseWare.
        </p>
      </aside>
    </div>
  );
}
