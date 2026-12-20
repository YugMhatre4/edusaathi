import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import {
  BarChart3,
  Target,
  TrendingUp,
  TrendingDown,
  Clock,
  Trophy,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
} from 'lucide-react';
import { api, formatDate } from '../api';
import { PageHeader, StatCard, Loading, EmptyState, ProgressBar, Pill } from '../components/ui';

const BAR_COLORS = ['#7c3aed', '#3b82f6', '#8b5cf6', '#6366f1', '#0ea5e9', '#10b981'];

export default function Analytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    Promise.all([api('/quiz/report'), api('/dashboard'), api('/learning-path')])
      .then(([report, dashboard, path]) => {
        if (alive) setData({ report, dashboard, path });
      })
      .catch((e) => alive && setError(e.message));
    return () => {
      alive = false;
    };
  }, []);

  if (error) return <EmptyState icon={BarChart3} title="Could not load your analytics">{error}</EmptyState>;
  if (!data) return <Loading label="Calculating your analytics…" />;

  const { report, dashboard, path } = data;
  const { stats, weekly } = dashboard;
  const trend = report.trend.map((t, i) => ({ ...t, name: `Quiz ${i + 1}`, label: formatDate(t.date) }));
  const weeklyData = weekly.map((w) => ({ ...w, date: undefined }));
  const improvement = report.improvement;
  const completedCourses = dashboard.continueLearning.filter((c) => c.percent >= 100).length;

  return (
    <div>
      <PageHeader
        title="Student Progress Analytics"
        subtitle="Your learning progress, subject-wise performance, quiz scores, weekly study time, strengths and weaknesses — all from your own activity."
        actions={<Link to="/quiz" className="btn-primary"><ClipboardCheck className="h-[18px] w-[18px]" /> Take a quiz</Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard icon={TrendingUp} label="Learning progress" value={`${stats.overallProgress}%`} note="of enrolled courses" tone="brand" />
        <StatCard icon={Target} label="Quiz average" value={report.average !== null ? `${report.average}%` : '—'} note={`${report.attempts} attempts · best ${report.best !== null ? `${report.best}%` : '—'}`} tone="amber" />
        <StatCard icon={Clock} label="Learning hours" value={`${stats.learningHours}h`} note="lessons + quizzes" tone="blue" />
        <StatCard icon={CheckCircle2} label="Completed chapters" value={`${path.stats.completedChapters}/${path.stats.totalChapters}`} note="in your subjects" tone="emerald" />
        <StatCard icon={Trophy} label="Completed courses" value={`${completedCourses}`} note={`of ${stats.coursesEnrolled} enrolled`} tone="rose" />
      </div>

      {report.attempts === 0 && (
        <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-sm text-brand-800">
          <strong>No quiz attempts yet.</strong> Take your first quiz to unlock quiz scores, strengths and weaknesses — your course progress charts below already work from your lessons.{' '}
          <Link to="/quiz" className="link">Start a quiz →</Link>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Quiz improvement over time */}
        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Learning improvement over time</h2>
              <p className="text-sm text-slate-500">Quiz score percentage for each attempt, oldest to newest</p>
            </div>
            {improvement && (
              <Pill tone={improvement.delta >= 0 ? 'emerald' : 'rose'}>
                {improvement.delta >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                {improvement.delta >= 0 ? '+' : ''}{improvement.delta}% vs earlier attempts
              </Pill>
            )}
          </div>
          {trend.length === 0 ? (
            <div className="grid h-[220px] place-items-center rounded-xl bg-slate-50 text-sm text-slate-500">No quiz attempts yet.</div>
          ) : (
            <>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trend} margin={{ top: 6, right: 10, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9e6f8" />
                    <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }} />
                    <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} formatter={(v) => [`${v}%`, 'Score']} labelFormatter={(l, p) => `${l} · ${p?.[0]?.payload?.topic || ''}`} />
                    <Area type="monotone" dataKey="percent" stroke="#7c3aed" strokeWidth={2.5} fill="url(#trendFill)" dot={{ r: 4, fill: '#7c3aed' }} activeDot={{ r: 6 }} isAnimationActive={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              {improvement && (
                <p className="mt-3 rounded-xl bg-brand-50 px-3.5 py-2.5 text-sm text-brand-800">
                  {improvement.delta >= 0
                    ? `Your quiz average moved from ${improvement.firstAvg}% in earlier attempts to ${improvement.recentAvg}% recently — a ${improvement.delta}% improvement.`
                    : `Your recent quiz average is ${improvement.recentAvg}% compared to ${improvement.firstAvg}% earlier. Revisit your weak topics on the Learning Path.`}
                </p>
              )}
            </>
          )}
        </section>

        {/* Subject-wise performance */}
        <section className="card p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">Subject-wise performance</h2>
          <p className="mb-4 text-sm text-slate-500">Average quiz score per subject</p>
          {report.bySubject.length === 0 ? (
            <div className="grid h-[220px] place-items-center rounded-xl bg-slate-50 text-sm text-slate-500">Take a quiz in any subject to see this chart.</div>
          ) : (
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={report.bySubject} margin={{ top: 6, right: 10, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9e6f8" />
                  <XAxis dataKey="courseTitle" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }} interval={0} />
                  <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} formatter={(v) => [`${v}%`, 'Average']} />
                  <Bar dataKey="average" radius={[8, 8, 0, 0]} maxBarSize={46} isAnimationActive={false}>
                    {report.bySubject.map((s, i) => (
                      <Cell key={s.courseSlug} fill={BAR_COLORS[i % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
          {report.bySubject.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {report.bySubject.map((s) => (
                <span key={s.courseSlug} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                  {s.courseTitle}: {s.average}% · {s.attempts} attempt{s.attempts > 1 ? 's' : ''}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Weekly study time */}
        <section className="card p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">Weekly study time</h2>
          <p className="mb-4 text-sm text-slate-500">Minutes studied over the last 7 days</p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 6, right: 10, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9e6f8" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} formatter={(v) => [`${v} min`, 'Studied']} />
                <Bar dataKey="minutes" radius={[8, 8, 0, 0]} fill="#3b82f6" maxBarSize={42} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs text-slate-500">Total this week: {dashboard.weeklyTotalMinutes} min · weekly goal {dashboard.weeklyGoalMinutes} min</p>
        </section>

        {/* Course completion */}
        <section className="card p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">Course completion</h2>
          <p className="mb-4 text-sm text-slate-500">Learning progress of each enrolled course</p>
          {dashboard.continueLearning.length === 0 ? (
            <div className="grid h-[220px] place-items-center rounded-xl bg-slate-50 text-sm text-slate-500">
              No enrolled courses yet. <Link to="/courses" className="link ml-1">Browse courses</Link>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {dashboard.continueLearning.map((c) => (
                <li key={c.slug}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                    <Link to={`/courses/${c.slug}`} className="font-bold text-slate-800 hover:text-brand-700">{c.title}</Link>
                    <span className="text-xs font-bold text-slate-500">{c.completed}/{c.total} lessons · {c.percent}%</span>
                  </div>
                  <ProgressBar value={c.percent} tone={c.percent >= 100 ? 'emerald' : 'brand'} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Strengths & weaknesses */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-100 text-emerald-600"><Trophy className="h-[18px] w-[18px]" /></span>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">Your strengths</h2>
              <p className="text-xs text-slate-500">Topics where your quiz accuracy is 80% or higher</p>
            </div>
          </div>
          {report.strengths.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-3.5 text-sm text-slate-500">No strengths detected yet — score 80% or more on a topic quiz to see it here.</p>
          ) : (
            <ul className="space-y-2.5">
              {report.strengths.map((t) => (
                <li key={`${t.courseSlug}-${t.topic}`} className="flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50/50 px-3.5 py-2.5">
                  <div>
                    <div className="text-sm font-bold text-slate-800">{t.topic}</div>
                    <div className="text-xs text-slate-500">{t.courseTitle} · {t.correct}/{t.total} correct</div>
                  </div>
                  <Pill tone="emerald">{t.accuracy}%</Pill>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-100 text-amber-600"><AlertTriangle className="h-[18px] w-[18px]" /></span>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">Your weaknesses</h2>
              <p className="text-xs text-slate-500">Topics where your quiz accuracy is below 60%</p>
            </div>
          </div>
          {report.weaknesses.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-3.5 text-sm text-slate-500">No weak topics right now — well done! Keep taking quizzes to keep this up to date.</p>
          ) : (
            <ul className="space-y-2.5">
              {report.weaknesses.map((t) => (
                <li key={`${t.courseSlug}-${t.topic}`} className="rounded-xl border border-amber-100 bg-amber-50/50 px-3.5 py-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-slate-800">{t.topic}</div>
                      <div className="text-xs text-slate-500">{t.courseTitle} · {t.correct}/{t.total} correct</div>
                    </div>
                    <Pill tone="amber">{t.accuracy}%</Pill>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Link to={`/courses/${t.courseSlug}`} className="btn-outline btn-sm"><BookOpen className="h-3.5 w-3.5" /> Revise notes</Link>
                    <Link to={`/quiz?course=${t.courseSlug}&topic=${encodeURIComponent(t.topic)}`} className="btn-primary btn-sm">Retry quiz</Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Topic accuracy table */}
      {report.topicAccuracy.length > 0 && (
        <section className="card mt-6 p-5 sm:p-6">
          <h2 className="mb-1 font-display text-lg font-bold text-slate-900">Topic-wise accuracy</h2>
          <p className="mb-4 text-sm text-slate-500">Every topic you have answered quiz questions on, weakest first</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs font-extrabold uppercase tracking-wide text-slate-500">
                  <th className="py-2 pr-3">Topic</th>
                  <th className="py-2 pr-3">Subject</th>
                  <th className="py-2 pr-3 text-right">Correct</th>
                  <th className="py-2 text-right">Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {report.topicAccuracy.map((t) => (
                  <tr key={`${t.courseSlug}-${t.topic}`} className="border-b border-slate-100 last:border-0">
                    <td className="py-2.5 pr-3 font-semibold text-slate-800">{t.topic}</td>
                    <td className="py-2.5 pr-3 text-slate-500">{t.courseTitle}</td>
                    <td className="py-2.5 pr-3 text-right text-slate-600">{t.correct}/{t.total}</td>
                    <td className="py-2.5 text-right">
                      <Pill tone={t.accuracy >= 80 ? 'emerald' : t.accuracy >= 60 ? 'amber' : 'rose'}>{t.accuracy}%</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
