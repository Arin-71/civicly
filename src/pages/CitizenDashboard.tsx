import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  CheckCircle2,
  Clock,
  ArrowRight,
  PlusCircle,
  Activity,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import {
  Card,
  CategoryLabel,
  PriorityBadge,
  SkeletonRows,
  StatusBadge,
  formatDate,
  formatDateTime,
} from '../components/UI';
import { InteractiveMap } from '../components/InteractiveMap';
import { ComplaintDetailModal } from '../components/ComplaintDetailModal';
import { useApp } from '../data/store';
import { STATUS_ORDER } from '../data/mockData';

export const CitizenDashboard: React.FC = () => {
  const { complaints, isLoading } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const total = complaints.length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;
  const pending = total - resolved;
  const inProgress = complaints.filter((c) => c.status === 'In Progress').length;

  const recentActivity = complaints
    .flatMap((c) =>
      c.timeline.map((t) => ({ ...t, complaintId: c.id, complaintTitle: c.title }))
    )
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5);

  return (
    <Layout
      role="citizen"
      title="Welcome back, Aarav"
      subtitle="Track your submitted neighborhood reports and monitor municipal progress."
      actions={
        <Link
          to="/citizen/report"
          className="inline-flex items-center gap-1.5 rounded-lg bg-navy-800 px-3.5 py-2 text-xs font-medium text-white hover:bg-navy-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          New Complaint
        </Link>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Submitted', value: total, icon: FileText, tone: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
          { label: 'Resolved', value: resolved, icon: CheckCircle2, tone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400' },
          { label: 'Pending Action', value: pending, icon: Clock, tone: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400' },
          { label: 'In Progress', value: inProgress, icon: Activity, tone: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400' },
        ].map((kpi) => (
          <Card key={kpi.label} className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {kpi.label}
              </span>
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${kpi.tone}`}>
                <kpi.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-white">
              {kpi.value}
            </p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Neighborhood Issue Map
              </h2>
              <p className="text-xs text-slate-500">Click any pin to inspect complaint status.</p>
            </div>
            <Link
              to="/citizen/complaints"
              className="text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-400"
            >
              View all
            </Link>
          </div>
          <InteractiveMap
            complaints={complaints}
            onSelectComplaint={(c) => setSelectedId(c.id)}
            heightClass="h-64"
          />
        </Card>

        <Card className="flex flex-col justify-between p-5">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Status Overview
            </h2>
            <p className="text-xs text-slate-500">Distribution across workflow stages</p>
            <div className="mt-4 space-y-3">
              {STATUS_ORDER.map((status) => {
                const count = complaints.filter((c) => c.status === status).length;
                const pct = total ? Math.round((count / total) * 100) : 0;
                return (
                  <div key={status}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {status}
                      </span>
                      <span className="tabular-nums text-slate-500">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full ${
                          status === 'Resolved' ? 'bg-emerald-600' : 'bg-navy-800 dark:bg-slate-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-3.5 dark:border-slate-800">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Recent Complaints
            </h2>
            <Link
              to="/citizen/complaints"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              Manage all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {isLoading ? (
            <SkeletonRows count={4} />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900/50">
                  <tr>
                    <th className="px-5 py-2.5">Issue</th>
                    <th className="px-4 py-2.5">Status</th>
                    <th className="px-4 py-2.5">Priority</th>
                    <th className="px-4 py-2.5">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                  {complaints.slice(0, 5).map((c) => (
                    <tr
                      key={c.id}
                      onClick={() => setSelectedId(c.id)}
                      className="cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-5 py-3">
                        <p className="font-medium text-slate-900 dark:text-slate-100 line-clamp-1">
                          {c.title}
                        </p>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                          <span className="font-mono">{c.id}</span>
                          <span>•</span>
                          <CategoryLabel category={c.category} />
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={c.status} />
                      </td>
                      <td className="px-4 py-3">
                        <PriorityBadge priority={c.priority} />
                      </td>
                      <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                        {formatDate(c.updatedAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card className="p-5">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Activity</h2>
          <ol className="mt-4 space-y-4">
            {recentActivity.map((ev) => (
              <li
                key={ev.id}
                onClick={() => setSelectedId(ev.complaintId)}
                className="cursor-pointer rounded-lg p-2 -mx-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    {ev.complaintId}
                  </span>
                  <span className="text-slate-400">{formatDateTime(ev.timestamp)}</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-800 dark:text-slate-200">
                  {ev.status} — {ev.actor}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 line-clamp-2">{ev.note}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <ComplaintDetailModal
        complaintId={selectedId}
        role="citizen"
        onClose={() => setSelectedId(null)}
      />
    </Layout>
  );
};
