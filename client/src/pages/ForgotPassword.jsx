import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { api } from '../api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setBusy(true);
    try {
      const data = await api('/auth/forgot-password', { method: 'POST', body: { email: email.trim() }, auth: false });
      setMessage(data.message);
    } catch (err) {
      setError(err.message || 'Could not process the request.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email address and we will send you a link to reset your password."
      footer={<Link to="/login" className="link inline-flex items-center gap-1"><ArrowLeft className="h-4 w-4" /> Back to login</Link>}
    >
      {message && (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-sm font-semibold text-emerald-800" role="status">
          <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0" /> {message}
        </div>
      )}
      {error && (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm font-semibold text-rose-700" role="alert">
          <AlertCircle className="mt-0.5 h-[18px] w-[18px] shrink-0" /> {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="email" className="label">Email address</label>
          <input id="email" type="email" autoComplete="email" className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <button type="submit" className="btn-primary w-full" disabled={busy}>
          <KeyRound className="h-[18px] w-[18px]" /> {busy ? 'Sending…' : 'Send reset link'}
        </button>
        <p className="text-center text-xs text-slate-400">This is a demo interface: no email is actually sent. For the demo student, use Demo@1234 to log in.</p>
      </form>
    </AuthLayout>
  );
}
