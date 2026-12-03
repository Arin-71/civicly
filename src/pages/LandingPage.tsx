import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  Camera,
  Activity,
  ShieldCheck,
  BarChart3,
  Clock,
  CheckCircle2,
  Sun,
  Moon,
  Layers,
} from 'lucide-react';
import { useApp } from '../data/store';
import { StatusBadge } from '../components/UI';

export const LandingPage: React.FC = () => {
  const { theme, toggleTheme, complaints } = useApp();
  const [previewTab, setPreviewTab] = useState<'citizen' | 'admin'>('citizen');

  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 dark:bg-[#090D16] dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-sm dark:border-slate-800/80 dark:bg-[#090D16]/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy-800 text-white dark:bg-emerald-500 dark:text-slate-950">
              <span className="text-xs font-bold">C</span>
            </div>
            <span className="text-sm font-semibold tracking-tight">Civicly</span>
          </Link>

          <nav className="hidden items-center gap-7 text-xs font-medium text-slate-600 md:flex dark:text-slate-400">
            <a href="#how-it-works" className="hover:text-slate-900 dark:hover:text-white">How it works</a>
            <a href="#features" className="hover:text-slate-900 dark:hover:text-white">Features</a>
            <a href="#impact" className="hover:text-slate-900 dark:hover:text-white">Impact</a>
            <a href="#testimonials" className="hover:text-slate-900 dark:hover:text-white">Testimonials</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <Link
              to="/admin"
              className="hidden rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 sm:inline-flex dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Admin Console
            </Link>
            <Link
              to="/citizen"
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-800 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-navy-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              Citizen Portal
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-900/10" />
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Civic operations platform for modern municipalities
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12] dark:text-white">
            Report local civic issues. Track every step to resolution.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Civicly connects residents directly with municipal departments. Submit geo-tagged
            reports in seconds, monitor live progress timelines, and give city teams structured
            triage workflows.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/citizen/report"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-800 px-5 py-2.5 text-xs font-medium text-white shadow-subtle hover:bg-navy-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              Report an Issue
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Explore Admin Dashboard
            </Link>
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
              <span className="ml-2 font-mono text-[11px] text-slate-400">
                app.civicly.gov/{previewTab}
              </span>
            </div>
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-slate-950">
              <button
                onClick={() => setPreviewTab('citizen')}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  previewTab === 'citizen'
                    ? 'bg-navy-800 text-white dark:bg-emerald-600'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                }`}
              >
                Citizen Tracking
              </button>
              <button
                onClick={() => setPreviewTab('admin')}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  previewTab === 'admin'
                    ? 'bg-navy-800 text-white dark:bg-emerald-600'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                }`}
              >
                Admin Triage
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {previewTab === 'citizen' ? (
              <div className="grid gap-4 md:grid-cols-3">
                {complaints.slice(0, 3).map((c) => (
                  <div
                    key={c.id}
                    className="rounded-lg border border-slate-200/90 p-4 dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-slate-500">
                        {c.id}
                      </span>
                      <StatusBadge status={c.status} />
                    </div>
                    <p className="mt-2 text-xs font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
                      {c.title}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-500">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{c.location.address}</span>
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 dark:border-slate-800">
                      <span>{c.department}</span>
                      <Link
                        to="/citizen/complaints"
                        className="font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                      >
                        Track →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-4">
                {[
                  { label: 'Active Queue', value: complaints.length - resolvedCount, sub: 'Across 6 wards' },
                  { label: 'Resolved Issues', value: resolvedCount, sub: 'Verified closed' },
                  { label: 'Avg. Resolution', value: '3.2 days', sub: '18% faster MoM' },
                  { label: 'SLA Compliance', value: '94.6%', sub: 'Public Works & Water' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-slate-200/90 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <p className="text-[11px] font-medium text-slate-500">{stat.label}</p>
                    <p className="mt-1 text-xl font-semibold tabular-nums text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-emerald-700 dark:text-emerald-400">
                      {stat.sub}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800 dark:bg-[#0D1320]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Workflow
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight">
              From street-level report to verified closure
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Pin & Document',
                desc: 'Select the issue category, attach field photos, and drop an exact location pin on the municipal map.',
              },
              {
                step: '02',
                title: 'Route & Dispatch',
                desc: 'Administrators triage incoming reports, assign responsible departments, and set SLA priorities.',
              },
              {
                step: '03',
                title: 'Track & Verify',
                desc: 'Citizens follow a transparent 5-stage audit timeline from initial intake through final resolution.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200/90 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#111827]"
              >
                <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {item.step}
                </span>
                <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Capabilities
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight">
            Built for clarity on both sides of city hall
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Camera, title: 'Structured Photo Evidence', desc: 'Multi-step intake captures crisp descriptions, visual attachments, and priority levels without friction.' },
            { icon: MapPin, title: 'Ward-Level Mapping', desc: 'Interactive municipal maps plot live issue clusters and allow one-click pin placement during reporting.' },
            { icon: Activity, title: '5-Stage Audit Timelines', desc: 'Every status transition is timestamped and attributed so residents never wonder what happened.' },
            { icon: ShieldCheck, title: 'Department Assignment', desc: 'Route complaints across Public Works, Sanitation, Water Supply, Electrical, and Drainage teams.' },
            { icon: BarChart3, title: 'Operational Analytics', desc: 'Real-time charts track volume trends, category distribution, and department resolution benchmarks.' },
            { icon: Layers, title: 'Internal Coordination Notes', desc: 'Municipal directors can log private crew notes alongside citizen-visible status updates.' },
          ].map((feat) => (
            <div
              key={feat.title}
              className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-subtle dark:border-slate-800 dark:bg-[#111827]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-navy-800 dark:border-slate-700 dark:bg-slate-800 dark:text-emerald-400">
                <feat.icon className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">{feat.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="impact"
        className="border-y border-slate-200/80 bg-navy-800 py-14 text-white dark:border-slate-800 dark:bg-[#0D1320]"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {[
            { value: '14,820+', label: 'Civic issues resolved', icon: CheckCircle2 },
            { value: '3.2 days', label: 'Median turnaround time', icon: Clock },
            { value: '6 Wards', label: 'Unified municipal coverage', icon: MapPin },
            { value: '94.6%', label: 'On-time SLA resolution', icon: BarChart3 },
          ].map((m) => (
            <div key={m.label} className="space-y-1">
              <m.icon className="mb-2 h-4 w-4 text-emerald-400" />
              <p className="text-2xl font-semibold tracking-tight tabular-nums">{m.value}</p>
              <p className="text-xs text-slate-300">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-xl font-semibold tracking-tight">Trusted by residents & city teams</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              quote:
                'I reported four dark streetlights on our neighborhood greenway and watched each stage update until the crew finished repairs four days later.',
              author: 'Aarav Mehta',
              role: 'Resident, Ward 2 Civic Center',
            },
            {
              quote:
                'Replacing email spreadsheets with Civicly cut our triage time in half. Department leads immediately see critical water and road tickets.',
              author: 'Priya Nair',
              role: 'Director of Municipal Operations',
            },
            {
              quote:
                'Having photo evidence paired with exact ward pins eliminates wasted dispatch trips for our drainage and road maintenance crews.',
              author: 'Rohan Verma',
              role: 'Field Operations Coordinator',
            },
          ].map((t) => (
            <div
              key={t.author}
              className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-subtle dark:border-slate-800 dark:bg-[#111827]"
            >
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                “{t.quote}”
              </p>
              <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">{t.author}</p>
                <p className="text-[11px] text-slate-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-white p-8 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#111827]">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Ready to experience the full workflow?
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Submit a live complaint in the Citizen Portal, then switch to the Admin Console to
              assign and resolve it.
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link
              to="/citizen"
              className="rounded-lg bg-navy-800 px-4 py-2 text-xs font-medium text-white hover:bg-navy-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              Open Citizen Portal
            </Link>
            <Link
              to="/admin"
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Open Admin Console
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 bg-white py-8 dark:border-slate-800 dark:bg-[#090D16]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-900 dark:text-white">Civicly</span>
            <span>• Smart Civic Issue Reporting & Management Platform</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/citizen" className="hover:text-slate-900 dark:hover:text-white">Citizen Portal</Link>
            <Link to="/citizen/report" className="hover:text-slate-900 dark:hover:text-white">Report Issue</Link>
            <Link to="/admin" className="hover:text-slate-900 dark:hover:text-white">Admin Console</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
