import { youtubeWatchUrl } from "../lib/time";
import type { Course, Lesson } from "../types";

type Props = {
  course: Course;
  startSeconds?: number;
  lesson?: Lesson;
};

function OcwCredit({ course, lesson }: { course: Course; lesson?: Lesson }) {
  const { source } = course;
  const videoId = lesson?.videoId ?? source.videoId;
  const pageUrl = lesson?.sourceUrl ?? source.courseUrl;
  const license = source.license;

  return (
    <aside className="credit">
      <p className="credit-kicker">MIT OpenCourseWare credit</p>
      <p>
        This lesson is adapted from{" "}
        <a href={source.courseUrl} target="_blank" rel="noreferrer">
          {source.videoTitle}
        </a>{" "}
        by {source.creator}, published by {source.name}.
        {lesson?.speaker ? <> This lecture was given by {lesson.speaker}.</> : null}{" "}
        {pageUrl ? (
          <>
            See the{" "}
            <a href={pageUrl} target="_blank" rel="noreferrer">
              original page on MIT OpenCourseWare
            </a>
            {" "}or{" "}
          </>
        ) : null}
        <a
          href={youtubeWatchUrl(videoId)}
          target="_blank"
          rel="noreferrer"
        >
          watch the lecture on YouTube
        </a>
        . The video is embedded from YouTube and is not re-hosted here.
      </p>
      {license ? (
        <p>
          Licensed under{" "}
          <a href={license.url} target="_blank" rel="noreferrer license">
            {license.name}
          </a>
          . Changes were made: the written text, quizzes and exercises are
          adapted from the lecture transcripts. This is an unofficial
          adaptation and is not endorsed by MIT or MIT OpenCourseWare.
        </p>
      ) : null}
    </aside>
  );
}

export default function Credit({ course, startSeconds = 0, lesson }: Props) {
  if (course.source.kind === "ocw") {
    return <OcwCredit course={course} lesson={lesson} />;
  }

  const href = youtubeWatchUrl(course.source.videoId, startSeconds);
  const context =
    startSeconds > 0
      ? "Watch this lesson on the original YouTube video"
      : "Watch the original course on YouTube";

  return (
    <aside className="credit">
      <p className="credit-kicker">freeCodeCamp credit</p>
      <p>
        This content is based on{" "}
        <a href={href} target="_blank" rel="noreferrer">
          {course.source.videoTitle}
        </a>
        , created by {course.source.creator} and published by{" "}
        <a
          href={course.source.channelUrl}
          target="_blank"
          rel="noreferrer"
        >
          {course.source.name}
        </a>
        . {context}. The video is embedded from YouTube and is not re-hosted
        here.
      </p>
    </aside>
  );
}
