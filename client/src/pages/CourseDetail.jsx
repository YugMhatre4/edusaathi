import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  Layers,
  PlayCircle,
  ClipboardCheck,
  Loader2,
  Video,
  CircleCheckBig,
} from 'lucide-react';
import { api } from '../api';
import { useToast } from '../context/ToastContext';
import { Loading, EmptyState, ProgressBar, Pill } from '../components/ui';
import { CourseIcon, LEVEL_TONE, levelLabel } from '../components/courseVisuals';
import RichText from '../components/RichText';

export default function CourseDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [course, setCourse] = useState(null);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [enrolling, setEnrolling] = useState(false);

  async function load(keepSelection = true) {
    const data = await api(`/courses/${slug}`);
    setCourse(data.course);
    const lessons = data.course.chapters.flatMap((c) => c.lessons.map((l) => ({ ...l, chapterTitle: c.title, chapterId: c.id })));
    if (!keepSelection || !lessons.some((l) => l.id === selectedId)) {
      const next = lessons.find((l) => !l.completed) || lessons[0];
      setSelectedId(next ? next.id : null);
    }
    return lessons;
  }

  useEffect(() => {
    let alive = true;
    setCourse(null);
    setError('');
    api(`/courses/${slug}`)
      .then((data) => {
        if (!alive) return;
        setCourse(data.course);
        const lessons = data.course.chapters.flatMap((c) => c.lessons.map((l) => ({ ...l, chapterTitle: c.title })));
        const next = lessons.find((l) => !l.completed) || lessons[0];
        setSelectedId(next ? next.id : null);
      })
      .catch((e) => alive && setError(e.message));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const flatLessons = useMemo(
    () => (course ? course.chapters.flatMap((c) => c.lessons.map((l) => ({ ...l, chapterTitle: c.title }))) : []),
    [course]
  );
  const selected = flatLessons.find((l) => l.id === selectedId) || null;
  const selectedIndex = flatLessons.findIndex((l) => l.id === selectedId);

  async function enroll() {
    setEnrolling(true);
    try {
      await api(`/courses/${slug}/enroll`, { method: 'POST' });
      await load();
      showToast(`You are enrolled in ${course.title}.`);
    } catch (e) {
      showToast(e.message || 'Could not enroll right now.', 'error');
    } finally {
      setEnrolling(false);
    }
  }

  async function toggleComplete(lesson) {
    if (!lesson || busy) return;
    setBusy(true);
    try {
      if (!course.enrolled) {
        await api(`/courses/${slug}/enroll`, { method: 'POST' });
      }
      const res = await api(`/courses/${slug}/lessons/${lesson.id}/complete`, { method: 'POST', body: { completed: !lesson.completed } });
      await load(true);
      showToast(lesson.completed ? 'Lesson marked as not completed.' : `Lesson completed! Progress is now ${res.progress.percent}%.`);
    } catch (e) {
      showToast(e.message || 'Could not update the lesson.', 'error');
    } finally {
      setBusy(false);
    }
  }

  function downloadNotes() {
    if (!selected || !course) return;
    const text = [
      `EduSaathi — Study Notes`,
      `Course: ${course.title}`,
      `Chapter: ${selected.chapterTitle}`,
      `Lesson: ${selected.title} (${selected.minutes} min)`,
      '',
      selected.summary ? `Summary: ${selected.summary}` : '',
      '',
      (selected.notes || '').replace(/\*\*/g, ''),
      '',
      `Downloaded from EduSaathi on ${new Date().toLocaleDateString()}`,
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${course.slug}-${selected.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-notes.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Notes downloaded as a text file.');
  }

  if (error) {
    return (
      <EmptyState icon={BookOpen} title="Course not found" action={<Link to="/courses" className="btn-primary btn-sm">Back to courses</Link>}>
        {error}
      </EmptyState>
    );
  }
  if (!course) return <Loading label="Opening the course…" />;

  return (
    <div>
      <Link to="/courses" className="link mb-4 inline-flex items-center gap-1.5 text-sm"><ArrowLeft className="h-4 w-4" /> All courses</Link>

      {/* Header */}
      <section className="card mb-6 overflow-hidden p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <CourseIcon icon={course.icon} color={course.color} className="h-14 w-14" />
            <div>
              <div className="mb-1 flex flex-wrap gap-1.5">
                <Pill tone="brand">{course.category}</Pill>
                <Pill tone={LEVEL_TONE[course.level] || 'brand'}>{levelLabel(course.level)}</Pill>
              </div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">{course.title}</h1>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-500">{course.description}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!course.enrolled ? (
              <button type="button" className="btn-primary" onClick={enroll} disabled={enrolling}>
                {enrolling ? <Loader2 className="h-4 w-4 animate-spin" /> : <PlayCircle className="h-[18px] w-[18px]" />} Enroll &amp; start learning
              </button>
            ) : (
              <Pill tone="emerald"><CheckCircle2 className="h-3.5 w-3.5" /> Enrolled</Pill>
            )}
            <Link to={`/quiz?course=${course.slug}`} className="btn-outline">
              <ClipboardCheck className="h-[18px] w-[18px]" /> Quiz on this course
            </Link>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-xs font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1"><Layers className="h-3.5 w-3.5" /> {course.chapterCount} chapters</span>
          <span className="inline-flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {course.lessonCount} lessons</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {course.hours} hours</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> {course.progress.completed} completed</span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <ProgressBar value={course.progress.percent} className="max-w-md flex-1" />
          <span className="text-sm font-bold text-brand-700">{course.progress.percent}%</span>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr] lg:items-start">
        {/* Lesson list */}
        <aside className="card p-4 sm:p-5 lg:sticky lg:top-[92px]">
          <h2 className="mb-3 font-display text-base font-bold text-slate-900">Chapters &amp; lessons</h2>
          <div className="thin-scroll max-h-[70vh] space-y-4 overflow-y-auto pr-1">
            {course.chapters.map((ch) => (
              <div key={ch.id}>
                <div className="mb-1.5">
                  <div className="text-sm font-bold text-slate-800">{ch.title}</div>
                  <div className="text-xs text-slate-500">{ch.description}</div>
                </div>
                <ul className="space-y-1.5">
                  {ch.lessons.map((l) => (
                    <li key={l.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(l.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                          selectedId === l.id ? 'border-brand-400 bg-brand-50' : 'border-slate-200 bg-white hover:border-brand-300'
                        }`}
                      >
                        {l.completed ? <CircleCheckBig className="h-[18px] w-[18px] shrink-0 text-emerald-500" /> : <Circle className="h-[18px] w-[18px] shrink-0 text-slate-300" />}
                        <span className="flex-1">
                          <span className={`block font-semibold leading-snug ${l.completed ? 'text-slate-500 line-through decoration-slate-300' : 'text-slate-800'}`}>{l.title}</span>
                          <span className="block text-[11px] font-semibold text-slate-400">{l.minutes} min{l.completed ? ' · completed' : ''}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* Lesson viewer */}
        <section className="card p-5 sm:p-6">
          {!selected ? (
            <EmptyState icon={BookOpen} title="This course has no lessons yet">An admin can add lessons from the Admin Dashboard.</EmptyState>
          ) : (
            <article>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-brand-600">{selected.chapterTitle}</div>
                  <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900">{selected.title}</h2>
                  <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <Clock className="h-3.5 w-3.5" /> {selected.minutes} minutes
                    {selected.completed && <span className="ml-2 inline-flex items-center gap-1 text-emerald-600"><CheckCircle2 className="h-3.5 w-3.5" /> Completed</span>}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={downloadNotes} className="btn-outline btn-sm"><Download className="h-4 w-4" /> Download notes</button>
                  <button
                    type="button"
                    onClick={() => toggleComplete(selected)}
                    className={`btn-sm ${selected.completed ? 'btn-outline' : 'btn-primary'}`}
                    disabled={busy}
                  >
                    {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                    {selected.completed ? 'Mark as not complete' : 'Mark as complete'}
                  </button>
                </div>
              </div>

              {/* Video placeholder */}
              <div className="mt-5 relative flex aspect-video w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-blue-50 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-blue-500 text-white shadow-md">
                  <PlayCircle className="h-7 w-7" />
                </span>
                <div className="font-display text-sm font-bold text-slate-700">Video lesson placeholder</div>
                <p className="max-w-sm px-4 text-xs text-slate-500">Add a recorded lesson or a YouTube link for “{selected.title}” here. For now, read the notes below and download them as study material.</p>
                <span className="pill bg-white text-brand-700"><Video className="h-3 w-3" /> {selected.minutes} min lesson</span>
              </div>

              {selected.summary && (
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                  {selected.summary}
                </div>
              )}

              <div className="mt-5">
                <h3 className="mb-2 font-display text-base font-bold text-slate-900">Lesson notes</h3>
                <div className="text-[15px] leading-relaxed text-slate-600">
                  <RichText text={selected.notes || 'Notes for this lesson will be added by your teacher.'} />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  className="btn-outline btn-sm"
                  disabled={selectedIndex <= 0}
                  onClick={() => setSelectedId(flatLessons[selectedIndex - 1]?.id)}
                >
                  <ArrowLeft className="h-4 w-4" /> Previous lesson
                </button>
                <div className="flex gap-2">
                  {selected.completed && selectedIndex < flatLessons.length - 1 && (
                    <button type="button" className="btn-primary btn-sm" onClick={() => setSelectedId(flatLessons[selectedIndex + 1].id)}>
                      Next lesson <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                  <Link to={`/quiz?course=${course.slug}&topic=${encodeURIComponent(selected.chapterTitle)}`} className="btn-outline btn-sm">
                    <ClipboardCheck className="h-4 w-4" /> Quiz this chapter
                  </Link>
                </div>
              </div>
            </article>
          )}
        </section>
      </div>
    </div>
  );
}
