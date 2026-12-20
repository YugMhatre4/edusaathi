import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, AlertCircle } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function validate() {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Please enter a valid email address.';
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters long.';
    if (form.confirm !== form.password) e.confirm = 'Passwords do not match.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    setError('');
    if (!validate()) return;
    setBusy(true);
    try {
      const user = await register(form.name.trim(), form.email.trim(), form.password);
      showToast(`Welcome to EduSaathi, ${user.name.split(' ')[0]}!`);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setBusy(false);
    }
  }

  const fieldError = (key) => errors[key] && <p className="mt-1 text-xs font-semibold text-rose-600">{errors[key]}</p>;

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join EduSaathi and get a personalised learning path in under a minute."
      footer={<>Already have an account? <Link to="/login" className="link">Log in</Link></>}
    >
      {error && (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm font-semibold text-rose-700" role="alert">
          <AlertCircle className="mt-0.5 h-[18px] w-[18px] shrink-0" /> {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="name" className="label">Full name</label>
          <input id="name" type="text" autoComplete="name" className={`input ${errors.name ? '!border-rose-400' : ''}`} placeholder="e.g. Ananya Sharma" value={form.name} onChange={update('name')} />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="email" className="label">Email address</label>
          <input id="email" type="email" autoComplete="email" className={`input ${errors.email ? '!border-rose-400' : ''}`} placeholder="you@example.com" value={form.email} onChange={update('email')} />
          {fieldError('email')}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="password" className="label">Password</label>
            <input id="password" type="password" autoComplete="new-password" className={`input ${errors.password ? '!border-rose-400' : ''}`} placeholder="At least 8 characters" value={form.password} onChange={update('password')} />
            {fieldError('password')}
          </div>
          <div>
            <label htmlFor="confirm" className="label">Confirm password</label>
            <input id="confirm" type="password" autoComplete="new-password" className={`input ${errors.confirm ? '!border-rose-400' : ''}`} placeholder="Repeat password" value={form.confirm} onChange={update('confirm')} />
            {fieldError('confirm')}
          </div>
        </div>
        <button type="submit" className="btn-primary w-full" disabled={busy}>
          <UserPlus className="h-[18px] w-[18px]" /> {busy ? 'Creating account…' : 'Create account'}
        </button>
        <p className="text-center text-xs text-slate-400">By creating an account you agree to use EduSaathi for learning — your data stays in this app's database.</p>
      </form>
    </AuthLayout>
  );
}
