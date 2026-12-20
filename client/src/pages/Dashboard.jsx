import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  Target,
  TrendingUp,
  Bot,
  ArrowRight,
  Flame,
  Sparkles,
  PlayCircle,
  ClipboardCheck,
  Activity,
} from 'lucide-react';
import { api, formatDate, formatDateTime } from '../api';
import { useAuth } from '../context/AuthContext';
import { PageHeader, StatCard, ProgressBar, Loading, EmptyState } from '../components/ui';
import { CourseIcon, LEVEL_TONE, levelLabel } from '../components/courseVisuals';

const ACTIVITY_ICONS = { lesson: CheckCircle2, quiz: ClipboardCheck, enroll: BookOpen, tutor: Bot, profile: Sparkles };

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function Ring({ value }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.min(100, Math.max(0, value)) / 100) * c;
  return (
    <div className="relative h-[136px] w-[136px]">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#ede9fe" strokeWidth="12" />
        <circle cx="60" cy="60" r={r} fill="none" stroke="url(#ringGrad)" strokeWidth="12" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} />
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="font-display text-3xl font-bold text-slate-900">{Math.round(value)}%</div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400">overall</div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    api('/dashboard')
      .then((d) => alive && setData(d))
      .catch((e) => alive && setError(e.message));
    return () => {
      alive = false;
    };
  }, []);

  if (error) {
    return (
      <EmptyState icon={Activity} title="Could not load your dashboard">
        {error} <button type="button" className="link ml-1" onClick={() => window.location.reload()}>Try again</button>
      </EmptyState>
    );
  }
  if (!data) return <Loading label="Loading your dashboard…" />;

  const { stats, weekly, recentActivity, recommendations, continueLearning, weeklyGoalMinutes, weeklyTotalMinutes } = data;
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const goalPct = stats.dailyGoalMinutes ? Math.min(100, Math.round((stats.todayMinutes / stats.dailyGoalMinutes) * 100)) : 0;

  return (
    <div>
      <PageHeader
        title={`${greeting()}, ${user.name.split(' ')[0]}`}
        subtitle={`${today} · You are learning as a ${levelLabel(user.level)} student. Keep going — you're making progress.`}
        actions={
          <>
            <Link to="/tutor" className="btn-primary">
              <Bot className="h-[18px] w-[18px]" /> Ask the AI tutor
            </Link>
            <Link to="/quiz" className="btn-outline">
              <ClipboardCheck className="h-[18px] w-[18px]" /> Take a quiz
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard icon={BookOpen} label="Courses enrolled" value={stats.coursesEnrolled} note="active learning tracks" tone="brand" />
        <StatCard icon={Clock} label="Learning hours" value={`${stats.learningHours}h`} note="lessons + quizzes" tone="blue" />
        <StatCard icon={CheckCircle2} label="Lessons completed" value={stats.lessonsCompleted} note="marked as done" tone="emerald" />
        <StatCard icon={Target} label="Quiz average" value={stats.quizAverage !== null ? `${stats.quizAverage}%` : '—'} note={`${stats.quizCount} quiz attempts`} tone="amber" />
        <StatCard icon={TrendingUp} label="Overall progress" value={`${stats.overallProgress}%`} note="of enrolled courses" tone="rose" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Weekly learning chart */}
          <section className="card p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">Weekly learning progress</h2>
                <p className="text-sm text-slate-500">Minutes studied over the last 7 days · {weeklyTotalMinutes} of {weeklyGoalMinutes} min weekly goal</p>
              </div>
              <span className="pill bg-brand-100 text-brand-700"><Flame className="h-3.5 w-3.5" /> {stats.streakDays} active days</span>
            </div>
            <div className="h-[230px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weekly} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9e6f8" />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 600 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <Tooltip cursor={{ fill: '#f5f3ff' }} contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} formatter={(v) => [`${v} min`, 'Studied']} />
                  <Bar dataKey="minutes" radius={[8, 8, 0, 0]} fill="#7c3aed" maxBarSize={42} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Continue learning */}
          <section className="card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">Continue learning</h2>
              <Link to="/courses" className="link inline-flex items-center gap-1 text-sm">All courses <ArrowRight className="h-4 w-4" /></Link>
            </div>
            {continueLearning.length === 0 ? (
              <EmptyState icon={BookOpen} title="You have not enrolled in a course yet" action={<Link to="/courses" className="btn-primary btn-sm">Browse courses</Link>}>
                Pick a course and start with your first lesson.
              </EmptyState>
            ) : (
              <div className="space-y-3">
                {continueLearning.map((c) => (
                  <div key={c.slug} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 p-3.5">
                    <CourseIcon icon={c.icon} color={c.color} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-slate-900">{c.title}</span>
                        <span className="pill bg-slate-100 text-slate-600">{c.completed}/{c.total} lessons</span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <ProgressBar value={c.percent} className="max-w-[260px] flex-1" />
                        <span className="text-xs font-bold text-slate-500">{c.percent}%</span>
                      </div>
                    </div>
                    <Link to={`/courses/${c.slug}`} className="btn-primary btn-sm">
                      <PlayCircle className="h-4 w-4" /> {c.percent > 0 ? 'Continue' : 'Start'}
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recommended courses */}
          <section className="card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">Recommended for you</h2>
                <p className="text-sm text-slate-500">Based on your level, selected subjects and progress</p>
              </div>
            </div>
            {recommendations.length === 0 ? (
              <p className="text-sm text-slate-500">You are enrolled in every course in the library — great job!</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-3">
                {recommendations.map((c) => (
                  <Link key={c.slug} to={`/courses/${c.slug}`} className="group rounded-2xl border border-slate-200 p-4 transition hover:border-brand-300 hover:shadow-soft">
                    <CourseIcon icon={c.icon} color={c.color} className="h-10 w-10" />
                    <h3 className="mt-3 font-display text-[15px] font-bold text-slate-900 group-hover:text-brand-700">{c.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-500">{c.description}</p>
                    <p className="mt-2 text-[11px] font-bold text-brand-600">{c.reason}</p>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <section className="card p-5 sm:p-6">
            <h2 className="mb-2 font-display text-lg font-bold text-slate-900">Overall learning progress</h2>
            <div className="flex items-center gap-5">
              <Ring value={stats.overallProgress} />
              <div className="space-y-2 text-sm">
                <div>
                  <div className="font-bold text-slate-900">{stats.lessonsCompleted} lessons done</div>
                  <div className="text-slate-500">across {stats.coursesEnrolled} enrolled courses</div>
                </div>
                <div className="text-slate-500">
                  {stats.overallProgress >= 80 ? 'Outstanding — almost finished!' : stats.overallProgress >= 40 ? 'Good pace. Keep going!' : 'Just getting started — every lesson counts.'}
                </div>
              </div>
            </div>
          </section>

          <section className="card p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">Daily learning goal</h2>
              <span className="pill bg-brand-100 text-brand-700"><Clock className="h-3.5 w-3.5" /> {stats.dailyGoalMinutes} min</span>
            </div>
            <div className="mb-1.5 flex items-end justify-between">
              <span className="font-display text-3xl font-bold text-slate-900">{stats.todayMinutes}<span className="text-base font-semibold text-slate-400"> / {stats.dailyGoalMinutes} min today</span></span>
              <span className="text-sm font-bold text-brand-600">{goalPct}%</span>
            </div>
            <ProgressBar value={goalPct} />
            <p className="mt-2 text-xs text-slate-500">
              {goalPct >= 100 ? 'Daily goal complete. Excellent work!' : goalPct > 0 ? 'Complete a lesson or a quiz to add minutes to today.' : 'No study minutes logged today yet — complete a lesson or quiz to get started.'}
            </p>
            <Link to="/learning-path" className="link mt-3 inline-flex items-center gap-1 text-sm">Open your study timetable <ArrowRight className="h-4 w-4" /></Link>
          </section>

          <section className="card p-5 sm:p-6">
            <h2 className="mb-3 font-display text-lg font-bold text-slate-900">Recent activity</h2>
            {recentActivity.length === 0 ? (
              <p className="text-sm text-slate-500">Your activity will appear here as you learn.</p>
            ) : (
              <ul className="space-y-3.5">
                {recentActivity.map((a) => {
                  const Icon = ACTIVITY_ICONS[a.type] || Activity;
                  return (
                    <li key={a.id} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold leading-snug text-slate-700">{a.text}</div>
                        <div className="text-[11px] font-semibold text-slate-400">
                          {formatDateTime(a.createdAt)}{a.minutes ? ` · +${a.minutes} min` : ''}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
