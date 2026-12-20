import { Link } from 'react-router-dom';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { Logo } from './ui';

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[1.02fr_1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-800 via-brand-600 to-blue-600 p-10 text-white lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="relative">
          <Logo light to="/" />
        </div>
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
            <Sparkles className="h-3.5 w-3.5" /> AI-powered learning · SDG 4
          </span>
          <h2 className="mt-5 max-w-md font-display text-4xl font-bold leading-[1.1] tracking-tight">
            One tutor, six courses, three languages — at your pace.
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-white/90">
            {[
              'AI tutor with hints first, then step-by-step solutions',
              'Personalised timetable and topics built from your quiz results',
              'Quizzes with explanations for every answer',
              'Progress analytics drawn from your own activity',
            ].map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-emerald-300" /> {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative text-xs text-white/60">EduSaathi — Learn Smarter, Grow Faster.</div>
      </aside>

      <main className="flex min-h-screen flex-col px-5 py-7 sm:px-10">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-md">
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
            <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>
            <div className="mt-7">{children}</div>
            {footer && <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>}
            <div className="mt-8 text-center text-xs text-slate-400">
              <Link to="/" className="hover:text-brand-600">← Back to home</Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
