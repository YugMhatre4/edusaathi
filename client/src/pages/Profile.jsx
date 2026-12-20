import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRound, Save, LogOut, ShieldCheck, Palette, Bell, Languages, Target, BookOpen, Mail } from 'lucide-react';
import { api, formatDate } from '../api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { PageHeader, Loading, Pill } from '../components/ui';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी (Hindi)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
];
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const COLORS = [
  { id: 'violet', cls: 'bg-violet-500' },
  { id: 'blue', cls: 'bg-blue-500' },
  { id: 'indigo', cls: 'bg-indigo-500' },
  { id: 'emerald', cls: 'bg-emerald-500' },
  { id: 'rose', cls: 'bg-rose-500' },
  { id: 'amber', cls: 'bg-amber-500' },
];
const DURATIONS = [30, 45, 60, 90, 120, 180];

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl || '',
      avatarColor: user.avatarColor || 'violet',
      preferredLanguage: user.preferredLanguage || 'en',
      level: user.level || 'beginner',
      dailyGoalMinutes: user.dailyGoalMinutes || 60,
      selectedSubjects: user.selectedSubjects || [],
      notifications: { email: true, push: true, weeklyReport: true, ...(user.notifications || {}) },
    });
    api('/courses')
      .then((d) => setSubjects(d.courses.map((c) => ({ slug: c.slug, title: c.title }))))
      .catch(() => {});
  }, [user]);

  if (!form) return <Loading label="Loading your profile…" />;

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }
  function toggleSubject(slug) {
    setForm((f) => ({ ...f, selectedSubjects: f.selectedSubjects.includes(slug) ? f.selectedSubjects.filter((s) => s !== slug) : [...f.selectedSubjects, slug] }));
  }
  function toggleNotification(key) {
    setForm((f) => ({ ...f, notifications: { ...f.notifications, [key]: !f.notifications[key] } }));
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const body = {
        name: form.name,
        email: form.email,
        avatarUrl: form.avatarUrl,
        avatarColor: form.avatarColor,
        preferredLanguage: form.preferredLanguage,
        level: form.level,
        dailyGoalMinutes: Number(form.dailyGoalMinutes),
        selectedSubjects: form.selectedSubjects,
        notifications: form.notifications,
      };
      const data = await api('/profile', { method: 'PATCH', body });
      updateUser(data.user);
      showToast('Profile saved.');
    } catch (err) {
      showToast(err.message || 'Could not save your profile.', 'error');
    } finally {
      setSaving(false);
    }
  }

  async function signOut() {
    logout();
    navigate('/login');
  }

  return (
    <div>
      <PageHeader title="Profile & Settings" subtitle="Manage your account details, learning preferences and notifications." />

      <form onSubmit={save} className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
        <div className="space-y-6">
          {/* Account details */}
          <section className="card p-5 sm:p-6">
            <h2 className="mb-4 flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <UserRound className="h-5 w-5 text-brand-600" /> Account details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="profile-name" className="label">Full name</label>
                <input id="profile-name" className="input" value={form.name} onChange={(e) => set('name', e.target.value)} required minLength={2} />
              </div>
              <div>
                <label htmlFor="profile-email" className="label">Email address</label>
                <input id="profile-email" type="email" className="input" value={form.email} onChange={(e) => set('email', e.target.value)} required />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="profile-avatar" className="label">Profile picture URL <span className="font-normal text-slate-400">(optional)</span></label>
                <input id="profile-avatar" className="input" placeholder="https://example.com/photo.jpg" value={form.avatarUrl} onChange={(e) => set('avatarUrl', e.target.value)} />
              </div>
            </div>
          </section>

          {/* Learning preferences */}
          <section className="card p-5 sm:p-6">
            <h2 className="mb-4 flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <Target className="h-5 w-5 text-brand-600" /> Learning preferences
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="profile-level" className="label">Learning level</label>
                <select id="profile-level" className="input" value={form.level} onChange={(e) => set('level', e.target.value)}>
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="profile-daily" className="label">Daily learning goal</label>
                <select id="profile-daily" className="input" value={form.dailyGoalMinutes} onChange={(e) => set('dailyGoalMinutes', Number(e.target.value))}>
                  {Array.from(new Set([...DURATIONS, form.dailyGoalMinutes])).sort((a, b) => a - b).map((d) => (
                    <option key={d} value={d}>{d} minutes per day</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="profile-lang" className="label flex items-center gap-1.5"><Languages className="h-3.5 w-3.5" /> Preferred language for the AI tutor</label>
                <select id="profile-lang" className="input" value={form.preferredLanguage} onChange={(e) => set('preferredLanguage', e.target.value)}>
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>{l.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <span className="label flex items-center gap-1.5"><Palette className="h-3.5 w-3.5" /> Avatar color</span>
                <div className="flex flex-wrap gap-2 pt-1">
                  {COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      aria-label={`Avatar color ${c.id}`}
                      onClick={() => set('avatarColor', c.id)}
                      className={`h-9 w-9 rounded-full ${c.cls} ${form.avatarColor === c.id ? 'ring-2 ring-brand-600 ring-offset-2' : ''}`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4">
              <span className="label flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" /> Your subjects</span>
              <div className="flex flex-wrap gap-2">
                {subjects.map((s) => {
                  const active = form.selectedSubjects.includes(s.slug);
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => toggleSubject(s.slug)}
                      aria-pressed={active}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${active ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 bg-white text-slate-600 hover:border-brand-300'}`}
                    >
                      {s.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section className="card p-5 sm:p-6">
            <h2 className="mb-1 flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <Bell className="h-5 w-5 text-brand-600" /> Notifications
            </h2>
            <p className="mb-3 text-sm text-slate-500">Choose which learning updates you want to receive to your registered email.</p>
            <div className="space-y-2.5">
              {[
                ['email', 'Email notifications', 'Learning reminders and account updates by email'],
                ['push', 'In-app notifications', 'Lesson completions, quiz results and new course alerts'],
                ['weeklyReport', 'Weekly progress report', 'A summary of your study minutes, quiz scores and progress each week'],
              ].map(([key, title, hint]) => (
                <label key={key} className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 px-3.5 py-3">
                  <input type="checkbox" className="mt-0.5 h-4 w-4 accent-brand-600" checked={Boolean(form.notifications[key])} onChange={() => toggleNotification(key)} />
                  <span>
                    <span className="block text-sm font-bold text-slate-800">{title}</span>
                    <span className="block text-xs text-slate-500">{hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <div className="flex justify-end">
            <button type="submit" className="btn-primary" disabled={saving}>
              <Save className="h-[18px] w-[18px]" /> {saving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-[92px]">
          <section className="card p-5 text-center">
            {form.avatarUrl ? (
              <img src={form.avatarUrl} alt={form.name} className="mx-auto h-20 w-20 rounded-full object-cover" />
            ) : (
              <span className={`mx-auto grid h-20 w-20 place-items-center rounded-full text-2xl font-bold text-white ${COLORS.find((c) => c.id === form.avatarColor)?.cls || 'bg-violet-500'}`}>
                {form.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()}
              </span>
            )}
            <h2 className="mt-3 font-display text-lg font-bold text-slate-900">{form.name}</h2>
            <p className="text-sm text-slate-500">{form.email}</p>
            <div className="mt-2 flex justify-center gap-1.5">
              <Pill tone={user.role === 'admin' ? 'brand' : 'blue'}>{user.role === 'admin' ? <ShieldCheck className="h-3 w-3" /> : <UserRound className="h-3 w-3" />} {user.role === 'admin' ? 'Administrator' : 'Student'}</Pill>
              <Pill tone="slate">Joined {formatDate(user.createdAt)}</Pill>
            </div>
            <button type="button" className="btn-outline btn-sm mt-4 w-full" onClick={signOut}>
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </section>
          <section className="card p-4 text-xs leading-relaxed text-slate-500">
            <p className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> Changes are saved to your EduSaathi student account and apply to the dashboard, AI tutor and personalised learning path immediately.</p>
          </section>
        </aside>
      </form>
    </div>
  );
}
