import { useEffect, useMemo, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import {
  BarChart3,
  Users,
  BookOpen,
  ClipboardCheck,
  Plus,
  Trash2,
  Pencil,
  X,
  Check,
  Loader2,
  Search,
  LayoutDashboard,
  Layers,
  Save,
  TrendingUp,
  GraduationCap,
} from 'lucide-react';
import { api, formatDate, formatDateTime } from '../api';
import { useToast } from '../context/ToastContext';
import { PageHeader, StatCard, Loading, EmptyState, Pill, ProgressBar } from '../components/ui';
import { CourseIcon, LEVEL_TONE, levelLabel } from '../components/courseVisuals';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'courses', label: 'Courses & Lessons', icon: BookOpen },
  { id: 'questions', label: 'Question Bank', icon: ClipboardCheck },
];
const ICON_OPTIONS = ['book', 'code', 'sigma', 'layers', 'cpu', 'database', 'atom'];
const COLOR_OPTIONS = ['violet', 'blue', 'indigo', 'purple', 'emerald', 'sky'];
const EMPTY_COURSE = { title: '', description: '', category: 'General', level: 'beginner', hours: 10, icon: 'book', color: 'violet' };
const EMPTY_QUESTION = { courseSlug: '', topic: '', question: '', options: ['', '', '', ''], answerIndex: 0, explanation: '', difficulty: 'easy' };

export default function Admin() {
  const { showToast } = useToast();
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [overview, setOverview] = useState(null);
  const [performance, setPerformance] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [studentQuery, setStudentQuery] = useState('');

  // course form state
  const [newCourse, setNewCourse] = useState(EMPTY_COURSE);
  const [creatingCourse, setCreatingCourse] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [lessonFor, setLessonFor] = useState(null);
  const [lessonForm, setLessonForm] = useState({ chapterTitle: '', title: '', minutes: 20, summary: '', notes: '' });
  const [savingLesson, setSavingLesson] = useState(false);
  const [busyId, setBusyId] = useState('');

  // question form state
  const [newQuestion, setNewQuestion] = useState(EMPTY_QUESTION);
  const [creatingQuestion, setCreatingQuestion] = useState(false);
  const [questionFilter, setQuestionFilter] = useState('');

  async function loadAll() {
    try {
      const [o, p, s, c, q] = await Promise.all([
        api('/admin/overview'),
        api('/admin/performance'),
        api('/admin/students'),
        api('/courses'),
        api('/admin/questions'),
      ]);
      setOverview(o);
      setPerformance(p.performance);
      setStudents(s.students);
      setCourses(c.courses);
      setQuestions(q.questions);
      setQuestionFilter((f) => f || (c.courses[0]?.slug || ''));
      setNewQuestion((nq) => ({ ...nq, courseSlug: nq.courseSlug || c.courses[0]?.slug || '' }));
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  const courseTitle = useMemo(() => new Map(courses.map((c) => [c.slug, c.title])), [courses]);
  const topicOptions = useMemo(
    () => Array.from(new Set(questions.filter((q) => q.courseSlug === newQuestion.courseSlug).map((q) => q.topic))),
    [questions, newQuestion.courseSlug]
  );
  const filteredQuestions = useMemo(
    () => questions.filter((q) => q.courseSlug === questionFilter && (!studentQuery || true)),
    [questions, questionFilter]
  );
  const filteredStudents = useMemo(() => {
    const q = studentQuery.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q));
  }, [students, studentQuery]);

  async function createCourse(e) {
    e.preventDefault();
    setCreatingCourse(true);
    try {
      const res = await api('/admin/courses', { method: 'POST', body: { ...newCourse, hours: Number(newCourse.hours) } });
      setNewCourse(EMPTY_COURSE);
      showToast(res.message || 'Course created.');
      await loadAll();
    } catch (err) {
      showToast(err.message || 'Could not create the course.', 'error');
    } finally {
      setCreatingCourse(false);
    }
  }

  async function saveCourse(id) {
    setBusyId(id);
    try {
      await api(`/admin/courses/${id}`, { method: 'PATCH', body: { ...editForm, hours: Number(editForm.hours) } });
      setEditingId(null);
      showToast('Course updated.');
      await loadAll();
    } catch (err) {
      showToast(err.message || 'Could not update the course.', 'error');
    } finally {
      setBusyId('');
    }
  }

  async function deleteCourse(course) {
    if (!window.confirm(`Delete “${course.title}” and all of its lessons and quiz questions? This cannot be undone.`)) return;
    setBusyId(course.id);
    try {
      const res = await api(`/admin/courses/${course.id}`, { method: 'DELETE' });
      showToast(res.message || 'Course deleted.');
      await loadAll();
    } catch (err) {
      showToast(err.message || 'Could not delete the course.', 'error');
    } finally {
      setBusyId('');
    }
  }

  async function addLesson(e) {
    e.preventDefault();
    if (!lessonFor) return;
    setSavingLesson(true);
    try {
      const res = await api(`/admin/courses/${lessonFor.id}/lessons`, { method: 'POST', body: { ...lessonForm, minutes: Number(lessonForm.minutes) } });
      showToast(res.message || 'Lesson added.');
      setLessonForm({ chapterTitle: '', title: '', minutes: 20, summary: '', notes: '' });
      setLessonFor(null);
      await loadAll();
    } catch (err) {
      showToast(err.message || 'Could not add the lesson.', 'error');
    } finally {
      setSavingLesson(false);
    }
  }

  async function createQuestion(e) {
    e.preventDefault();
    setCreatingQuestion(true);
    try {
      const res = await api('/admin/questions', { method: 'POST', body: { ...newQuestion, answerIndex: Number(newQuestion.answerIndex) } });
      showToast(res.message || 'Question added.');
      setNewQuestion((nq) => ({ ...EMPTY_QUESTION, courseSlug: nq.courseSlug, topic: nq.topic }));
      await loadAll();
    } catch (err) {
      showToast(err.message || 'Could not add the question.', 'error');
    } finally {
      setCreatingQuestion(false);
    }
  }

  async function deleteQuestion(q) {
    if (!window.confirm('Delete this question from the question bank?')) return;
    setBusyId(q._id);
    try {
      await api(`/admin/questions/${q._id}`, { method: 'DELETE' });
      showToast('Question deleted.');
      await loadAll();
    } catch (err) {
      showToast(err.message || 'Could not delete the question.', 'error');
    } finally {
      setBusyId('');
    }
  }

  if (loading) return <Loading label="Loading the admin dashboard…" />;
  if (error) return <EmptyState icon={BarChart3} title="Could not load the admin dashboard">{error}</EmptyState>;

  return (
    <div>
      <PageHeader
        title="Admin Dashboard"
        subtitle="Manage students, courses, lessons and quiz questions, and watch platform-wide performance."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-bold transition ${tab === t.id ? 'border-brand-600 bg-brand-600 text-white shadow-sm' : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300'}`}
            >
              <Icon className="h-4 w-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* ---------------- OVERVIEW ---------------- */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard icon={Users} label="Students" value={overview.stats.students} note="registered learners" tone="brand" />
            <StatCard icon={BookOpen} label="Courses" value={overview.stats.courses} note={`${overview.stats.lessons} lessons published`} tone="blue" />
            <StatCard icon={ClipboardCheck} label="Question bank" value={overview.stats.questions} note={`${overview.stats.quizAttempts} quiz attempts taken`} tone="amber" />
            <StatCard icon={TrendingUp} label="Average quiz score" value={overview.stats.averageQuizScore !== null ? `${overview.stats.averageQuizScore}%` : '—'} note={`${overview.stats.completionRate}% lesson completion rate`} tone="emerald" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <section className="card p-5 sm:p-6">
              <h2 className="font-display text-lg font-bold text-slate-900">Course performance</h2>
              <p className="mb-4 text-sm text-slate-500">Average learner progress per course, with completion and quiz averages</p>
              <div className="h-[230px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performance} margin={{ top: 6, right: 10, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9e6f8" />
                    <XAxis dataKey="title" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} interval={0} tickFormatter={(v) => (v.length > 13 ? `${v.slice(0, 12)}…` : v)} />
                    <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} formatter={(v) => [`${v}%`, 'Average progress']} />
                    <Bar dataKey="avgProgress" radius={[8, 8, 0, 0]} fill="#7c3aed" maxBarSize={44} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="card p-5 sm:p-6">
              <h2 className="font-display text-lg font-bold text-slate-900">Recent quiz attempts</h2>
              <p className="mb-4 text-sm text-slate-500">Latest submissions across all students</p>
              {overview.recentAttempts.length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-3.5 text-sm text-slate-500">No quiz attempts yet.</p>
              ) : (
                <ul className="space-y-2.5">
                  {overview.recentAttempts.map((a) => (
                    <li key={a.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-3.5 py-2.5">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-slate-800">{a.student}</div>
                        <div className="truncate text-xs text-slate-500">{courseTitle.get(a.courseSlug) || a.courseSlug} · {a.topic} · {formatDateTime(a.createdAt)}</div>
                      </div>
                      <Pill tone={a.percent >= 70 ? 'emerald' : a.percent >= 40 ? 'amber' : 'rose'}>{a.score}/{a.total}</Pill>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <section className="card p-5 sm:p-6">
            <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Per-course metrics</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs font-extrabold uppercase tracking-wide text-slate-500">
                    <th className="py-2 pr-3">Course</th>
                    <th className="py-2 pr-3 text-right">Enrolled</th>
                    <th className="py-2 pr-3 text-right">Lessons</th>
                    <th className="py-2 pr-3 text-right">Avg progress</th>
                    <th className="py-2 pr-3 text-right">Completion</th>
                    <th className="py-2 pr-3 text-right">Quiz attempts</th>
                    <th className="py-2 text-right">Avg quiz score</th>
                  </tr>
                </thead>
                <tbody>
                  {performance.map((p) => (
                    <tr key={p.slug} className="border-b border-slate-100 last:border-0">
                      <td className="py-2.5 pr-3 font-bold text-slate-800">{p.title}</td>
                      <td className="py-2.5 pr-3 text-right text-slate-600">{p.enrolled}</td>
                      <td className="py-2.5 pr-3 text-right text-slate-600">{p.lessons}</td>
                      <td className="py-2.5 pr-3 text-right">
                        <div className="ml-auto flex w-[110px] items-center gap-2">
                          <ProgressBar value={p.avgProgress} className="flex-1" />
                          <span className="w-9 text-right text-xs font-bold text-slate-600">{p.avgProgress}%</span>
                        </div>
                      </td>
                      <td className="py-2.5 pr-3 text-right text-slate-600">{p.completionRate}%</td>
                      <td className="py-2.5 pr-3 text-right text-slate-600">{p.quizAttempts}</td>
                      <td className="py-2.5 text-right text-slate-600">{p.avgQuizScore !== null ? `${p.avgQuizScore}%` : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* ---------------- STUDENTS ---------------- */}
      {tab === 'students' && (
        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Students ({students.length})</h2>
              <p className="text-sm text-slate-500">Monitor learner progress, quiz activity and study time</p>
            </div>
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input className="input pl-9" placeholder="Search name or email…" value={studentQuery} onChange={(e) => setStudentQuery(e.target.value)} aria-label="Search students" />
            </div>
          </div>
          {filteredStudents.length === 0 ? (
            <EmptyState icon={Users} title="No students match your search">Try another name or email.</EmptyState>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs font-extrabold uppercase tracking-wide text-slate-500">
                    <th className="py-2 pr-3">Student</th>
                    <th className="py-2 pr-3">Level</th>
                    <th className="py-2 pr-3 text-right">Enrolled</th>
                    <th className="py-2 pr-3 text-right">Lessons done</th>
                    <th className="py-2 pr-3 text-right">Progress</th>
                    <th className="py-2 pr-3 text-right">Study time</th>
                    <th className="py-2 pr-3 text-right">Quizzes</th>
                    <th className="py-2 pr-3 text-right">Quiz average</th>
                    <th className="py-2 text-right">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((s) => (
                    <tr key={s.id} className="border-b border-slate-100 last:border-0">
                      <td className="py-2.5 pr-3">
                        <div className="font-bold text-slate-800">{s.name}</div>
                        <div className="text-xs text-slate-500">{s.email}</div>
                      </td>
                      <td className="py-2.5 pr-3"><Pill tone={LEVEL_TONE[s.level] || 'brand'}>{levelLabel(s.level)}</Pill></td>
                      <td className="py-2.5 pr-3 text-right text-slate-600">{s.enrolledCount}</td>
                      <td className="py-2.5 pr-3 text-right text-slate-600">{s.completedLessons}</td>
                      <td className="py-2.5 pr-3 text-right font-semibold text-slate-700">{s.progressPercent}%</td>
                      <td className="py-2.5 pr-3 text-right text-slate-600">{s.learningMinutes} min</td>
                      <td className="py-2.5 pr-3 text-right text-slate-600">{s.quizAttempts}</td>
                      <td className="py-2.5 pr-3 text-right text-slate-600">{s.quizAverage !== null ? `${s.quizAverage}%` : '—'}</td>
                      <td className="py-2.5 text-right text-slate-500">{formatDate(s.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* ---------------- COURSES ---------------- */}
      {tab === 'courses' && (
        <div className="grid gap-6 xl:grid-cols-[360px_1fr] xl:items-start">
          <form onSubmit={createCourse} className="card p-5">
            <h2 className="mb-3 flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <Plus className="h-5 w-5 text-brand-600" /> Add a new course
            </h2>
            <div className="space-y-3">
              <div>
                <label htmlFor="ac-title" className="label">Course title</label>
                <input id="ac-title" className="input" value={newCourse.title} onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })} placeholder="e.g. Web Development Basics" required minLength={3} />
              </div>
              <div>
                <label htmlFor="ac-desc" className="label">Description</label>
                <textarea id="ac-desc" rows={3} className="input" value={newCourse.description} onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })} placeholder="What will students learn?" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ac-cat" className="label">Category</label>
                  <input id="ac-cat" className="input" value={newCourse.category} onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="ac-level" className="label">Level</label>
                  <select id="ac-level" className="input" value={newCourse.level} onChange={(e) => setNewCourse({ ...newCourse, level: e.target.value })}>
                    {['beginner', 'intermediate', 'advanced'].map((l) => <option key={l} value={l}>{levelLabel(l)}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="ac-hours" className="label">Hours</label>
                  <input id="ac-hours" type="number" min={1} max={200} className="input" value={newCourse.hours} onChange={(e) => setNewCourse({ ...newCourse, hours: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="ac-icon" className="label">Icon</label>
                  <select id="ac-icon" className="input" value={newCourse.icon} onChange={(e) => setNewCourse({ ...newCourse, icon: e.target.value })}>
                    {ICON_OPTIONS.map((i) => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label htmlFor="ac-color" className="label">Color</label>
                  <select id="ac-color" className="input" value={newCourse.color} onChange={(e) => setNewCourse({ ...newCourse, color: e.target.value })}>
                    {COLOR_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <button type="submit" className="btn-primary mt-4 w-full" disabled={creatingCourse}>
              {creatingCourse ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Create course
            </button>
          </form>

          <div className="space-y-4">
            {courses.map((c) => (
              <div key={c.id} className="card p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <CourseIcon icon={c.icon} color={c.color} />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold text-slate-900">{c.title}</h3>
                        <Pill tone={LEVEL_TONE[c.level] || 'brand'}>{levelLabel(c.level)}</Pill>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-sm text-slate-500">{c.description || 'No description yet.'}</p>
                      <div className="mt-1 text-xs font-semibold text-slate-400">{c.category} · {c.chapterCount} chapters · {c.lessonCount} lessons · {c.hours}h</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className="btn-outline btn-sm" onClick={() => { setLessonFor(lessonFor?.id === c.id ? null : c); setLessonForm({ chapterTitle: '', title: '', minutes: 20, summary: '', notes: '' }); }}>
                      <Plus className="h-4 w-4" /> Add lesson
                    </button>
                    <button type="button" className="btn-outline btn-sm" onClick={() => { setEditingId(editingId === c.id ? null : c.id); setEditForm({ title: c.title, description: c.description, category: c.category, level: c.level, hours: c.hours }); }}>
                      {editingId === c.id ? <X className="h-4 w-4" /> : <Pencil className="h-4 w-4" />} {editingId === c.id ? 'Cancel' : 'Edit'}
                    </button>
                    <button type="button" className="btn-sm border border-rose-200 bg-white text-rose-600 hover:bg-rose-50" onClick={() => deleteCourse(c)} disabled={busyId === c.id}>
                      {busyId === c.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />} Delete
                    </button>
                  </div>
                </div>

                {editingId === c.id && editForm && (
                  <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50/40 p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className="label" htmlFor={`ed-title-${c.id}`}>Title</label>
                        <input id={`ed-title-${c.id}`} className="input" value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="label" htmlFor={`ed-desc-${c.id}`}>Description</label>
                        <textarea id={`ed-desc-${c.id}`} rows={2} className="input" value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
                      </div>
                      <div>
                        <label className="label" htmlFor={`ed-cat-${c.id}`}>Category</label>
                        <input id={`ed-cat-${c.id}`} className="input" value={editForm.category} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })} />
                      </div>
                      <div>
                        <label className="label" htmlFor={`ed-level-${c.id}`}>Level</label>
                        <select id={`ed-level-${c.id}`} className="input" value={editForm.level} onChange={(e) => setEditForm({ ...editForm, level: e.target.value })}>
                          {['beginner', 'intermediate', 'advanced'].map((l) => <option key={l} value={l}>{levelLabel(l)}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="label" htmlFor={`ed-hours-${c.id}`}>Hours</label>
                        <input id={`ed-hours-${c.id}`} type="number" min={1} className="input" value={editForm.hours} onChange={(e) => setEditForm({ ...editForm, hours: e.target.value })} />
                      </div>
                    </div>
                    <button type="button" className="btn-primary btn-sm mt-3" onClick={() => saveCourse(c.id)} disabled={busyId === c.id}>
                      {busyId === c.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save course
                    </button>
                  </div>
                )}

                {lessonFor?.id === c.id && (
                  <form onSubmit={addLesson} className="mt-4 rounded-xl border border-blue-200 bg-blue-50/40 p-4">
                    <div className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800"><Layers className="h-4 w-4 text-blue-600" /> New lesson in {c.title}</div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div>
                        <label className="label" htmlFor={`ls-ch-${c.id}`}>Chapter title</label>
                        <input id={`ls-ch-${c.id}`} className="input" value={lessonForm.chapterTitle} onChange={(e) => setLessonForm({ ...lessonForm, chapterTitle: e.target.value })} placeholder="Existing or new chapter" required />
                      </div>
                      <div>
                        <label className="label" htmlFor={`ls-title-${c.id}`}>Lesson title</label>
                        <input id={`ls-title-${c.id}`} className="input" value={lessonForm.title} onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })} required />
                      </div>
                      <div>
                        <label className="label" htmlFor={`ls-min-${c.id}`}>Minutes</label>
                        <input id={`ls-min-${c.id}`} type="number" min={1} max={240} className="input" value={lessonForm.minutes} onChange={(e) => setLessonForm({ ...lessonForm, minutes: e.target.value })} />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="label" htmlFor={`ls-sum-${c.id}`}>Summary</label>
                        <input id={`ls-sum-${c.id}`} className="input" value={lessonForm.summary} onChange={(e) => setLessonForm({ ...lessonForm, summary: e.target.value })} />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="label" htmlFor={`ls-notes-${c.id}`}>Lesson notes (plain text, use **bold** for emphasis)</label>
                        <textarea id={`ls-notes-${c.id}`} rows={4} className="input" value={lessonForm.notes} onChange={(e) => setLessonForm({ ...lessonForm, notes: e.target.value })} />
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button type="submit" className="btn-primary btn-sm" disabled={savingLesson}>
                        {savingLesson ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} Save lesson
                      </button>
                      <button type="button" className="btn-ghost btn-sm" onClick={() => setLessonFor(null)}>Cancel</button>
                    </div>
                  </form>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------------- QUESTIONS ---------------- */}
      {tab === 'questions' && (
        <div className="grid gap-6 xl:grid-cols-[380px_1fr] xl:items-start">
          <form onSubmit={createQuestion} className="card p-5">
            <h2 className="mb-3 flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <Plus className="h-5 w-5 text-brand-600" /> Add a quiz question
            </h2>
            <div className="space-y-3">
              <div>
                <label htmlFor="aq-course" className="label">Course</label>
                <select id="aq-course" className="input" value={newQuestion.courseSlug} onChange={(e) => setNewQuestion({ ...newQuestion, courseSlug: e.target.value, topic: '' })}>
                  {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="aq-topic" className="label">Topic</label>
                <input id="aq-topic" className="input" list="aq-topic-list" value={newQuestion.topic} onChange={(e) => setNewQuestion({ ...newQuestion, topic: e.target.value })} placeholder="e.g. Photosynthesis" required minLength={2} />
                <datalist id="aq-topic-list">
                  {topicOptions.map((t) => <option key={t} value={t} />)}
                </datalist>
              </div>
              <div>
                <label htmlFor="aq-question" className="label">Question</label>
                <textarea id="aq-question" rows={3} className="input" value={newQuestion.question} onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })} required minLength={5} />
              </div>
              {newQuestion.options.map((opt, i) => (
                <div key={i}>
                  <label htmlFor={`aq-opt-${i}`} className="label">{i + 1}. Option {i === Number(newQuestion.answerIndex) ? '(correct answer)' : ''}</label>
                  <input id={`aq-opt-${i}`} className="input" value={opt} onChange={(e) => setNewQuestion({ ...newQuestion, options: newQuestion.options.map((o, oi) => (oi === i ? e.target.value : o)) })} required />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="aq-answer" className="label">Correct option</label>
                  <select id="aq-answer" className="input" value={newQuestion.answerIndex} onChange={(e) => setNewQuestion({ ...newQuestion, answerIndex: Number(e.target.value) })}>
                    {[0, 1, 2, 3].map((i) => <option key={i} value={i}>Option {i + 1}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="aq-diff" className="label">Difficulty</label>
                  <select id="aq-diff" className="input" value={newQuestion.difficulty} onChange={(e) => setNewQuestion({ ...newQuestion, difficulty: e.target.value })}>
                    {['easy', 'medium', 'hard'].map((d) => <option key={d} value={d}>{levelLabel(d)}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="aq-exp" className="label">Explanation (shown after the quiz)</label>
                <textarea id="aq-exp" rows={2} className="input" value={newQuestion.explanation} onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })} />
              </div>
            </div>
            <button type="submit" className="btn-primary mt-4 w-full" disabled={creatingQuestion}>
              {creatingQuestion ? <Loader2 className="h-4 w-4 animate-spin" /> : <GraduationCap className="h-4 w-4" />} Add to question bank
            </button>
          </form>

          <section className="card p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-slate-900">Question bank ({questions.length})</h2>
              <select className="input max-w-xs" value={questionFilter} onChange={(e) => setQuestionFilter(e.target.value)} aria-label="Filter questions by course">
                {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
              </select>
            </div>
            {filteredQuestions.length === 0 ? (
              <p className="rounded-xl bg-slate-50 p-3.5 text-sm text-slate-500">No questions for this course yet. Add one with the form.</p>
            ) : (
              <ul className="space-y-3">
                {filteredQuestions.map((q) => (
                  <li key={q._id} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Pill tone="brand">{q.topic}</Pill>
                          <Pill tone={q.difficulty === 'hard' ? 'rose' : q.difficulty === 'medium' ? 'amber' : 'emerald'}>{levelLabel(q.difficulty)}</Pill>
                        </div>
                        <div className="mt-1.5 font-semibold text-slate-900">{q.question}</div>
                      </div>
                      <button type="button" className="btn-sm border border-rose-200 bg-white text-rose-600 hover:bg-rose-50" onClick={() => deleteQuestion(q)} disabled={busyId === q._id} aria-label="Delete question">
                        {busyId === q._id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                      </button>
                    </div>
                    <div className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
                      {q.options.map((o, i) => (
                        <div key={i} className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 ${i === q.answerIndex ? 'bg-emerald-50 font-semibold text-emerald-800' : 'text-slate-600'}`}>
                          {i === q.answerIndex ? <Check className="h-3.5 w-3.5 shrink-0" /> : <span className="w-3.5 text-center text-xs text-slate-400">{String.fromCharCode(65 + i)}</span>}
                          {o}
                        </div>
                      ))}
                    </div>
                    {q.explanation && <div className="mt-2 text-xs leading-relaxed text-slate-500"><strong>Why:</strong> {q.explanation}</div>}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
