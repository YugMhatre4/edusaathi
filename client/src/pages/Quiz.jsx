import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ClipboardCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Loader2,
  Target,
  RefreshCw,
  History,
  Sparkles,
  BookOpen,
  Trophy,
} from 'lucide-react';
import { api, formatDate } from '../api';
import { useToast } from '../context/ToastContext';
import { PageHeader, Loading, EmptyState, Pill, ProgressBar } from '../components/ui';

function ScoreRing({ percent }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.min(100, Math.max(0, percent)) / 100) * c;
  const color = percent >= 70 ? '#10b981' : percent >= 40 ? '#7c3aed' : '#e11d48';
  return (
    <div className="relative h-[136px] w-[136px] shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#ede9fe" strokeWidth="12" />
        <circle cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="font-display text-3xl font-bold text-slate-900">{Math.round(percent)}%</div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400">score</div>
        </div>
      </div>
    </div>
  );
}

export default function Quiz() {
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();

  const [topics, setTopics] = useState(null);
  const [historyList, setHistoryList] = useState([]);
  const [error, setError] = useState('');
  const [step, setStep] = useState('setup'); // setup | run | result

  const [courseSlug, setCourseSlug] = useState(searchParams.get('course') || '');
  const [topic, setTopic] = useState(searchParams.get('topic') || 'all');
  const [count, setCount] = useState(5);

  const [quiz, setQuiz] = useState(null); // {courseSlug, courseTitle, topic, questions}
  const [answers, setAnswers] = useState({});
  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    let alive = true;
    Promise.all([api('/quiz/topics'), api('/quiz/history')])
      .then(([t, h]) => {
        if (!alive) return;
        setTopics(t.topics);
        setHistoryList(h.attempts.slice(0, 6));
        if (!searchParams.get('course') && t.topics.length) setCourseSlug(t.topics[0].courseSlug);
      })
      .catch((e) => alive && setError(e.message));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const courseOptions = useMemo(() => {
    const map = new Map();
    (topics || []).forEach((t) => {
      if (!map.has(t.courseSlug)) map.set(t.courseSlug, { slug: t.courseSlug, title: t.courseTitle });
    });
    return Array.from(map.values()).sort((a, b) => a.title.localeCompare(b.title));
  }, [topics]);

  const topicOptions = useMemo(() => (topics || []).filter((t) => t.courseSlug === courseSlug), [topics, courseSlug]);

  // Keep the topic valid when the course changes
  useEffect(() => {
    if (!courseSlug) return;
    if (topic !== 'all' && !topicOptions.some((t) => t.topic === topic)) setTopic('all');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseSlug, topics]);

  async function startQuiz(overrides = {}) {
    const payload = { courseSlug: overrides.courseSlug ?? courseSlug, topic: overrides.topic ?? topic, count };
    if (!payload.courseSlug) {
      showToast('Please choose a course first.', 'error');
      return;
    }
    setStarting(true);
    setError('');
    try {
      const data = await api(`/quiz/questions?courseSlug=${encodeURIComponent(payload.courseSlug)}&topic=${encodeURIComponent(payload.topic)}&count=${payload.count}`);
      setQuiz(data);
      setAnswers({});
      setResult(null);
      setStep('run');
    } catch (e) {
      showToast(e.message || 'Could not load quiz questions.', 'error');
    } finally {
      setStarting(false);
    }
  }

  async function submitQuiz() {
    if (!quiz) return;
    const unanswered = quiz.questions.filter((q) => answers[q.id] === undefined).length;
    if (unanswered > 0) {
      // Confirmation is handled by the native confirm so the student can still submit
      const ok = window.confirm(`${unanswered} question${unanswered > 1 ? 's are' : ' is'} unanswered. Submit anyway?`);
      if (!ok) return;
    }
    setSubmitting(true);
    try {
      const data = await api('/quiz/submit', {
        method: 'POST',
        body: {
          courseSlug: quiz.courseSlug,
          topic: quiz.topic,
          answers: quiz.questions.map((q) => ({ questionId: q.id, selectedIndex: answers[q.id] ?? null })),
        },
      });
      setResult(data);
      setStep('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // refresh history in background
      api('/quiz/history').then((h) => setHistoryList(h.attempts.slice(0, 6))).catch(() => {});
    } catch (e) {
      showToast(e.message || 'Could not submit the quiz.', 'error');
    } finally {
      setSubmitting(false);
    }
  }

  function resetToSetup() {
    setStep('setup');
    setQuiz(null);
    setResult(null);
    setAnswers({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function retryTopic(course, t) {
    setCourseSlug(course);
    setTopic(t);
    startQuiz({ courseSlug: course, topic: t });
  }

  if (error) return <EmptyState icon={ClipboardCheck} title="Could not load the quiz module">{error}</EmptyState>;
  if (!topics) return <Loading label="Loading quizzes…" />;

  const answered = quiz ? quiz.questions.filter((q) => answers[q.id] !== undefined).length : 0;

  return (
    <div>
      <PageHeader
        title="AI-Based Quiz & Assessment"
        subtitle="Pick a subject and topic, answer multiple-choice questions, and get instant scoring with an explanation for every answer."
        actions={
          step !== 'setup' ? (
            <button type="button" className="btn-outline" onClick={resetToSetup}>
              <ArrowLeft className="h-4 w-4" /> Back to quiz setup
            </button>
          ) : null
        }
      />

      {/* ---------------- SETUP ---------------- */}
      {step === 'setup' && (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <section className="card p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-700"><Sparkles className="h-5 w-5" /></span>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">Start a new quiz</h2>
                <p className="text-sm text-slate-500">Questions are drawn from the EduSaathi question bank for the topic you pick.</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="quiz-course" className="label">Subject / course</label>
                <select id="quiz-course" className="input" value={courseSlug} onChange={(e) => { setCourseSlug(e.target.value); setTopic('all'); }}>
                  {courseOptions.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="quiz-topic" className="label">Topic</label>
                <select id="quiz-topic" className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option value="all">All topics (mixed practice)</option>
                  {topicOptions.map((t) => (
                    <option key={t.topic} value={t.topic}>{t.topic} ({t.count} questions)</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="quiz-count" className="label">Number of questions</label>
                <select id="quiz-count" className="input" value={count} onChange={(e) => setCount(Number(e.target.value))}>
                  {[3, 5, 8, 10].map((n) => (
                    <option key={n} value={n}>{n} questions</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button type="button" className="btn-primary w-full" onClick={() => startQuiz()} disabled={starting}>
                  {starting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ClipboardCheck className="h-[18px] w-[18px]" />} Start quiz
                </button>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Tip: a single topic usually has 3 curated questions. Choose “All topics” for a longer mixed quiz of up to 10 questions.
            </p>
          </section>

          <aside className="card p-5">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <History className="h-4 w-4 text-brand-600" /> Recent quiz history
            </h3>
            {historyList.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">No attempts yet. Your scores will appear here after your first quiz.</p>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {historyList.map((a) => (
                  <li key={a.id} className="rounded-xl border border-slate-200 px-3 py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-slate-800">{a.topic}</div>
                        <div className="truncate text-xs text-slate-500">{a.courseTitle} · {formatDate(a.createdAt)}</div>
                      </div>
                      <Pill tone={a.percent >= 70 ? 'emerald' : a.percent >= 40 ? 'amber' : 'rose'}>{a.score}/{a.total}</Pill>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <Link to="/analytics" className="link mt-4 inline-flex items-center gap-1 text-sm">See full performance analytics <ArrowRight className="h-4 w-4" /></Link>
          </aside>
        </div>
      )}

      {/* ---------------- RUN ---------------- */}
      {step === 'run' && quiz && (
        <div>
          <div className="card mb-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-brand-600">{quiz.courseTitle}</div>
                <h2 className="font-display text-lg font-bold text-slate-900">{quiz.topic === 'all' ? 'Mixed practice quiz' : quiz.topic}</h2>
              </div>
              <div className="text-sm font-bold text-slate-600">{answered} of {quiz.questions.length} answered</div>
            </div>
            <ProgressBar value={quiz.questions.length ? (answered / quiz.questions.length) * 100 : 0} className="mt-3" />
          </div>

          <div className="space-y-4">
            {quiz.questions.map((q, qi) => (
              <fieldset key={q.id} className="card p-5 sm:p-6">
                <legend className="sr-only">Question {qi + 1}</legend>
                <div className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-100 font-display text-sm font-bold text-brand-700">{qi + 1}</span>
                  <div className="flex-1">
                    <div className="font-semibold leading-relaxed text-slate-900">{q.question}</div>
                    <div className="mt-1 text-xs font-semibold text-slate-400">{q.topic}</div>
                    <div className="mt-3.5 grid gap-2">
                      {q.options.map((opt, oi) => {
                        const selected = answers[q.id] === oi;
                        return (
                          <label
                            key={oi}
                            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-sm transition ${
                              selected ? 'border-brand-500 bg-brand-50 font-semibold text-brand-900' : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`q-${q.id}`}
                              className="h-4 w-4 accent-brand-600"
                              checked={selected}
                              onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                            />
                            {opt}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </fieldset>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" className="btn-primary" onClick={submitQuiz} disabled={submitting}>
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-[18px] w-[18px]" />} Submit answers
            </button>
            <button type="button" className="btn-ghost" onClick={resetToSetup}>Cancel</button>
            <span className="text-xs text-slate-500">You will see your score and the explanation for each answer immediately.</span>
          </div>
        </div>
      )}

      {/* ---------------- RESULT ---------------- */}
      {step === 'result' && result && (
        <div>
          <section className="card mb-5 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-6">
              <ScoreRing percent={result.percent} />
              <div className="min-w-0 flex-1">
                <Pill tone="brand">{result.courseTitle} · {result.topic}</Pill>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
                  {result.percent >= 85 ? 'Excellent work!' : result.percent >= 60 ? 'Good job — almost there' : 'Keep practising'}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  You answered <strong className="text-slate-800">{result.score}</strong> of <strong className="text-slate-800">{result.total}</strong> questions correctly ({Math.round(result.percent)}%). Read the explanations below, then revisit any topic you missed.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" className="btn-primary" onClick={resetToSetup}>
                    <RefreshCw className="h-4 w-4" /> Take another quiz
                  </button>
                  <Link to="/analytics" className="btn-outline"><Target className="h-4 w-4" /> View analytics</Link>
                  <Link to="/dashboard" className="btn-ghost">Back to dashboard</Link>
                </div>
              </div>
            </div>
          </section>

          {result.recommendations && result.recommendations.length > 0 && (
            <section className="card mb-5 p-5 sm:p-6">
              <h3 className="mb-1 flex items-center gap-2 font-display text-base font-bold text-slate-900">
                <Target className="h-5 w-5 text-brand-600" /> Topics to improve next
              </h3>
              <p className="mb-3 text-sm text-slate-500">Based on the questions you missed and your topic accuracy so far</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {result.recommendations.map((r) => (
                  <div key={`${r.courseSlug}-${r.topic}`} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Pill tone="amber">{r.courseTitle}</Pill>
                      <span className="font-bold text-slate-900">{r.topic}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{r.reason}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Link to={`/courses/${r.courseSlug}`} className="btn-outline btn-sm"><BookOpen className="h-3.5 w-3.5" /> Revise notes</Link>
                      <button type="button" className="btn-primary btn-sm" onClick={() => retryTopic(r.courseSlug, r.topic)}>
                        <RefreshCw className="h-3.5 w-3.5" /> Retry quiz
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="card p-5 sm:p-6">
            <h3 className="mb-1 flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <Trophy className="h-5 w-5 text-amber-500" /> Review your answers
            </h3>
            <p className="mb-4 text-sm text-slate-500">Every question comes with the reason for the correct answer.</p>
            <div className="space-y-3">
              {result.results.map((r, i) => (
                <div key={i} className={`rounded-2xl border p-4 ${r.isCorrect ? 'border-emerald-200 bg-emerald-50/40' : 'border-rose-200 bg-rose-50/40'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="font-semibold leading-snug text-slate-900">
                      {i + 1}. {r.question}
                    </div>
                    <Pill tone={r.isCorrect ? 'emerald' : 'rose'}>
                      {r.isCorrect ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />} {r.isCorrect ? 'Correct' : 'Incorrect'}
                    </Pill>
                  </div>
                  <div className="mt-2 space-y-1 text-sm text-slate-600">
                    <div><span className="font-bold text-slate-500">Your answer:</span> {r.selectedIndex !== null ? r.options[r.selectedIndex] : 'Not answered'}</div>
                    {!r.isCorrect && <div><span className="font-bold text-slate-500">Correct answer:</span> {r.options[r.correctIndex]}</div>}
                  </div>
                  {r.explanation && (
                    <div className="mt-2.5 rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-700">
                      <span className="font-bold text-slate-900">Why:</span> {r.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
