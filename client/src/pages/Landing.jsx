import { Link, Navigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Bot,
  Route as RouteIcon,
  ClipboardCheck,
  BarChart3,
  Languages,
  BookOpen,
  CheckCircle2,
  Code2,
  Sigma,
  Layers,
  Cpu,
  Database,
  Atom,
  PlayCircle,
} from 'lucide-react';
import { Logo } from '../components/ui';
import { useAuth } from '../context/AuthContext';

const COURSE_TEASERS = [
  { icon: Code2, title: 'Programming Fundamentals', tone: 'bg-blue-100 text-blue-600' },
  { icon: Sigma, title: 'Mathematics', tone: 'bg-violet-100 text-violet-600' },
  { icon: Layers, title: 'Data Structures', tone: 'bg-indigo-100 text-indigo-600' },
  { icon: Cpu, title: 'Artificial Intelligence', tone: 'bg-purple-100 text-purple-600' },
  { icon: Database, title: 'Database Management', tone: 'bg-sky-100 text-sky-600' },
  { icon: Atom, title: 'Science', tone: 'bg-emerald-100 text-emerald-600' },
];

const FEATURES = [
  { icon: Bot, title: 'AI Personal Tutor', text: 'Ask any academic question and get a simple explanation, step-by-step working, examples, summaries and practice questions — in English, Hindi or Marathi.' },
  { icon: RouteIcon, title: 'Personalised Learning Path', text: 'Pick your subjects, level and daily study time. EduSaathi builds a weekly timetable and recommends what to study next from your quiz results.' },
  { icon: BookOpen, title: 'Courses & Study Materials', text: 'Six courses with chapters, notes, downloadable study material and video lesson placeholders. Mark lessons complete to update your progress.' },
  { icon: ClipboardCheck, title: 'AI-Based Quizzes', text: 'Topic-wise multiple-choice tests with instant scoring, explanations for every answer, quiz history and topics to improve.' },
  { icon: BarChart3, title: 'Progress Analytics', text: 'Learning progress, subject-wise performance, quiz scores, weekly study time, strengths and weaknesses — drawn from your own activity.' },
  { icon: Languages, title: 'Three Languages', text: 'The tutor answers in English, Hindi and Marathi. Switch language any time from the tutor or your profile.' },
];

const STEPS = [
  { n: 1, title: 'Create your account', text: 'Register in seconds, or use the demo student account to explore the full app.' },
  { n: 2, title: 'Ask the AI tutor', text: 'Get hints first, then step-by-step solutions, examples and practice questions.' },
  { n: 3, title: 'Learn the courses', text: 'Work through chapters and lessons, mark them complete and download notes.' },
  { n: 4, title: 'Test & track', text: 'Take quizzes, see explanations and watch your analytics and timetable update.' },
];

export default function Landing() {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Landing navigation">
            <a href="#features" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">Features</a>
            <a href="#courses" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">Courses</a>
            <a href="#how" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">How it works</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn-ghost btn-sm">Log in</Link>
            <Link to="/register" className="btn-primary btn-sm">Get started</Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-40 -top-48 h-[560px] w-[560px] rounded-full bg-gradient-to-br from-brand-200/70 via-blue-200/50 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-64 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-blue-200/60 to-transparent blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-20">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
              <Sparkles className="h-3.5 w-3.5" /> AI-powered personalised learning · SDG 4
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl lg:text-[58px]">
              Learn Smarter,<br />
              <span className="bg-gradient-to-r from-brand-600 via-violet-500 to-blue-500 bg-clip-text text-transparent">Grow Faster.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              EduSaathi is an AI-powered personalized learning platform for students. Ask doubts in English, Hindi or Marathi,
              follow a learning path that adapts to your quizzes, and track your progress — all in one place.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary px-6 text-base h-12">
                Start learning free <ArrowRight className="h-[18px] w-[18px]" />
              </Link>
              <Link to="/login" className="btn-outline px-6 text-base h-12">
                <PlayCircle className="h-[18px] w-[18px]" /> Try the demo
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> 6 courses · 41 lessons · 54 quiz questions</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> English · हिंदी · मराठी</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Free for students</span>
            </div>
            <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
              <span className="font-bold text-slate-700">Demo student:</span>
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-brand-700">demo@edusaathi.app</code>
              <span>/</span>
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-brand-700">Demo@1234</code>
            </div>
          </div>

          {/* Product preview card */}
          <div className="relative">
            <div className="card relative overflow-hidden p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-slate-400">Dashboard preview</div>
                  <div className="font-display text-lg font-bold text-slate-900">Welcome back, Aarav</div>
                </div>
                <span className="pill bg-brand-100 text-brand-700"><Sparkles className="h-3 w-3" /> Intermediate learner</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-brand-50 p-3">
                  <div className="text-[11px] font-bold uppercase text-brand-500">Courses enrolled</div>
                  <div className="font-display text-2xl font-bold text-slate-900">3</div>
                </div>
                <div className="rounded-xl bg-blue-50 p-3">
                  <div className="text-[11px] font-bold uppercase text-blue-500">Quiz average</div>
                  <div className="font-display text-2xl font-bold text-slate-900">67%</div>
                </div>
              </div>
              <div className="mt-4 rounded-xl border border-slate-200 p-3.5">
                <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>Weekly learning (minutes)</span><span className="text-brand-600">Goal 60 / day</span>
                </div>
                <div className="flex h-20 items-end gap-2">
                  {[35, 55, 20, 70, 45, 60, 30].map((v, i) => (
                    <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-brand-500 to-blue-400" style={{ height: `${v}%` }} />
                  ))}
                </div>
                <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-slate-400">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i}>{d}</span>)}
                </div>
              </div>
              <div className="mt-4 flex gap-2.5 rounded-2xl bg-gradient-to-r from-brand-50 to-blue-50 p-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-blue-500 text-white">
                  <Bot className="h-[18px] w-[18px]" />
                </span>
                <div className="text-sm leading-snug text-slate-700">
                  <span className="font-bold text-slate-900">EduSaathi AI Tutor:</span> “Machine learning is a branch of AI where computers learn patterns from data…”<br />
                  <span className="mt-1 inline-flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-brand-700">Give an example</span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-brand-700">Show me the steps</span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-brand-700">Give me a hint</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rotate-[-3deg] items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 shadow-lift sm:flex">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-100 text-emerald-600"><CheckCircle2 className="h-4 w-4" /></span>
              Lesson completed · +25 min
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-[#f8f7ff] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="text-sm font-extrabold uppercase tracking-wide text-brand-600">Features</div>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Everything a student needs to learn a topic properly</h2>
            <p className="mt-3 text-slate-600">Every feature is connected to one student profile, so what you do in the tutor shows up in your dashboard, recommendations and analytics.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-blue-100 text-brand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <div className="text-sm font-extrabold uppercase tracking-wide text-brand-600">Course library</div>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Six courses, ready to start</h2>
            </div>
            <Link to="/register" className="link inline-flex items-center gap-1">Explore the library <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COURSE_TEASERS.map(({ icon: Icon, title, tone }) => (
              <div key={title} className="card flex items-center gap-3.5 p-4">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
                <div>
                  <div className="font-display text-[15px] font-bold text-slate-900">{title}</div>
                  <div className="text-xs font-semibold text-slate-500">Chapters · lessons · notes · quiz</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-[#f8f7ff] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <div className="text-sm font-extrabold uppercase tracking-wide text-brand-600">How it works</div>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">From question to understanding in four steps</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div key={s.n} className="card p-5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 font-display text-sm font-bold text-brand-700">{s.n}</span>
                <h3 className="mt-3 font-display text-base font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-blue-600 px-6 py-10 text-white sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Ready to learn smarter?</h2>
              <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">Create your free account in under a minute, or log in with the demo student to see everything already working.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/register" className="btn h-12 bg-white px-6 text-base text-brand-700 hover:bg-brand-50">Create your account</Link>
              <Link to="/login" className="btn h-12 border border-white/40 px-6 text-base text-white hover:bg-white/10">Log in</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:px-6">
          <span>EduSaathi — Learn Smarter, Grow Faster. An AI capstone project for SDG 4: Quality Education.</span>
          <span className="flex gap-4">
            <Link to="/login" className="hover:text-brand-600">Log in</Link>
            <Link to="/register" className="hover:text-brand-600">Register</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
