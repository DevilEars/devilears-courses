import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import ThemeToggle from "./components/ThemeToggle";
import CourseList from "./pages/CourseList";
import CourseOverview from "./pages/CourseOverview";
import LessonView from "./pages/LessonView";

function backTarget(pathname: string): string | null {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "courses" && parts.length >= 4) {
    return `/courses/${parts[1]}`;
  }
  if (parts[0] === "courses" && parts.length >= 2) {
    return "/";
  }
  return null;
}

function Header() {
  const location = useLocation();
  const backTo = backTarget(location.pathname);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        {backTo ? (
          <Link to={backTo} className="header-back">
            Back
          </Link>
        ) : null}
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg
              className="brand-mark-icon"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              focusable="false"
            >
              <title>Education</title>
              <path d="M3 9.2 12 4.6l9 4.6-9 4.6-9-4.6z" />
              <path d="M6.2 11.6v3.8c0 .7 2.4 2.2 5.8 2.2s5.8-1.5 5.8-2.2v-3.8" />
              <path d="M21 9.2V15" />
              <path d="M21 15.1c0 .6-.6 1.1-1.3 1.1" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>DevilEars Courses</strong>
            <span>Written lessons from open video courses</span>
          </span>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="site-main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<CourseList />} />
          <Route path="/courses/:courseId" element={<CourseOverview />} />
          <Route
            path="/courses/:courseId/lessons/:lessonId"
            element={<LessonView />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        Written lessons you can study without watching. Videos stay on YouTube
        as an optional reference. This app does not re-host or download
        videos. Each course credits its source: freeCodeCamp.org courses are
        created by freeCodeCamp.org and their instructors; the MIT course is
        from MIT OpenCourseWare and licensed CC BY-NC-SA 4.0 (not endorsed by
        MIT).
      </footer>
    </div>
  );
}
