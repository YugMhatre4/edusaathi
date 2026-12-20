# EduSaathi — Learn Smarter, Grow Faster.

**EduSaathi** is an AI-powered personalized learning platform for students, built as a full-stack **MERN** application (MongoDB, Express.js, React.js, Node.js) aligned with **SDG 4: Quality Education**.

Students can ask academic doubts in **English, Hindi or Marathi**, follow a **personalized learning path** that adapts to their quiz results, study complete courses with notes, take **AI-based quizzes** with instant scoring and explanations, and track their progress with charts. Administrators get a dashboard to manage courses, lessons, students and the question bank.

**Author:** Yug Vinod Mhatre · Second Year · Branch: AI & DS · Smt. Indira Gandhi College of Engineering
**Project report:** [EduSaathi Project Report (10-page PDF)](report/EduSaathi%20Project%20Report.pdf)

| | |
|---|---|
| **Stack** | React 18 + Vite + Tailwind CSS + Recharts · Node.js + Express.js + MongoDB (Mongoose) |
| **AI tutor** | OpenAI-compatible API when `OPENAI_API_KEY` is set, otherwise a clearly labelled built-in **demo tutor** knowledge base |
| **Demo accounts** | Student: `demo@edusaathi.app` / `Demo@1234` · Admin: `admin@edusaathi.app` / `Admin@1234` |
| **Demo data** | 6 courses, 18 chapters, 41 lessons, 54 quiz questions, 12 curated tutor topics in 3 languages |
| **Tests** | 38 backend API tests passing · 21-page browser smoke test passing with 0 console errors |

---

## Screenshots

All screenshots in `screenshots/` were captured from the running application with a real headless Chrome walkthrough (`scripts/smoke_ui.py`).

### Landing page
![EduSaathi landing page](screenshots/01-landing.png)

### Student dashboard
![Student dashboard with weekly learning chart, daily goal, continue learning, recommendations and recent activity](screenshots/05-dashboard.png)

### AI personal tutor (English and Hindi, demo mode clearly labelled)
| English explanation | Hindi reply with Hindi follow-up chips |
|---|---|
| ![AI tutor explaining machine learning in English](screenshots/06-tutor.png) | ![AI tutor answering in Hindi](screenshots/08-tutor-hindi.png) |

### Personalized learning path and weekly timetable
![Learning path with preferences, weak topics, recommendations, weekly timetable and topic progress](screenshots/09-learning-path.png)

### Courses, lesson viewer and notes
![Courses page with six courses and per-course progress](screenshots/10-courses.png)

![Course detail page with chapters, lesson list, video placeholder, notes and completion controls](screenshots/11-course-detail.png)

### Quiz and instant results with explanations
| Quiz in progress | Result, recommendations and answer review |
|---|---|
| ![Quiz question page](screenshots/12-quiz-question.png) | ![Quiz results with score, recommendations and explanations](screenshots/13-quiz-results.png) |

### Progress analytics
![Student analytics with quiz trend, subject performance, weekly study time, strengths, weaknesses and topic accuracy](screenshots/14-analytics.png)

### Admin dashboard
| Overview | Courses & lessons |
|---|---|
| ![Admin overview](screenshots/16-admin-overview.png) | ![Admin courses and lessons](screenshots/18-admin-courses.png) |
| **Students** | **Question bank** |
| ![Admin students table](screenshots/17-admin-students.png) | ![Admin question bank management](screenshots/19-admin-questions.png) |

More screens: registration (`02-register.png`), new-user dashboard (`03-new-user-dashboard.png`), login (`04-login.png`), tutor follow-up (`07-tutor-followup.png`), forgot password (`21-forgot-password.png`), profile & settings (`15-profile.png`), mobile dashboard (`20-mobile-dashboard.png`).

---

## Features

### Authentication and profile
- Register, login (JWT), auto-login session on refresh, logout, forgot-password interface with neutral response.
- Profile and settings: name, email, profile picture URL, avatar colour, preferred tutor language (English / Hindi / Marathi), learning level, daily study goal, subjects, notification preferences.
- Passwords hashed with bcrypt; protected API routes with role-based admin access.

### Student dashboard
- Greeting, five live stats (courses enrolled, learning hours, lessons completed, quiz average, overall progress).
- Weekly learning minutes bar chart (Recharts) and overall progress ring.
- Continue-learning cards with progress bars, daily learning goal progress.
- Recommended courses based on level and selected subjects, recent activity feed.

### AI personal tutor
- Chat interface with saved history, suggested questions, follow-up suggestion chips, clear-chat.
- **Hint first**: exercises return a hint and the full solution only when the student asks for the steps.
- Intent handling: explain, hint, step-by-step solution, example, summary, practice questions, follow-ups that reuse the previous topic.
- Small linear-equation solver (e.g. `Solve 2x + 3 = 11`) with hint → steps flow.
- **Multilingual**: English, Hindi and Marathi replies, messages and suggestions.
- Every answer is labelled **Demo tutor** or **AI model**; in demo mode the interface explains that a built-in knowledge base is being used.

### Personalized learning path
- Choose level (beginner / intermediate / advanced), daily study time (30–120 minutes) and subjects.
- Weak topics from quiz accuracy, recommended topics (revise weak topics, learn next chapters).
- 7-day study timetable (learn + revise blocks), marking the real weekday as **Today**.
- Completed and pending chapters with progress.

### Courses and study materials
- Six courses with categories, levels, search and category filters.
- Course detail with chapters, lesson list, completion state, **mark complete / undo**, progress saved per student.
- Lesson viewer with summary, formatted **lesson notes**, video lesson placeholder, downloadable study notes (`.txt`).
- Unenrolled students can enroll and start learning directly from a course.

### AI-based quiz and assessment
- Choose course, topic (or mixed practice) and question count (3, 5, 8, 10).
- Question bank serves questions **without the answer key**; answers are graded on the server.
- Instant score, percentage ring, encouragement, per-question review with correct answer and explanation.
- Topic recommendations after the quiz (missed topics + weak overall accuracy), retry links, recent quiz history.

### Student progress analytics
- Stat cards: learning progress, quiz average / best, learning hours, completed chapters, completed courses.
- Charts: quiz score trend over time, subject-wise quiz performance, weekly study time, course completion bars.
- Strengths (≥ 80% accuracy), weaknesses (< 60% accuracy) with revise/retry actions, topic-wise accuracy table.

### Admin dashboard
- **Overview**: student / course / question / attempt counts, average quiz score, completion rate, course-performance chart, recent quiz attempts, per-course metrics table.
- **Students**: searchable table of every student with level, enrolments, lessons done, progress %, study time, quiz attempts and average.
- **Courses & lessons**: create a new course, edit or delete a course, add lessons to existing or new chapters.
- **Question bank**: add four-option MCQs (with correct option, difficulty and explanation), filter by course, delete questions.

### Design
- Clean purple / blue / white academic palette, Plus Jakarta Sans + Sora typography, custom Tailwind brand scale.
- Responsive: collapsible sidebar on mobile, 5-column stats on desktop, mobile dashboard verified with no horizontal overflow.
- Accessible forms and labels, keyboard-friendly chat input (Enter to send, Shift+Enter for a new line).

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router 6, Vite 5, Tailwind CSS 3, Recharts 2, lucide-react |
| Backend | Node.js 22, Express 4, Mongoose 8, jsonwebtoken, bcryptjs, dotenv, cors |
| Database | MongoDB — external via `MONGODB_URI`, or embedded `mongodb-memory-server` fallback storing data in `server/data/db` |
| AI | OpenAI-compatible `/chat/completions` API (configurable base URL and model) with automatic fallback to the demo tutor |
| Testing | Node.js built-in test runner + Supertest (38 API tests), Playwright (Python) browser smoke test |
| Tooling | ESLint-free minimal setup, dotenv, Vite production build served by Express |

---

## Architecture

```
React SPA (client/)                         Express API (server/)
┌───────────────────────────┐   /api/*     ┌─────────────────────────────────┐
│ Pages: Landing, Login,    │ ───────────▶ │ Routes: auth, profile,          │
│ Dashboard, Tutor,         │ ◀─────────── │ dashboard, courses, quiz,       │
│ LearningPath, Courses,    │  JSON + JWT  │ learningPath, tutor, admin      │
│ CourseDetail, Quiz,       │              │                                 │
│ Analytics, Profile, Admin │              │ Services: tutorService (intent  │
│ Contexts: Auth, Toast     │              │ + demo knowledge base + LLM),   │
│ Components: AppShell, UI  │              │ progressService (progress,      │
└───────────────────────────┘              │ quizzes, weekly minutes)        │
                                           │ Models: User, Course, Question, │
     Vite build → client/dist ───────────▶ │ QuizAttempt, LessonProgress,    │
     Express serves the SPA on :3000       │ Activity, ChatMessage           │
                                           └──────────────┬──────────────────┘
                                                          │ Mongoose
                                                   MongoDB (external or embedded)
```

---

## Project structure

```
edusaathi/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/         # AppShell, AuthLayout, RichText, ui, courseVisuals
│   │   ├── context/            # AuthContext, ToastContext
│   │   ├── pages/              # Landing, Login, Register, ForgotPassword, Dashboard,
│   │   │                       # Tutor, LearningPath, Courses, CourseDetail, Quiz,
│   │   │                       # Analytics, Profile, Admin, NotFound
│   │   ├── api.js              # fetch wrapper + token storage
│   │   ├── App.jsx             # routes and guards
│   │   └── index.css           # Tailwind layers and shared classes
│   ├── tailwind.config.js
│   └── vite.config.js          # /api proxy to :3000 in dev
├── server/                     # Express + Mongoose backend
│   ├── src/
│   │   ├── data/               # seedData (courses, lessons, questions), tutorKnowledge
│   │   ├── middleware/auth.js  # JWT auth + admin guard
│   │   ├── models/             # User, Course, Question, QuizAttempt, LessonProgress, Activity, ChatMessage
│   │   ├── routes/             # auth, profile, dashboard, courses, quiz, learningPath, tutor, admin
│   │   ├── services/           # llm, tutorService, progressService
│   │   ├── app.js              # Express app factory
│   │   ├── db.js               # external or embedded MongoDB connection
│   │   ├── seed.js             # idempotent seed / reset script
│   │   └── index.js            # server entry point
│   ├── tests/api.test.js       # 38 API tests
│   └── .env.example
├── scripts/smoke_ui.py         # Playwright UI walkthrough + screenshot capture
├── screenshots/                # 21 real screenshots + smoke-report.json
├── report/                     # 10-page project report: HTML source, print script, QR code, PDF
├── package.json                # root convenience scripts
└── README.md
```

---

## Getting started

### Prerequisites
- Node.js 18+ (tested on Node 22)
- npm 9+
- No MongoDB installation needed for the demo (embedded MongoDB is downloaded automatically on first start). For production, point `MONGODB_URI` at any MongoDB instance.

### Quick start

```bash
# 1. Install dependencies (server + client)
npm run setup            # equivalent to: npm run install:all && npm run build

# 2. Start the app (Express serves the API and the built React app)
npm start                # http://localhost:3000
```

On first start the server creates the embedded database in `server/data/db` and seeds the demo student, demo admin, six courses, 41 lessons and 54 quiz questions.

### Development mode (hot reload)

```bash
npm start                # terminal 1 — API server on :3000
npm run dev:client       # terminal 2 — Vite dev server on :5173 (proxies /api to :3000)
```

### Configuration

Copy `server/.env.example` to `server/.env` (all values optional):

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | Express port |
| `JWT_SECRET` | dev fallback | Secret for signing JWTs — change in deployment |
| `MONGODB_URI` | *(empty)* | External MongoDB URI; empty = embedded MongoDB in `server/data/db` |
| `OPENAI_API_KEY` | *(empty)* | Enables the live AI model; empty = demo tutor mode |
| `OPENAI_BASE_URL` | `https://api.openai.com/v1` | Any OpenAI-compatible endpoint (OpenAI, Groq, Ollama, vLLM, …) |
| `OPENAI_MODEL` | `gpt-4o-mini` | Model name sent to the API |

### Demo accounts

| Role | Email | Password |
|---|---|---|
| Student | `demo@edusaathi.app` | `Demo@1234` |
| Admin | `admin@edusaathi.app` | `Admin@1234` |

The login page also has one-click buttons to fill either demo account.

### Scripts

| Command | What it does |
|---|---|
| `npm run setup` | Install server + client dependencies and build the React app |
| `npm start` | Start the Express server (API + built frontend) on port 3000 |
| `npm run dev` | Start the API with Node watch mode |
| `npm run dev:client` | Start the Vite dev server |
| `npm run build` | Build the React app to `client/dist` |
| `npm run seed` | Reset and re-seed the database (stop the server first when using embedded MongoDB) |
| `npm test` | Run the 38 backend API tests (uses an isolated in-memory MongoDB) |
| `npm run smoke` | With the server running: Playwright walkthrough, saves screenshots + smoke-report.json |

---

## AI tutor modes

1. **Live AI model** — when `OPENAI_API_KEY` is set, the tutor sends the conversation and a system prompt (simple explanations, hint-first for exercises, one example, short summaries, student level and language) to the OpenAI-compatible API. Replies are labelled **AI model**.
2. **Demo tutor** — when no key is configured (default), answers come from a built-in knowledge base with curated explanations, hints, steps, examples, summaries and practice questions for 12 topics across all six subjects, in **English, Hindi and Marathi**. The UI states this plainly in a banner on the tutor page and on every reply (**Demo tutor**). If a live API call fails, the tutor falls back to the demo tutor and adds a short notice.

The demo tutor also handles intents (explain / hint / steps / example / summary / practice), follows up on the previous topic, and solves simple linear equations with a hint-first flow.

---

## How personalization works

- **Progress** is stored per user per lesson (`LessonProgress`) and per quiz attempt (`QuizAttempt`), with an activity log feeding “recent activity”.
- **Course progress** = completed lessons ÷ total lessons; **overall progress** aggregates enrolled courses.
- **Weak topics** = topics where quiz accuracy < 60%; **strengths** = accuracy ≥ 80%.
- **Recommendations** on the dashboard prefer courses matching the student's selected subjects and level.
- **Learning path** mixes recommendations: revise weak topics first, then the next incomplete chapters of selected subjects; the timetable assigns learn/revise blocks that add up to the daily study goal.

---

## API reference (summary)

All routes are under `/api`. Authenticated routes expect `Authorization: Bearer <token>`.

| Method & path | Description |
|---|---|
| `GET /api/health` | Service health check |
| `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` | Register, login, current user |
| `POST /api/auth/forgot-password` | Neutral forgot-password response (interface) |
| `PATCH /api/profile` | Update profile and preferences |
| `GET /api/dashboard` | Stats, weekly minutes, continue learning, recommendations, recent activity |
| `GET /api/courses`, `GET /api/courses/:slug` | Course list / detail with progress |
| `POST /api/courses/:slug/enroll` | Enroll in a course |
| `POST /api/courses/:slug/lessons/:lessonId/complete` | Mark lesson complete / undo |
| `GET /api/quiz/topics`, `GET /api/quiz/questions` | Topics and questions (answers never exposed) |
| `POST /api/quiz/submit`, `GET /api/quiz/history`, `GET /api/quiz/report` | Grade answers, history, analytics report |
| `GET/POST /api/learning-path` | Personalised path; save preferences |
| `GET /api/tutor/messages`, `POST /api/tutor/chat`, `DELETE /api/tutor/messages` | Tutor history, chat, clear chat |
| `GET /api/admin/overview`, `/students`, `/performance`, `/questions` | Admin read endpoints |
| `POST/PATCH/DELETE /api/admin/courses…`, `POST /api/admin/questions`, `DELETE /api/admin/questions/:id` | Admin CRUD |

---

## Testing

**Backend API tests — 38 passing**

```bash
cd server && npm test        # node --test tests/*.test.js
```

Covers auth and validation, profile updates, courses and lesson completion, dashboard statistics, quiz leaks/grading/recommendations/history isolation, learning path and timetable, tutor intents (hint → steps, follow-ups, examples, Hindi/Marathi, linear equations, fallback, LLM mode with mocked fetch), admin access control and CRUD, and activity logging.

**Browser smoke test — 21 pages, 0 console errors, no horizontal overflow**

```bash
# with the server running on :3000
python3 scripts/smoke_ui.py
```

Registers a new student, logs in as the demo student, exercises the tutor (English follow-up + Hindi), learning path, courses, lesson completion, quiz, analytics, profile and mobile dashboard, then logs in as the admin and opens every admin tab, saving screenshots into `screenshots/` and a summary in `screenshots/smoke-report.json`.

---

## Limitations and future scope

- The forgot-password screen is an interface only (no email delivery is configured).
- Video lessons are represented by placeholders; recorded lessons or YouTube links can be embedded in the lesson viewer.
- Demo tutor knowledge covers 12 curated topics; a live AI key is needed for arbitrary questions.
- Weekly progress reports and email notifications are stored as preferences only — no mailer is wired in this prototype.
- Natural next steps: teacher role, assignment submissions, spaced-repetition revision, offline/PWA support, and real email delivery.

---

*EduSaathi — built to support SDG 4: Quality Education through accessible, personalized, multilingual learning.*
