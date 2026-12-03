import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  ClipboardList,
  BarChart3,
  ShieldCheck,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ArrowLeftRight,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../data/store';

interface LayoutProps {
  role: 'citizen' | 'admin';
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  role,
  title,
  subtitle,
  actions,
  children,
}) => {
  const { theme, toggleTheme, globalSearch, setGlobalSearch, resetDemoData } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navItems =
    role === 'citizen'
      ? [
          { to: '/citizen', label: 'Overview', icon: LayoutDashboard, end: true },
          { to: '/citizen/report', label: 'Report Issue', icon: PlusCircle, end: false },
          { to: '/citizen/complaints', label: 'My Complaints', icon: ClipboardList, end: false },
        ]
      : [
          { to: '/admin', label: 'Analytics Overview', icon: BarChart3, end: true },
          { to: '/admin/complaints', label: 'Complaint Management', icon: ShieldCheck, end: false },
        ];

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      navigate(role === 'citizen' ? '/citizen/complaints' : '/admin/complaints');
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-slate-200/80 px-5 dark:border-slate-800">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-navy-800 text-white shadow-subtle dark:bg-emerald-500 dark:text-slate-950">
              <span className="text-xs font-bold tracking-tight">C</span>
            </div>
            <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
              Civicly
            </span>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
              {role === 'citizen' ? 'Citizen' : 'Admin'}
            </span>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded p-1 text-slate-400 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="space-y-1.5 p-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all ${
                  isActive
                    ? 'bg-navy-800 text-white shadow-subtle dark:bg-emerald-600/15 dark:text-emerald-300 dark:ring-1 dark:ring-emerald-500/20'
                    : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200'
                }`
              }
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="space-y-2 border-t border-slate-200/80 p-3 dark:border-slate-800">
        <button
          onClick={() => {
            setMobileOpen(false);
            navigate(role === 'citizen' ? '/admin' : '/citizen');
          }}
          className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <span>Switch to {role === 'citizen' ? 'Admin Console' : 'Citizen Portal'}</span>
          <ArrowLeftRight className="h-3.5 w-3.5 text-slate-400" />
        </button>

        <button
          onClick={resetDemoData}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-[11px] font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3 w-3" />
          Reset demo data
        </button>

        <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            {role === 'citizen' ? 'AM' : 'PN'}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-900 dark:text-slate-100">
              {role === 'citizen' ? 'Aarav Mehta' : 'Priya Nair'}
            </p>
            <p className="truncate text-[11px] text-slate-500">
              {role === 'citizen' ? 'Ward 2 Resident' : 'Municipal Director'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F7F9FC] dark:bg-[#090D16]">
      <aside className="hidden w-60 shrink-0 border-r border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#0F1623] lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-50 w-64 bg-white shadow-xl dark:bg-[#0F1623]">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-xl sm:px-6 dark:border-slate-800 dark:bg-[#0F1623]/85">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="relative hidden w-72 sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search ID, street, or issue..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            {role === 'citizen' && (
              <Link
                to="/citizen/report"
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-navy-700 transition-colors dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                Report Issue
              </Link>
            )}
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-7 sm:px-6 lg:px-8 animate-fade-in">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
              )}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
};
