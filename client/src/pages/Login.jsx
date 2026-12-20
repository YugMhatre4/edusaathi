import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn, AlertCircle, UserRound, ShieldCheck } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const DEMO = {
  student: { email: 'demo@edusaathi.app', password: 'Demo@1234' },
  admin: { email: 'admin@edusaathi.app', password: 'Admin@1234' },
};

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }
    setBusy(true);
    try {
      const user = await login(email.trim(), password);
      showToast(`Welcome back, ${user.name.split(' ')[0]}!`);
      const from = location.state?.from;
      navigate(from || (user.role === 'admin' ? '/admin' : '/dashboard'), { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setBusy(false);
    }
  }

  function fillDemo(role) {
    setEmail(DEMO[role].email);
    setPassword(DEMO[role].password);
    setError('');
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to continue your learning journey on EduSaathi."
      footer={<>New to EduSaathi? <Link to="/register" className="link">Create an account</Link></>}
    >
      {error && (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm font-semibold text-rose-700" role="alert">
          <AlertCircle className="mt-0.5 h-[18px] w-[18px] shrink-0" /> {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="email" className="label">Email address</label>
          <input id="email" type="email" autoComplete="email" className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="password" className="label !mb-0">Password</label>
            <Link to="/forgot-password" className="text-xs font-bold text-brand-600 hover:underline">Forgot password?</Link>
          </div>
          <div className="relative">
            <input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" className="input pr-11" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-400 hover:text-slate-600">
              {show ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>
        <button type="submit" className="btn-primary w-full" disabled={busy}>
          <LogIn className="h-[18px] w-[18px]" /> {busy ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/70 p-4">
        <div className="text-xs font-extrabold uppercase tracking-wide text-brand-700">Demo accounts for testing</div>
        <div className="mt-2 space-y-2">
          <button type="button" onClick={() => fillDemo('student')} className="flex w-full items-center justify-between gap-2 rounded-xl border border-brand-200 bg-white px-3 py-2.5 text-left text-xs hover:border-brand-400">
            <span className="flex items-center gap-2 font-bold text-slate-700"><UserRound className="h-4 w-4 text-brand-600" /> Student: demo@edusaathi.app · Demo@1234</span>
            <span className="font-bold text-brand-600">Use →</span>
          </button>
          <button type="button" onClick={() => fillDemo('admin')} className="flex w-full items-center justify-between gap-2 rounded-xl border border-brand-200 bg-white px-3 py-2.5 text-left text-xs hover:border-brand-400">
            <span className="flex items-center gap-2 font-bold text-slate-700"><ShieldCheck className="h-4 w-4 text-blue-600" /> Admin: admin@edusaathi.app · Admin@1234</span>
            <span className="font-bold text-brand-600">Use →</span>
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}
