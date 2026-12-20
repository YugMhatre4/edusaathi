import { Link } from 'react-router-dom';
import { GraduationCap, Loader2 } from 'lucide-react';
import { initials } from '../api';

export function Logo({ to = '/', light = false, compact = false }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5 group">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-blue-500 text-white shadow-md shadow-brand-200">
        <GraduationCap className="h-5 w-5" />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className={`block font-display text-lg font-bold tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
            Edu<span className={light ? 'text-brand-200' : 'text-brand-600'}>Saathi</span>
          </span>
          <span className={`block text-[11px] font-semibold ${light ? 'text-white/70' : 'text-slate-500'}`}>Learn Smarter, Grow Faster</span>
        </span>
      )}
    </Link>
  );
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-sm text-slate-500">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, note, tone = 'brand' }) {
  const tones = {
    brand: 'bg-brand-100 text-brand-700',
    blue: 'bg-blue-100 text-blue-700',
    emerald: 'bg-emerald-100 text-emerald-700',
    amber: 'bg-amber-100 text-amber-700',
    rose: 'bg-rose-100 text-rose-700',
  };
  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</span>
        {Icon && (
          <span className={`grid h-9 w-9 place-items-center rounded-xl ${tones[tone] || tones.brand}`}>
            <Icon className="h-[18px] w-[18px]" />
          </span>
        )}
      </div>
      <div className="mt-2 font-display text-[26px] font-bold leading-none tracking-tight text-slate-900">{value}</div>
      {note && <div className="mt-1.5 text-xs text-slate-500">{note}</div>}
    </div>
  );
}

export function ProgressBar({ value = 0, className = '', tone = 'brand' }) {
  const tones = {
    brand: 'from-brand-600 to-blue-500',
    blue: 'from-blue-600 to-cyan-500',
    emerald: 'from-emerald-500 to-teal-400',
  };
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-slate-100 ${className}`}>
      <div
        className={`h-full rounded-full bg-gradient-to-r ${tones[tone] || tones.brand} transition-[width] duration-500`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function Loading({ label = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-sm font-semibold text-slate-500">
      <Loader2 className="h-5 w-5 animate-spin text-brand-600" /> {label}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-10 text-center">
      {Icon && <Icon className="mb-2 h-8 w-8 text-brand-400" />}
      <div className="font-display text-base font-bold text-slate-800">{title}</div>
      {children && <div className="mt-1 max-w-md text-sm text-slate-500">{children}</div>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Avatar({ name, color = 'violet', url, size = 'md' }) {
  const sizes = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-16 w-16 text-xl' };
  const colors = {
    violet: 'bg-brand-100 text-brand-700',
    blue: 'bg-blue-100 text-blue-700',
    indigo: 'bg-indigo-100 text-indigo-700',
    emerald: 'bg-emerald-100 text-emerald-700',
    rose: 'bg-rose-100 text-rose-700',
    amber: 'bg-amber-100 text-amber-700',
  };
  if (url) {
    return <img src={url} alt={name} className={`${sizes[size]} rounded-full object-cover border border-slate-200`} />;
  }
  return (
    <span className={`grid ${sizes[size]} shrink-0 place-items-center rounded-full font-bold ${colors[color] || colors.violet}`}>
      {initials(name)}
    </span>
  );
}

export function Pill({ children, tone = 'brand' }) {
  const tones = {
    brand: 'bg-brand-100 text-brand-700',
    blue: 'bg-blue-100 text-blue-700',
    emerald: 'bg-emerald-100 text-emerald-700',
    amber: 'bg-amber-100 text-amber-800',
    rose: 'bg-rose-100 text-rose-700',
    slate: 'bg-slate-100 text-slate-600',
  };
  return <span className={`pill ${tones[tone] || tones.brand}`}>{children}</span>;
}
