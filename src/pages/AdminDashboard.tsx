import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { Card, PriorityBadge, StatusBadge, formatDate } from '../components/UI';
import { InteractiveMap } from '../components/InteractiveMap';
import { ComplaintDetailModal } from '../components/ComplaintDetailModal';
import { CATEGORY_META, DEPARTMENTS } from '../data/mockData';
import { Department, IssueCategory } from '../data/types';
import { useApp } from '../data/store';

const VOLUME_TREND = [
  { week: 'Oct W3', reported: 14, resolved: 11 },
  { week: 'Oct W4', reported: 19, resolved: 16 },
  { week: 'Nov W1', reported: 16, resolved: 15 },
  { week: 'Nov W2', reported: 22, resolved: 19 },
  { week: 'Nov W3', reported: 18, resolved: 17 },
  { week: 'Nov W4', reported: 25, resolved: 21 },
];

export const AdminDashboard: React.FC = () => {
  const { complaints, theme } = useApp();
  const [deptFilter, setDeptFilter] = useState<'All' | Department>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const scoped = useMemo(
    () =>
      deptFilter === 'All'
        ? complaints
        : complaints.filter((c) => c.department === deptFilter),
    [complaints, deptFilter]
  );

  const total = scoped.length;
  const resolved = scoped.filter((c) => c.status === 'Resolved').length;
  const open = total - resolved;
  const criticalOpen = scoped.filter(
    (c) => (c.priority === 'Critical' || c.priority === 'High') && c.status !== 'Resolved'
  );

  const categoryData = useMemo(
    () =>
      (Object.keys(CATEGORY_META) as IssueCategory[]).map((k) => ({
        name: CATEGORY_META[k].label.split(' ')[0],
        count: scoped.filter((c) => c.category === k).length,
      })),
    [scoped]
  );

  const deptPerf = useMemo(
    () =>
      DEPARTMENTS.filter((d) => d !== 'Unassigned').map((dept) => {
        const items = complaints.filter((c) => c.department === dept);
        const done = items.filter((c) => c.status === 'Resolved').length;
        const rate = items.length ? Math.round((done / items.length) * 100) : 0;
        return { dept, total: items.length, resolved: done, rate };
      }),
    [complaints]
  );

  const gridStroke = theme === 'dark' ? '#1E293B' : '#E2E8F0';
  const tickFill = theme === 'dark' ? '#94A3B8' : '#64748B';

  return (
    <Layout
      role="admin"
      title="Municipal Operations Dashboard"
      subtitle="Monitor citywide civic intake, SLA velocity, and department performance."
      actions={
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value as 'All' | Department)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <option value="All">All Departments</option>
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Reported', value: total, sub: 'Active dataset', icon: Layers },
          { label: 'Open Complaints', value: open, sub: `${criticalOpen.length} high/critical`, icon: AlertTriangle },
          { label: 'Resolved Issues', value: resolved, sub: `${total ? Math.round((resolved / total) * 100) : 0}% closure rate`, icon: CheckCircle2 },
          { label: 'Avg. Resolution Time', value: '3.2d', sub: 'Target SLA: 4.0d', icon: Clock },
        ].map((kpi) => (
          <Card key={kpi.label} className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {kpi.label}
              </span>
              <kpi.icon className="h-4 w-4 text-slate-400" />
            </div>
            <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-white">
              {kpi.value}
            </p>
            <p className="mt-0.5 text-[11px] text-emerald-700 dark:text-emerald-400">{kpi.sub}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Intake vs. Resolution Trend
          </h2>
          <p className="text-xs text-slate-500">Weekly volume across all municipal wards</p>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={VOLUME_TREND} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: tickFill }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: tickFill }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    fontSize: 12,
                    borderColor: gridStroke,
                    backgroundColor: theme === 'dark' ? '#0F172A' : '#FFFFFF',
                  }}
                />
                <Area type="monotone" dataKey="reported" stroke="#0F172A" fill="#0F172A" fillOpacity={0.08} strokeWidth={2} />
                <Area type="monotone" dataKey="resolved" stroke="#059669" fill="#059669" fillOpacity={0.14} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Complaints by Category
          </h2>
          <p className="text-xs text-slate-500">Distribution of reported infrastructure issues</p>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: tickFill }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: tickFill }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    fontSize: 12,
                    borderColor: gridStroke,
                    backgroundColor: theme === 'dark' ? '#0F172A' : '#FFFFFF',
                  }}
                />
                <Bar dataKey="count" fill="#059669" radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Geographic Issue Distribution
              </h2>
              <p className="text-xs text-slate-500">Select a pin to triage or assign department</p>
            </div>
            <Link
              to="/admin/complaints"
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Open queue
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <InteractiveMap
            complaints={scoped}
            onSelectComplaint={(c) => setSelectedId(c.id)}
            heightClass="h-64"
          />
        </Card>

        <Card className="p-5">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Department Performance
          </h2>
          <p className="text-xs text-slate-500">Resolution rate by municipal unit</p>
          <div className="mt-4 space-y-3.5">
            {deptPerf.map((d) => (
              <div key={d.dept}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300 truncate pr-2">
                    {d.dept}
                  </span>
                  <span className="tabular-nums text-slate-500 shrink-0">
                    {d.resolved}/{d.total} ({d.rate}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-600"
                    style={{ width: `${d.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-6 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-3.5 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Priority & Recent Submissions
          </h2>
          <Link
            to="/admin/complaints"
            className="text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Manage all complaints →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900/50">
              <tr>
                <th className="px-5 py-2.5">Ticket</th>
                <th className="px-4 py-2.5">Department</th>
                <th className="px-4 py-2.5">Priority</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
              {scoped.slice(0, 5).map((c) => (
                <tr
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className="cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="px-5 py-3">
                    <p className="font-medium text-slate-900 dark:text-slate-100">{c.title}</p>
                    <p className="text-[11px] text-slate-500">
                      {c.id} • {c.location.ward}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{c.department}</td>
                  <td className="px-4 py-3">
                    <PriorityBadge priority={c.priority} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                    {formatDate(c.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <ComplaintDetailModal
        complaintId={selectedId}
        role="admin"
        onClose={() => setSelectedId(null)}
      />
    </Layout>
  );
};
