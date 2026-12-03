import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Building2, PlusCircle } from 'lucide-react';
import { Layout } from '../components/Layout';
import {
  Card,
  CategoryLabel,
  EmptyState,
  PriorityBadge,
  SkeletonRows,
  StatusBadge,
  formatDate,
} from '../components/UI';
import { ComplaintDetailModal } from '../components/ComplaintDetailModal';
import { CATEGORY_META, STATUS_ORDER } from '../data/mockData';
import { IssueCategory, IssueStatus } from '../data/types';
import { useApp } from '../data/store';

export const ComplaintTracking: React.FC = () => {
  const { complaints, isLoading, globalSearch, setGlobalSearch } = useApp();
  const [statusFilter, setStatusFilter] = useState<'All' | IssueStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | IssueCategory>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return complaints.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && c.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.location.address.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q)
      );
    });
  }, [complaints, globalSearch, statusFilter, categoryFilter]);

  return (
    <Layout
      role="citizen"
      title="Complaint Tracking"
      subtitle="Search, filter, and inspect the live audit timeline of every reported issue."
    >
      <Card className="mb-5 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Filter by ID, title, address, or department..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | IssueStatus)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="All">All Statuses</option>
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'All' | IssueCategory)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="All">All Categories</option>
            {(Object.keys(CATEGORY_META) as IssueCategory[]).map((k) => (
              <option key={k} value={k}>
                {CATEGORY_META[k].label}
              </option>
            ))}
          </select>
        </div>
      </Card>

      <Card className="overflow-hidden">
        {isLoading ? (
          <SkeletonRows count={5} />
        ) : filtered.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No matching complaints"
              description="Try clearing your search filters or submit a new civic issue report."
              action={
                <Link
                  to="/citizen/report"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-navy-800 px-3.5 py-2 text-xs font-medium text-white dark:bg-emerald-600"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  Report an Issue
                </Link>
              }
            />
          </div>
        ) : (
          <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
            {filtered.map((c) => {
              const stageIdx = STATUS_ORDER.indexOf(c.status);
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className="cursor-pointer p-5 transition-colors hover:bg-slate-50/90 dark:hover:bg-slate-800/40"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-slate-500">
                          {c.id}
                        </span>
                        <StatusBadge status={c.status} />
                        <PriorityBadge priority={c.priority} />
                        <CategoryLabel category={c.category} />
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {c.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          {c.location.address}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="h-3.5 w-3.5 text-slate-400" />
                          {c.department}
                        </span>
                      </div>
                    </div>
                    <div className="text-right text-[11px] text-slate-400 whitespace-nowrap">
                      <p>Submitted {formatDate(c.createdAt)}</p>
                      <p className="mt-1 font-medium text-emerald-700 dark:text-emerald-400">
                        View timeline →
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-5 gap-1.5">
                    {STATUS_ORDER.map((st, idx) => (
                      <div
                        key={st}
                        className={`h-1 rounded-full ${
                          idx <= stageIdx
                            ? 'bg-emerald-600 dark:bg-emerald-500'
                            : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <ComplaintDetailModal
        complaintId={selectedId}
        role="citizen"
        onClose={() => setSelectedId(null)}
      />
    </Layout>
  );
};
