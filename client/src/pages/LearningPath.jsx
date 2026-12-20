import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Route as RouteIcon,
  Save,
  Target,
  AlertTriangle,
  Sparkles,
  CalendarDays,
  CheckCircle2,
  Circle,
  ArrowRight,
  Clock,
  ClipboardCheck,
  BookOpen,
} from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { PageHeader, Loading, EmptyState, ProgressBar, Pill } from '../components/ui';
import { CourseIcon } from '../components/courseVisuals';

const LEVELS = [
  { value: 'beginner', label: 'Beginner', hint: 'Just starting out' },
  { value: 'intermediate', label: 'Intermediate', hint: 'Comfortable with basics' },
  { value: 'advanced', label: 'Advanced', hint: 'Ready for depth' },
];

const DURATIONS = [30, 45, 60, 90, 120];

export default function LearningPath() {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [level, setLevel] = useState('');
  const [daily, setDaily] = useState(60);
  const [subjects, setSubjects] = useState([]);
  const [saving, setSaving] = useState(false);

  function hydrate(d) {
    setData(d);
    setLevel(d.profile.level);
    setDaily(d.profile.dailyGoalMinutes);
    setSubjects(d.profile.selectedSubjects || []);
  }

  useEffect(() => {
    let alive = true;
    api('/learning-path')
      .then((d) => alive && hydrate(d))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  function toggleSubject(slug) {
    setSubjects((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]));
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api('/learning-path', { method: 'POST', body: { selectedSubjects: subjects, level, dailyGoalMinutes: daily } });
      hydrate(res);
      updateUser({ ...user, level: res.profile.level, dailyGoalMinutes: res.profile.dailyGoalMinutes, selectedSubjects: res.profile.selectedSubjects });
      showToast('Learning path updated.');
    } catch (err) {
      showToast(err.message || 'Could not save your preferences.', 'error');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loading label="Building your learning path…" />;
  if (error) return <EmptyState icon={RouteIcon} title="Could not load your learning path">{error}</EmptyState>;

  const { weakTopics, recommendedTopics, timetable, completedTopics, pendingTopics, stats } = data;
  const pending = pendingTopics.filter((t) => t.status !== 'completed');

  return (
    <div>
      <PageHeader
        title="Personalized Learning Path"
        subtitle="Choose your subjects, level and daily study time. EduSaathi recommends topics from your quiz results and builds your weekly timetable."
      />

      {/* Preferences */}
      <form onSubmit={save} className="card mb-6 p-5 sm:p-6">
        <div className="grid gap-5 lg:grid-cols-[260px_260px_1fr]">
          <div>
            <span className="label">Current learning level</span>
            <div className="space-y-2">
              {LEVELS.map((l) => (
                <label key={l.value} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition ${level === l.value ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:border-brand-300'}`}>
                  <input type="radio" name="level" value={l.value} checked={level === l.value} onChange={() => setLevel(l.value)} className="h-4 w-4 accent-brand-600" />
                  <span>
                    <span className="block font-bold text-slate-800">{l.label}</span>
                    <span className="block text-xs text-slate-500">{l.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="daily-goal" className="label">Daily study time</label>
            <select id="daily-goal" className="input" value={daily} onChange={(e) => setDaily(Number(e.target.value))}>
              {DURATIONS.map((d) => (
                <option key={d} value={d}>{d} minutes per day</option>
              ))}
            </select>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500"><Clock className="h-3.5 w-3.5" /> Your weekly timetable below uses this goal.</p>
            <div className="mt-3 rounded-xl bg-brand-50 p-3 text-xs text-brand-800">
              <strong>Weak topics detected:</strong>{' '}
              {weakTopics.length ? weakTopics.map((w) => w.topic).slice(0, 3).join(', ') : 'none yet — take a quiz to find out'}
            </div>
          </div>
          <div>
            <span className="label">Your subjects</span>
            <div className="grid gap-2 sm:grid-cols-2">
              {data.subjects.map((s) => {
                const active = subjects.includes(s.slug);
                return (
                  <button
                    type="button"
                    key={s.slug}
                    onClick={() => toggleSubject(s.slug)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition ${active ? 'border-brand-500 bg-brand-50' : 'border-slate-200 bg-white hover:border-brand-300'}`}
                    aria-pressed={active}
                  >
                    <CourseIcon icon={s.icon} color={s.color} className="h-8 w-8" />
                    <span className="flex-1 font-bold text-slate-800">{s.title}</span>
                    <span className={`grid h-5 w-5 place-items-center rounded-md border ${active ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 text-transparent'}`}>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-xs text-slate-500">{stats.completedChapters} of {stats.totalChapters} chapters completed · quiz average {stats.quizAverage !== null ? `${stats.quizAverage}%` : '—'}</p>
          <button type="submit" className="btn-primary" disabled={saving}>
            <Save className="h-[18px] w-[18px]" /> {saving ? 'Saving…' : 'Save preferences'}
          </button>
        </div>
      </form>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weak topics */}
        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-rose-100 text-rose-600"><AlertTriangle className="h-[18px] w-[18px]" /></span>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">Topics to strengthen</h2>
              <p className="text-xs text-slate-500">From topics where your quiz accuracy is below 60%</p>
            </div>
          </div>
          {weakTopics.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-3.5 text-sm text-slate-500">No weak topics right now — take a quiz and this list will show where you need extra practice.</p>
          ) : (
            <ul className="space-y-3">
              {weakTopics.map((w) => (
                <li key={`${w.courseSlug}-${w.topic}`} className="rounded-xl border border-slate-200 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-slate-800">{w.topic}</div>
                      <div className="text-xs text-slate-500">{w.courseTitle} · {w.correct}/{w.total} correct</div>
                    </div>
                    <Pill tone="rose">{w.accuracy}%</Pill>
                  </div>
                  <ProgressBar value={w.accuracy} tone="blue" className="mt-2.5" />
                  <div className="mt-2.5 flex gap-2">
                    <Link to={`/courses/${w.courseSlug}`} className="btn-outline btn-sm"><BookOpen className="h-3.5 w-3.5" /> Revise notes</Link>
                    <Link to={`/quiz?course=${w.courseSlug}&topic=${encodeURIComponent(w.topic)}`} className="btn-primary btn-sm"><ClipboardCheck className="h-3.5 w-3.5" /> Retake quiz</Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recommended topics */}
        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-brand-700"><Sparkles className="h-[18px] w-[18px]" /></span>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">Recommended learning topics</h2>
              <p className="text-xs text-slate-500">Built from your quiz performance and progress</p>
            </div>
          </div>
          {recommendedTopics.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-3.5 text-sm text-slate-500">Choose at least one subject above and save to get recommendations.</p>
          ) : (
            <ul className="space-y-3">
              {recommendedTopics.map((r) => (
                <li key={`${r.kind}-${r.courseSlug}-${r.topic}`} className="rounded-xl border border-slate-200 p-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Pill tone={r.kind === 'revise' ? 'rose' : 'brand'}>{r.kind === 'revise' ? 'Revise' : 'Learn next'}</Pill>
                    <span className="text-xs font-semibold text-slate-500">{r.courseTitle}</span>
                  </div>
                  <div className="mt-1.5 font-bold text-slate-800">{r.topic}</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{r.reason}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <Link to={`/courses/${r.courseSlug}`} className="btn-primary btn-sm"><ArrowRight className="h-3.5 w-3.5" /> Open course</Link>
                    {r.kind === 'revise' && (
                      <Link to={`/quiz?course=${r.courseSlug}&topic=${encodeURIComponent(r.topic)}`} className="btn-outline btn-sm">
                        <Target className="h-3.5 w-3.5" /> Quiz again
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Timetable */}
      <section className="card mt-6 p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-100 text-blue-600"><CalendarDays className="h-[18px] w-[18px]" /></span>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">Your weekly study timetable</h2>
              <p className="text-xs text-slate-500">{daily} minutes per day — learn a new topic, then revise a weak one</p>
            </div>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {timetable.map((day) => (
            <div key={day.day} className={`rounded-2xl border p-3.5 ${day.today ? 'border-brand-300 bg-brand-50/60' : 'border-slate-200 bg-white'}`}>
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-slate-900">{day.day}</span>
                {day.today && <span className="pill bg-brand-600 text-white">Today</span>}
              </div>
              {day.blocks.length === 0 ? (
                <p className="mt-3 text-xs text-slate-400">Free day — choose subjects to fill your plan.</p>
              ) : (
                <div className="mt-2.5 space-y-2">
                  {day.blocks.map((b, bi) => (
                    <div key={bi} className={`rounded-xl p-2.5 ${b.type === 'revise' ? 'bg-amber-50' : 'bg-white border border-slate-200'}`}>
                      <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wide">
                        <span className={b.type === 'revise' ? 'text-amber-700' : 'text-brand-600'}>{b.type === 'revise' ? 'Revise' : 'Learn'}</span>
                        <span className="text-slate-500">{b.minutes} min</span>
                      </div>
                      <div className="mt-1 text-xs font-bold leading-snug text-slate-800">{b.topic}</div>
                      <div className="text-[11px] text-slate-500">{b.subject}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Completed & pending topics */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="card p-5 sm:p-6">
          <h2 className="mb-1 flex items-center gap-2 font-display text-base font-bold text-slate-900">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" /> Completed topics ({completedTopics.length})
          </h2>
          <p className="mb-3 text-xs text-slate-500">Chapters where every lesson is marked complete</p>
          {completedTopics.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-3.5 text-sm text-slate-500">Nothing completed yet — finish the lessons of a chapter to see it here.</p>
          ) : (
            <ul className="space-y-2.5">
              {completedTopics.map((t) => (
                <li key={t.chapterId}>
                  <Link to={`/courses/${t.courseSlug}`} className="flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50/50 px-3.5 py-3 transition hover:border-emerald-300">
                    <div>
                      <div className="text-sm font-bold text-slate-800">{t.chapterTitle}</div>
                      <div className="text-xs text-slate-500">{t.courseTitle} · {t.completedLessons}/{t.totalLessons} lessons</div>
                    </div>
                    <span className="pill bg-emerald-100 text-emerald-700">100%</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="mb-1 flex items-center gap-2 font-display text-base font-bold text-slate-900">
            <Circle className="h-5 w-5 text-brand-500" /> Pending topics ({pending.length})
          </h2>
          <p className="mb-3 text-xs text-slate-500">Chapters still to finish, with your current progress</p>
          {pending.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-3.5 text-sm text-slate-500">All chapters in your selected subjects are complete. Add another subject above to keep learning.</p>
          ) : (
            <ul className="thin-scroll max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
              {pending.map((t) => (
                <li key={t.chapterId}>
                  <Link to={`/courses/${t.courseSlug}`} className="block rounded-xl border border-slate-200 px-3.5 py-3 transition hover:border-brand-300">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-slate-800">{t.chapterTitle}</div>
                        <div className="text-xs text-slate-500">{t.courseTitle} · {t.completedLessons}/{t.totalLessons} lessons</div>
                      </div>
                      <Pill tone={t.status === 'in_progress' ? 'amber' : 'slate'}>{t.status === 'in_progress' ? `${t.percent}%` : 'Not started'}</Pill>
                    </div>
                    <ProgressBar value={t.percent} className="mt-2.5" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
