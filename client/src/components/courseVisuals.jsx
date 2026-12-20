import { Code2, Sigma, Layers, Cpu, Database, Atom, BookOpen } from 'lucide-react';

export const COURSE_ICONS = { code: Code2, sigma: Sigma, layers: Layers, cpu: Cpu, database: Database, atom: Atom, book: BookOpen };

export const COURSE_COLORS = {
  blue: 'bg-blue-100 text-blue-600',
  violet: 'bg-violet-100 text-violet-600',
  indigo: 'bg-indigo-100 text-indigo-600',
  purple: 'bg-purple-100 text-purple-600',
  emerald: 'bg-emerald-100 text-emerald-600',
  sky: 'bg-sky-100 text-sky-600',
};

export function CourseIcon({ icon, color = 'violet', className = 'h-11 w-11' }) {
  const Icon = COURSE_ICONS[icon] || BookOpen;
  return (
    <span className={`grid shrink-0 place-items-center rounded-xl ${COURSE_COLORS[color] || COURSE_COLORS.violet} ${className}`}>
      <Icon className="h-5 w-5" />
    </span>
  );
}

export const LEVEL_TONE = { beginner: 'emerald', intermediate: 'amber', advanced: 'brand' };

export function levelLabel(level) {
  return level ? level.charAt(0).toUpperCase() + level.slice(1) : '';
}
