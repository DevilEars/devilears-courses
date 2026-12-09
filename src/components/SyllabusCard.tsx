import { Link } from "react-router-dom";
import { STATUS_LABEL, syllabusStats } from "../lib/syllabi";
import type { Course, Syllabus } from "../types";

type Props = {
  syllabus: Syllabus;
  coursesById: Map<string, Course>;
};

export default function SyllabusCard({ syllabus, coursesById }: Props) {
  const stats = syllabusStats(syllabus, coursesById);
  const firstUnit = syllabus.courses.flatMap((c) => c.units)[0];
  const thumbnail = firstUnit ? coursesById.get(firstUnit.courseId)?.thumbnailUrl : undefined;
  const codes = syllabus.courses
    .filter((c) => c.status === "built")
    .map((c) => c.code)
    .join(" · ");
  return (
    <article className="course-card-wrap syllabus-card-wrap">
      <Link className="course-card syllabus-card" to={`/syllabus/${syllabus.id}`}>
        {thumbnail ? (
          <div className="course-card-media">
            <img src={thumbnail} alt="" width={480} height={360} />
          </div>
        ) : null}
        <div className="course-card-body">
          <p className="page-kicker">Syllabus</p>
          <h3 className="syllabus-card-title">{syllabus.title}</h3>
          <p className="card-description">{syllabus.description}</p>
          <div className="chip-row">
            <span className="chip">
              {stats.builtCourses} of {stats.totalCourses} courses built
            </span>
            <span className="chip">{stats.units} units</span>
            <span className="chip">{stats.lessons} lessons</span>
          </div>
          {codes ? <p className="progress-label">Built so far: {codes}</p> : null}
          <ol className="syllabus-mini">
            {syllabus.courses.map((c) => (
              <li key={c.code}>
                <span className="syllabus-mini-code">{c.code}</span>
                <span>{c.title}</span>
                <span className={`status-badge status-${c.status}`}>{STATUS_LABEL[c.status]}</span>
              </li>
            ))}
          </ol>
          <span className="btn btn-primary syllabus-card-cta">View the syllabus →</span>
        </div>
      </Link>
    </article>
  );
}
