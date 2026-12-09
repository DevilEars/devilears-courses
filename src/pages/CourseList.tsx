import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Credit from "../components/Credit";
import ProgressBar from "../components/ProgressBar";
import SyllabusCard from "../components/SyllabusCard";
import { loadAllCourses } from "../lib/courses";
import { loadAllSyllabiCached } from "../lib/syllabi";
import { groupLanding } from "../lib/topics";
import { formatDuration } from "../lib/time";
import {
  getCourseProgress,
  lessonCount,
  useProgress,
} from "../lib/progress";
import type { Course, Syllabus } from "../types";

function levelClass(level: string): string {
  const key = level.trim().toLowerCase();
  if (key === "beginner") return "badge-beginner";
  if (key === "intermediate") return "badge-intermediate";
  if (key === "advanced") return "badge-advanced";
  return "";
}

export default function CourseList() {
  const [courses, setCourses] = useState<Course[] | null>(null);
  const [syllabi, setSyllabi] = useState<Syllabus[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { state } = useProgress();

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      loadAllCourses(),
      // The topic list still works if the syllabus files cannot be loaded.
      loadAllSyllabiCached().catch(() => [] as Syllabus[]),
    ])
      .then(([data, syllabusData]) => {
        if (!cancelled) {
          setCourses(data);
          setSyllabi(syllabusData);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load courses.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="error">
        <h1>Could not load courses</h1>
        <p>{error}</p>
      </div>
    );
  }

  if (!courses) {
    return <p className="loading">Loading courses…</p>;
  }

  const groups = groupLanding(courses, syllabi);
  const coursesById = new Map(courses.map((c) => [c.id, c]));

  return (
    <div>
      <header className="page-intro">
        <p className="page-kicker">Course library</p>
        <h1>Read the lesson. Then practice.</h1>
        <p className="lede">
          Each course turns open YouTube videos (freeCodeCamp, MIT OpenCourseWare)
          into standalone written lessons, with quizzes and exercises. You can learn the material without
          watching the video. The original video stays on YouTube as an optional
          “Watch this part” link, and every course and lesson page credits its source.
        </p>
      </header>
      <nav className="topic-nav" aria-label="Topics">
        <ul>
          {groups.map((group) => (
            <li key={group.topic.id}>
              <a className="topic-link" href={`#topic-${group.topic.id}`}>
                {group.topic.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {groups.map((group) => (
        <section
          className="topic-section"
          key={group.topic.id}
          id={`topic-${group.topic.id}`}
          aria-labelledby={`topic-heading-${group.topic.id}`}
        >
          <h2 className="topic-heading" id={`topic-heading-${group.topic.id}`}>
            {group.topic.title}
          </h2>
          <div className="course-grid">
            {group.syllabi.map((syllabus) => (
              <SyllabusCard key={syllabus.id} syllabus={syllabus} coursesById={coursesById} />
            ))}
            {group.courses.map((course) => {
              const total = lessonCount(course);
              const complete = getCourseProgress(state, course.id).completedLessons.length;
              return (
                <article className="course-card-wrap" key={course.id}>
                  <Link className="course-card" to={`/courses/${course.id}`}>
                    <div className="course-card-media">
                      <img src={course.thumbnailUrl} alt="" width={480} height={360} />
                      <div className="course-card-badges">
                        <span className={`badge ${levelClass(course.level)}`}>{course.level}</span>
                        {course.category ? (
                          <span className="badge badge-category">{course.category}</span>
                        ) : null}
                        <span className="badge">{formatDuration(course.source.durationSeconds)}</span>
                      </div>
                    </div>
                    <div className="course-card-body">
                      <h3 className="course-card-title">{course.title}</h3>
                      <p className="card-description">{course.description}</p>
                      <div className="chip-row">
                        <span className="chip">{total} lessons</span>
                        <span className="chip">{course.modules.length} modules</span>
                      </div>
                      <ProgressBar complete={complete} total={total} />
                    </div>
                  </Link>
                  <Credit course={course} />
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
