import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-100 text-brand-700">
          <Compass className="h-8 w-8" />
        </span>
        <div className="mt-4 font-display text-5xl font-bold text-slate-900">404</div>
        <h1 className="mt-1 font-display text-xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-1 max-w-sm text-sm text-slate-500">The page you were looking for does not exist or was moved.</p>
        <Link to="/dashboard" className="btn-primary mt-5">Back to dashboard</Link>
      </div>
    </div>
  );
}
