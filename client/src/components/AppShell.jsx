import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Bot,
  Route as RouteIcon,
  BookOpen,
  ClipboardCheck,
  BarChart3,
  User,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';
import { Logo, Avatar } from './ui';
import { useAuth } from '../context/AuthContext';

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tutor', label: 'AI Tutor', icon: Bot },
  { to: '/learning-path', label: 'Learning Path', icon: RouteIcon },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/quiz', label: 'Quiz & Assessment', icon: ClipboardCheck },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
];

const TITLES = {
  '/dashboard': 'Dashboard',
  '/tutor': 'AI Tutor',
  '/learning-path': 'Learning Path',
  '/courses': 'Courses',
  '/quiz': 'Quiz & Assessment',
  '/analytics': 'Progress Analytics',
  '/profile': 'Profile & Settings',
  '/admin': 'Admin Dashboard',
};

export default function AppShell() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const title =
    TITLES[location.pathname] ||
    (location.pathname.startsWith('/courses/') ? 'Course' : 'EduSaathi');

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const linkClass = ({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`;

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[262px_1fr]">
      {/* Mobile overlay */}
      {open && <button type="button" aria-label="Close navigation" className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden" onClick={() => setOpen(false)} />}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[262px] flex-col border-r border-slate-200 bg-white px-4 py-5 transition-transform duration-200 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-6 flex items-center justify-between px-1">
          <Logo to="/dashboard" />
          <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto thin-scroll" aria-label="Main navigation">
          <p className="px-3 pb-1 pt-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Learn</p>
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={linkClass} onClick={() => setOpen(false)}>
              <Icon className="h-[18px] w-[18px]" />
              {label}
            </NavLink>
          ))}
          <p className="px-3 pb-1 pt-5 text-[11px] font-bold uppercase tracking-wider text-slate-400">Account</p>
          <NavLink to="/profile" className={linkClass} onClick={() => setOpen(false)}>
            <User className="h-[18px] w-[18px]" />
            Profile &amp; Settings
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={linkClass} onClick={() => setOpen(false)}>
              <ShieldCheck className="h-[18px] w-[18px]" />
              Admin Dashboard
            </NavLink>
          )}
        </nav>

        <div className="mt-4 rounded-2xl bg-gradient-to-br from-brand-50 to-blue-50 p-3">
          <div className="flex items-center gap-2.5">
            <Avatar name={user?.name || 'Student'} color={user?.avatarColor} url={user?.avatarUrl} size="sm" />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-slate-800">{user?.name}</div>
              <div className="truncate text-[11px] font-semibold capitalize text-brand-600">{user?.role === 'admin' ? 'Administrator' : `${user?.level || 'beginner'} learner`}</div>
            </div>
          </div>
          <button type="button" onClick={handleLogout} className="btn-outline mt-3 w-full !h-9 text-xs">
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-3 border-b border-slate-200/80 bg-[#f6f5fd]/85 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="truncate font-display text-lg font-bold tracking-tight text-slate-900">{title}</div>
              <div className="hidden truncate text-xs text-slate-500 sm:block">Welcome back, {user?.name?.split(' ')[0]} — keep your streak alive.</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-brand-200 bg-white px-3 py-1.5 text-xs font-bold text-brand-700 sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5" /> SDG 4 · Quality Education
            </span>
            <NavLink to="/profile" aria-label="Open profile" className="rounded-full ring-2 ring-white hover:ring-brand-200 transition">
              <Avatar name={user?.name || 'Student'} color={user?.avatarColor} url={user?.avatarUrl} size="sm" />
            </NavLink>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="page-enter" key={location.pathname}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
