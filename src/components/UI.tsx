import React from 'react';
import {
  CheckCircle2,
  Info,
  AlertCircle,
  X,
  Inbox,
} from 'lucide-react';
import { IssueCategory, IssuePriority, IssueStatus } from '../data/types';
import { CATEGORY_META } from '../data/mockData';
import { useApp } from '../data/store';

export const StatusBadge: React.FC<{ status: IssueStatus }> = ({ status }) => {
  const styles: Record<IssueStatus, string> = {
    Submitted:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700',
    'Under Review':
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
    Assigned:
      'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/60',
    'In Progress':
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/60',
    Resolved:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
  };

  const dot: Record<IssueStatus, string> = {
    Submitted: 'bg-slate-400',
    'Under Review': 'bg-amber-500',
    Assigned: 'bg-blue-500',
    'In Progress': 'bg-indigo-500',
    Resolved: 'bg-emerald-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot[status]}`} />
      {status}
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: IssuePriority }> = ({ priority }) => {
  const styles: Record<IssuePriority, string> = {
    Low: 'text-slate-600 bg-slate-100 dark:text-slate-300 dark:bg-slate-800',
    Medium: 'text-sky-700 bg-sky-50 dark:text-sky-300 dark:bg-sky-950/60',
    High: 'text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/60',
    Critical: 'text-rose-700 bg-rose-50 dark:text-rose-300 dark:bg-rose-950/60',
  };

  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${styles[priority]}`}
    >
      {priority}
    </span>
  );
};

export const CategoryLabel: React.FC<{ category: IssueCategory }> = ({ category }) => (
  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
    {CATEGORY_META[category].label}
  </span>
);

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div
    className={`rounded-2xl border border-slate-200/80 bg-white shadow-subtle transition-shadow hover:shadow-card dark:border-slate-800 dark:bg-[#111827] ${className}`}
  >
    {children}
  </div>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900/40">
    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
      <Inbox className="h-5 w-5" />
    </div>
    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
    <p className="mt-1 max-w-sm text-xs text-slate-500 dark:text-slate-400">{description}</p>
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const SkeletonRows: React.FC<{ count?: number }> = ({ count = 4 }) => (
  <div className="divide-y divide-slate-200 dark:divide-slate-800">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="flex items-center justify-between gap-4 px-5 py-4 animate-pulse">
        <div className="space-y-2 flex-1">
          <div className="h-3.5 w-2/5 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-2.5 w-1/4 rounded bg-slate-100 dark:bg-slate-800/60" />
        </div>
        <div className="h-5 w-20 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-5 w-16 rounded bg-slate-100 dark:bg-slate-800/60" />
      </div>
    ))}
  </div>
);

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-fade-in flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-lg dark:border-slate-700 dark:bg-slate-900"
        >
          {t.type === 'success' && (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          )}
          {t.type === 'info' && (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-700 dark:text-slate-300" />
          )}
          {t.type === 'error' && (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{t.title}</p>
            {t.description && (
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.description}</p>
            )}
          </div>
          <button
            onClick={() => dismissToast(t.id)}
            className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso));

export const formatDateTime = (iso: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(iso));
