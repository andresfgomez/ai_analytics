import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router';
import {
  LayoutDashboard, Brain, Zap, Coins, Wrench,
  Menu, X, ChevronRight, Bot, FileJson
} from 'lucide-react';
import { FilterBar } from './FilterBar';

const NAV = [
  { to: '/',            label: 'General Overview',      icon: LayoutDashboard, end: true },
  { to: '/adoption',    label: 'AI Adoption',           icon: Brain },
  { to: '/productivity',label: 'Productivity Gain',     icon: Zap },
  { to: '/tokens',      label: 'Token Consumption',     icon: Coins },
  { to: '/tools',       label: 'Tool Usage',            icon: Wrench },
];

const NAV_TOOLS = [
  { to: '/api-contracts', label: 'API Contracts',       icon: FileJson },
];

const ACTIVE_CLS   = 'bg-blue-600 text-white';
const INACTIVE_CLS = 'text-slate-400 hover:bg-slate-800 hover:text-white';

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white text-sm leading-tight" style={{ fontWeight: 700 }}>AI Metrics</p>
            <p className="text-slate-400 text-xs leading-tight">Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="text-slate-500 text-xs uppercase tracking-widest px-3 mb-3">Modules</p>
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm ${isActive ? ACTIVE_CLS : INACTIVE_CLS}`
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="flex-1">{label}</span>
            <ChevronRight className="w-3.5 h-3.5 opacity-0 group-[.active]:opacity-100" />
          </NavLink>
        ))}

        <p className="text-slate-500 text-xs uppercase tracking-widest px-3 mb-3 mt-5">Developer</p>
        {NAV_TOOLS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm ${isActive ? ACTIVE_CLS : INACTIVE_CLS}`
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="flex-1">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer info */}
      <div className="px-5 py-4 border-t border-slate-700/50">
        <p className="text-slate-500 text-xs">Data: Oct 2025 – Apr 2026</p>
        <p className="text-slate-600 text-xs mt-0.5">48 developers · 2 SVPs</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-slate-900 z-50">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top header */}
        <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3 flex items-center gap-3 shrink-0">
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-slate-900">AI Metrics Dashboard</h1>
            <p className="text-xs text-slate-500">Cursor · Claude Code · GitHub Copilot · ChatGPT</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Data up to date
            </span>
          </div>
        </header>

        {/* Filter bar */}
        <FilterBar />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}