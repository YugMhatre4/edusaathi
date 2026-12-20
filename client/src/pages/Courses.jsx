import { useEffect, useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, Search, ArrowRight, CheckCircle2, Clock, Layers, PlayCircle, Loader2 } from 'lucide-react';
import { api } from '../api';
import { useToast } from '../context/ToastContext';
import { PageHeader, Loading, EmptyState, ProgressBar, Pill } from '../components/ui';
import { CourseIcon, LEVEL_TONE, levelLabel } from '../components/courseVisuals';

export default function Courses() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [courses, setCourses] = useState(null);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [enrolling, setEnrolling] = useState('');

  useEffect(() => {
    let alive = true;
    api('/courses')
      .then((d) => alive && setCourses(d.courses))
      .catch((e) => alive && setError(e.message));
    return () => {
      alive = false;
    };
  }, []);

  const categories = useMemo(() => ['All', ...Array.from(new Set((courses || []).map((c) => c.category)))], [courses]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (courses || []).filter(
      (c) => (category === 'All' || c.category === category) && (!q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
    );
  }, [courses, query, category]);

  async function startLearning(course) {
    if (!course.enrolled) {
      setEnrolling(course.slug);
      try {
        await api(`/courses/${course.slug}/enroll`, { method: 'POST' });
        showToast(`Enrolled in ${course.title}. Let's begin!`);
      } catch (e) {
        showToast(e.message || 'Could not enroll right now.', 'error');
        setEnrolling('');
        return;
      }
      setEnrolling('');
    }
    navigate(`/courses/${course.slug}`);
  }

  if (error) return <EmptyState icon={BookOpen} title="Could not load courses">{error}</EmptyState>;
  if (!courses) return <Loading label="Loading courses…" />;

  return (
    <div>
      <PageHeader
        title="Courses & Study Materials"
        subtitle="Six complete courses with chapters, lessons, notes, downloadable study material and video placeholders."
      />

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input className="input pl-9" placeholder="Search courses…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search courses" />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${category === c ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 bg-white text-slate-600 hover:border-brand-300'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Search} title="No courses match your search">Try a different word or choose “All”.</EmptyState>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((c) => (
            <article key={c.slug} className="card flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
              <div className="flex items-start justify-between gap-3">
                <CourseIcon icon={c.icon} color={c.color} />
                <div className="flex gap-1.5">
                  <Pill tone={LEVEL_TONE[c.level] || 'brand'}>{levelLabel(c.level)}</Pill>
                  {c.enrolled && <Pill tone="emerald"><CheckCircle2 className="h-3 w-3" /> Enrolled</Pill>}
                </div>
              </div>
              <h2 className="mt-3.5 font-display text-lg font-bold text-slate-900">{c.title}</h2>
              <p className="mt-1 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-500">{c.description}</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1"><Layers className="h-3.5 w-3.5" /> {c.chapterCount} chapters</span>
                <span className="inline-flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {c.lessonCount} lessons</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {c.hours}h course</span>
              </div>
              {c.enrolled && (
                <div className="mt-3">
                  <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>{c.progress.completed} of {c.progress.total} lessons</span>
                    <span className="text-brand-600">{c.progress.percent}%</span>
                  </div>
                  <ProgressBar value={c.progress.percent} />
                </div>
              )}
              <button type="button" onClick={() => startLearning(c)} className={`btn-primary mt-4 w-full ${c.enrolled ? '!bg-white !text-brand-700 !border !border-brand-300 hover:!bg-brand-50' : ''}`} disabled={enrolling === c.slug}>
                {enrolling === c.slug ? <Loader2 className="h-4 w-4 animate-spin" /> : c.enrolled ? <PlayCircle className="h-[18px] w-[18px]" /> : <ArrowRight className="h-[18px] w-[18px]" />}
                {c.enrolled ? (c.progress.percent > 0 ? 'Continue Learning' : 'Start Learning') : 'Start Learning'}
              </button>
            </article>
          ))}
        </div>
      )}

      <p className="mt-6 text-center text-xs text-slate-400">
        Looking for your personalised topics? Open the <Link to="/learning-path" className="link">Learning Path</Link>.
      </p>
    </div>
  );
}
