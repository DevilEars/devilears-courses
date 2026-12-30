# DevilEars Courses

A mobile-first web app that turns open YouTube videos (freeCodeCamp, and MIT OpenCourseWare for the MIT course) into structured courses: modules, standalone written lessons, timestamps, quizzes, and exercises.

You can learn each lesson from the written notes without watching the video. The original videos are an optional **Watch this part** embed or link on YouTube. This project does not re-host or download video files. Every course and lesson page credits its source (freeCodeCamp, or MIT OpenCourseWare with its CC BY-NC-SA 4.0 licence) and links back to the original video.

## How to run

You need Node.js 24 or newer.

```bash
cd devilears-courses
npm install
npm run dev
```

Then open the URL Vite prints (usually http://127.0.0.1:5173).

To check a production build:

```bash
npm run build
npm run preview
```

Progress (completed lessons and quiz scores) is stored in your browser’s `localStorage` under the key `devilears-courses-progress`. Clearing site data will reset it.

## Sample courses

Apart from the MIT course below, these courses are based on freeCodeCamp.org YouTube videos. Lessons written from an official transcript are full standalone notes. The Senior Engineer course is marked “Outline only — full notes pending transcript” until a transcript is available.

1. **Learn JavaScript - Full Course for Beginners** by Beau Carnes  
   https://www.youtube.com/watch?v=PkZNo7MFNFg  
   The 100 public chapter timestamps from the video’s course contents are grouped into modules and lessons.

2. **System Design Concepts Course and Interview Prep** by Hayk Simonyan  
   https://www.youtube.com/watch?v=F2FmTdLtb_4  
   All 11 official YouTube chapters are included as lessons, grouped into modules.

3. **System Design Course – APIs, Databases, Caching, CDNs, Load Balancing & Production Infra** by Hayk Simonyan  
   https://www.youtube.com/watch?v=C842vFY5kRo  
   All 15 public course-contents chapters are included as lessons, grouped into modules.

4. **Design Software Systems Like a Senior Engineer – Complete Course** by Hayk Simonyan  
   https://www.youtube.com/watch?v=soTfFFIQQ8U  
   All 28 public description timestamps are included as lessons, grouped into modules.

5. **Data Structures – Computer Science Course for Beginners** (`data-structures-big-o`) by Steven (NullPointer Exception), published by freeCodeCamp.org  
   https://www.youtube.com/watch?v=zg9ih6SVACc  
   Seven modules and 14 lessons built from the video's own chapter timestamps. It sits under the Programming topic on the landing page through its `Data Structures` category.

6. **Build iOS & Android Apps Using Parallel AI Agents** (`parallel-ai-agents-mobile-apps`) by Codesistency, published by freeCodeCamp.org  
   https://www.youtube.com/watch?v=DGDjlGCrHB0  
   Four modules and 8 lessons built from the video's 15 chapter timestamps. It sits under the AI topic on the landing page through its `AI Agents` category, next to AI Agents For Beginners.

The MIT course, **Single Variable Calculus, Unit 1: Differentiation** (`mit-18-01-unit-1-differentiation`), covers seven lectures from MIT OpenCourseWare 18.01 (Fall 2006). **Unit 2: Applications of Differentiation** (`mit-18-01-unit-2-applications`) covers lectures 9 to 16 and **Unit 3: Integration** (`mit-18-01-unit-3-integration`) covers lectures 18 to 25, **Unit 4: Techniques of Integration** (`mit-18-01-unit-4-techniques`) covers lectures 27 to 33, and **Unit 5: Exploring the Infinite** (`mit-18-01-unit-5-infinite`) covers lectures 35 to 39 of the same series. **Multivariable Calculus, Unit 1: Vectors and Matrices** (`mit-18-02-unit-1-vectors-matrices`) covers lectures 1 to 7 of MIT OpenCourseWare 18.02 (Fall 2007), **Unit 2: Partial Derivatives** (`mit-18-02-unit-2-partial-derivatives`) covers lectures 8 to 15, **Unit 3: Double Integrals and Line Integrals in the Plane** (`mit-18-02-unit-3-double-integrals-line-integrals`) covers lectures 16 to 24, and **Unit 4: Triple Integrals and Surface Integrals in 3-Space** (`mit-18-02-unit-4-triple-integrals-surface-integrals`) covers lectures 25 to 35. **Linear Algebra, Unit 1: Ax = b and the Four Subspaces** (`mit-18-06-unit-1-ax-b-four-subspaces`) covers lectures 1 to 13 of MIT OpenCourseWare 18.06 (Spring 2010), and **Linear Algebra, Unit 2: Least Squares, Determinants and Eigenvalues** (`mit-18-06-unit-2-least-squares-determinants-eigenvalues`) covers lectures 14 to 24 and 24b, and **Unit 3: Positive Definite Matrices and Applications** (`mit-18-06-unit-3-positive-definite-matrices-and-applications`) covers lectures 25 to 34. The thirteenth MIT course, **Introduction to Computer Science and Programming in Python** (`mit-6-0001-intro-computer-science-python`, category `Python`, shown under the Programming topic), covers all twelve lectures of MIT OpenCourseWare 6.0001 (Fall 2016) by Dr. Ana Bell, Prof. Eric Grimson and Prof. John Guttag in four modules. **Differential Equations, Unit 1: First-Order Differential Equations** (`mit-18-03-unit-1-first-order-differential-equations`) covers lectures 1 to 8 of the MIT OpenCourseWare 18.03 video lectures by Prof. Arthur Mattuck (Spring 2010 edition). **Differential Equations, Unit 2: Second-Order Constant Coefficient Linear Equations** (`mit-18-03-unit-2-second-order-linear-equations`) covers lectures 9 to 14 of the same MIT OpenCourseWare 18.03 video lectures. **Differential Equations, Unit 3: Fourier Series and Laplace Transform** (`mit-18-03-unit-3-fourier-series-and-laplace-transform`) covers lectures 15 to 17 and 19 to 23 of the same MIT OpenCourseWare 18.03 video lectures. **Differential Equations, Unit 4: First-Order Systems** (`mit-18-03-unit-4-first-order-systems`) covers lectures 24 to 33 of the same MIT OpenCourseWare 18.03 video lectures. **Mathematics for Computer Science, Unit 1: Proofs** (`mit-6-042-unit-1-proofs`) covers lectures 1 to 5 of the MIT OpenCourseWare 6.042J Mathematics for Computer Science video lectures by Prof. Tom Leighton and Dr. Marten van Dijk (Fall 2010). **Unit 2: Structures** (`mit-6-042-unit-2-structures`) covers lectures 6 to 11 of the same MIT OpenCourseWare 6.042J video lectures. **Unit 3: Counting** (`mit-6-042-unit-3-counting`) covers lectures 12 to 17 of the same MIT OpenCourseWare 6.042J video lectures. **Unit 4: Probability** (`mit-6-042-unit-4-probability`) covers lectures 18 to 25 of the same MIT OpenCourseWare 6.042J video lectures. **Probabilistic Systems Analysis and Applied Probability, Unit 1: Probability Models and Discrete Random Variables** (`mit-6-041-unit-1-probability-models-and-discrete-random-variables`) covers lectures 1 to 7 of the MIT OpenCourseWare 6.041 video lectures by Prof. John Tsitsiklis (Fall 2010). **Unit 2: Continuous Random Variables** (`mit-6-041-unit-2-continuous-random-variables`) covers lectures 8 to 12 of the same MIT OpenCourseWare 6.041 video lectures. **Unit 3: Bernoulli, Poisson and Markov Processes** (`mit-6-041-unit-3-bernoulli-poisson-and-markov-processes`) covers lectures 13 to 18 of the same MIT OpenCourseWare 6.041 video lectures. **Unit 4: Limit Theorems and Statistical Inference** (`mit-6-041-unit-4-limit-theorems-and-inference`) covers lectures 19 to 25 of the same MIT OpenCourseWare 6.041 video lectures. All twenty-five are licensed CC BY-NC-SA 4.0; see [Licence](#licence).

## How to add a course

See [BACKLOG.md](BACKLOG.md) for courses queued to be built.

Only build a course from the exact source link in its BACKLOG.md row. That link must be confirmed by De Villiers before building; a row marked `not confirmed` isn't ready. For MIT OCW, default to the newest version of the subject. Put any reasoning about the chosen version in the PR description, not in BACKLOG.md.

1. Create a new JSON file in `public/courses/`, for example `public/courses/my-course-id.json`.
2. Add the course id to `public/courses/index.json`:

   ```json
   {
     "courses": ["learn-javascript-beginners", "my-course-id"]
   }
   ```

3. Use the same shape as `learn-javascript-beginners.json`. The important fields are:

   - `id` — must match the filename (without `.json`)
   - `title`, `description`, `level`, `thumbnailUrl`
   - `category` — optional topic tag shown on the course card (for example `Leadership`, `JavaScript`, or `System Design`)
   - `summarySource` — `chapters-and-description` or `transcript`
   - `source` — credit and YouTube metadata (`name`, `channelUrl`, `creator`, `videoTitle`, `videoId`, `videoUrl`, `duration`, `durationSeconds`). For an MIT OpenCourseWare course also set `kind: "ocw"`, `courseUrl` and `license` (`name`, `url`); each lesson then sets its own `videoId` (the id OCW embeds on that lecture page) and `sourceUrl` (the OCW lecture page), and optionally `speaker`. The credit shown on the page follows `kind`
   - `modules[]` — each with `id`, `title`, and `lessons[]`
   - each lesson: `id`, `title`, `startSeconds`, `endSeconds`, `chapters`, `summary`, `content` (Markdown), `contentStatus` (`full` or `outline-pending-transcript`), `quiz`, and `exercise`

See [CONTENT_FORMAT.md](CONTENT_FORMAT.md) for how to write a lesson body. The optional “Watch this part” embed starts at `startSeconds` and stops at `endSeconds`. Link the original video with `https://www.youtube.com/watch?v=VIDEO_ID&t=SECONDSs`.

Do not download or check in video files. Only store metadata, text, and YouTube ids.

## Appearance

The interface uses a small design system (CSS variables for color, spacing, and type) and follows your system light or dark preference. A toggle in the header can pin light or dark mode; that choice is stored in `localStorage` under `devilears-courses-theme`. Motion is reduced when `prefers-reduced-motion` is set.

Course cards use the official YouTube thumbnail (the OCW course uses an image hot-linked from ocw.mit.edu) (`https://i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg`), plus level, optional category, and duration badges and a progress bar from `localStorage`.

## Security

This repository has Dependabot alerts and Dependabot security updates enabled, plus GitHub secret scanning with push protection. Weekly Dependabot version updates for npm (grouped minor and patch) and GitHub Actions are configured in `.github/dependabot.yml`.

CI runs `npm audit --audit-level=high` on the lockfile, including devDependencies, and fails the build on high or critical findings. Do not use `npm audit fix --force`. Upgrade the offending package on its own branch and review breaking changes first. Gitleaks also runs on pushes and pull requests as a secret-scanning fallback.

See [SECURITY.md](SECURITY.md) for how to report a vulnerability. Do not commit secrets, `.env` files, or private keys.

## Licence

This repository is dual-licensed:

| What | Licence | File |
|---|---|---|
| Code (everything except the files below) | MIT License, copyright De Villiers Neethling, 2026 | [LICENSE](LICENSE) |
| Lesson text adapted from MIT OpenCourseWare (`public/courses/mit-18-01-unit-1-differentiation.json`, `public/courses/mit-18-01-unit-2-applications.json`, `public/courses/mit-18-01-unit-3-integration.json`, `public/courses/mit-18-01-unit-4-techniques.json`, `public/courses/mit-18-01-unit-5-infinite.json`, `public/courses/mit-18-02-unit-1-vectors-matrices.json`, `public/courses/mit-18-02-unit-2-partial-derivatives.json`, `public/courses/mit-18-02-unit-3-double-integrals-line-integrals.json`, `public/courses/mit-18-02-unit-4-triple-integrals-surface-integrals.json`, `public/courses/mit-18-06-unit-1-ax-b-four-subspaces.json`, `public/courses/mit-18-06-unit-2-least-squares-determinants-eigenvalues.json`, `public/courses/mit-18-06-unit-3-positive-definite-matrices-and-applications.json`, `public/courses/mit-6-0001-intro-computer-science-python.json`, `public/courses/mit-18-03-unit-1-first-order-differential-equations.json`, `public/courses/mit-18-03-unit-2-second-order-linear-equations.json`, `public/courses/mit-18-03-unit-3-fourier-series-and-laplace-transform.json`, `public/courses/mit-18-03-unit-4-first-order-systems.json`, `public/courses/mit-6-042-unit-1-proofs.json`, `public/courses/mit-6-042-unit-2-structures.json`, `public/courses/mit-6-042-unit-3-counting.json`, `public/courses/mit-6-042-unit-4-probability.json`, `public/courses/mit-6-041-unit-1-probability-models-and-discrete-random-variables.json`, `public/courses/mit-6-041-unit-2-continuous-random-variables.json`, `public/courses/mit-6-041-unit-3-bernoulli-poisson-and-markov-processes.json`, `public/courses/mit-6-041-unit-4-limit-theorems-and-inference.json`) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): attribution, non-commercial, share-alike | [LICENSE-CONTENT](LICENSE-CONTENT) |

The MIT courses are adapted from [MIT OpenCourseWare 18.01 Single Variable Calculus](https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/) (Prof. David Jerison; Unit 1 lecture 4 by Prof. Haynes Miller) and [MIT OpenCourseWare 18.02 Multivariable Calculus](https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/) (Prof. Denis Auroux, Fall 2007) and [MIT OpenCourseWare 18.06 Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) (Prof. Gilbert Strang, Spring 2010) and [MIT OpenCourseWare 6.0001 Introduction to Computer Science and Programming in Python](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/) (Dr. Ana Bell, Prof. Eric Grimson and Prof. John Guttag, Fall 2016) and [MIT OpenCourseWare 18.03 Differential Equations](https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/) (Prof. Arthur Mattuck, video lectures; Spring 2010 edition) and [MIT OpenCourseWare 6.042J Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/) (Prof. Tom Leighton and Dr. Marten van Dijk, Fall 2010) and [MIT OpenCourseWare 6.041 Probabilistic Systems Analysis and Applied Probability](https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/) (Prof. John Tsitsiklis, Fall 2010). Changes were made (new written lessons, quizzes and exercises). It is not endorsed by MIT or MIT OpenCourseWare. The CC notice is scoped to the MIT-derived course file(s) only and does not change the status of the other course files. See [LICENSE-CONTENT](LICENSE-CONTENT) for the full attribution.
