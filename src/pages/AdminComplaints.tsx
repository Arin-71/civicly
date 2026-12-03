import React, { useMemo, useState } from 'react';
import { Search, CheckCircle2, SlidersHorizontal } from 'lucide-react';
import { Layout } from '../components/Layout';
import { Card, EmptyState, SkeletonRows } from '../components/UI';
import { ComplaintDetailModal } from '../components/ComplaintDetailModal';
import { DEPARTMENTS, STATUS_ORDER } from '../data/mockData';
import { Department, IssuePriority, IssueStatus } from '../data/types';
import { useApp } from '../data/store';

export const AdminComplaints: React.FC = () => {
  const {
    complaints,
    isLoading,
    globalSearch,
    setGlobalSearch,
    updateComplaintStatus,
    assignDepartment,
    updatePriority,
  } = useApp();

  const [statusFilter, setStatusFilter] = useState<'All' | IssueStatus>('All');
  const [priorityFilter, setPriorityFilter] = useState<'All' | IssuePriority>('All');
  const [deptFilter, setDeptFilter] = useState<'All' | Department>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return complaints.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (priorityFilter !== 'All' && c.priority !== priorityFilter) return false;
      if (deptFilter !== 'All' && c.department !== deptFilter) return false;
      if (!q) return true;
      return (
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.reporterName.toLowerCase().includes(q) ||
        c.location.address.toLowerCase().includes(q)
      );
    });
  }, [complaints, globalSearch, statusFilter, priorityFilter, deptFilter]);

  return (
    <Layout
      role="admin"
      title="Complaint Management"
      subtitle="Triage incoming reports, assign departments, update priorities, and log internal notes."
    >
      <Card className="mb-5 p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search ID, title, citizen, or address..."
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
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as 'All' | IssuePriority)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="All">All Priorities</option>
            {(['Low', 'Medium', 'High', 'Critical'] as IssuePriority[]).map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value as 'All' | Department)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </Card>

      <Card className="overflow-hidden">
        {isLoading ? (
          <SkeletonRows count={6} />
        ) : filtered.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No complaints match these filters"
              description="Adjust your status, department, or search criteria to view tickets."
              action={
                <button
                  onClick={() => {
                    setStatusFilter('All');
                    setPriorityFilter('All');
                    setDeptFilter('All');
                    setGlobalSearch('');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Clear all filters
                </button>
              }
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900/50">
                <tr>
                  <th className="px-5 py-3">Complaint</th>
                  <th className="px-3 py-3">Department</th>
                  <th className="px-3 py-3">Priority</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                {filtered.map((c) => (
                  <tr
                    key={c.id}
                    className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/30"
                  >
                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => setSelectedId(c.id)}
                        className="text-left group"
                      >
                        <p className="font-medium text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-400">
                          {c.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          <span className="font-mono font-semibold">{c.id}</span> • {c.location.ward} •{' '}
                          {c.reporterName}
                        </p>
                      </button>
                    </td>
                    <td className="px-3 py-3.5">
                      <select
                        value={c.department}
                        onChange={(e) => assignDepartment(c.id, e.target.value as Department)}
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                      >
                        {DEPARTMENTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-3.5">
                      <select
                        value={c.priority}
                        onChange={(e) => updatePriority(c.id, e.target.value as IssuePriority)}
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                      >
                        {(['Low', 'Medium', 'High', 'Critical'] as IssuePriority[]).map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-3.5">
                      <select
                        value={c.status}
                        onChange={(e) =>
                          updateComplaintStatus(c.id, e.target.value as IssueStatus)
                        }
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-800 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      >
                        {STATUS_ORDER.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        {c.status !== 'Resolved' && (
                          <button
                            type="button"
                            onClick={() => updateComplaintStatus(c.id, 'Resolved')}
                            className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            Resolve
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedId(c.id)}
                          className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          Details
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <ComplaintDetailModal
        complaintId={selectedId}
        role="admin"
        onClose={() => setSelectedId(null)}
      />
    </Layout>
  );
};
