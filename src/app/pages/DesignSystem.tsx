import React, { useState } from 'react';
import {
  LayoutDashboard, Brain, Zap, Coins, Wrench, Bot,
  BookOpen, CheckCircle2, XCircle, TrendingUp, Users,
  Calculator, Code2, Cpu, ArrowUpRight, SlidersHorizontal,
  Calendar, ChevronRight, ChevronLeft, X, Menu, Star,
  AlertCircle, Info, Check, Palette, Type, Square, Layers,
  Component, Grid3X3, Paintbrush,
} from 'lucide-react';

// ─── Section wrapper ───────────────────────────────────────────
function Section({ id, title, subtitle, children }: {
  id: string; title: string; subtitle?: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="flex flex-col gap-6">
      <div className="border-b border-slate-200 pb-3">
        <h2 className="text-slate-900">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

// ─── Token card ────────────────────────────────────────────────
function TokenCard({ label, value, preview }: { label: string; value: string; preview?: React.ReactNode }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-3 flex items-center gap-3">
      {preview && <div className="shrink-0">{preview}</div>}
      <div className="min-w-0">
        <p className="text-xs text-slate-500 truncate">{label}</p>
        <p className="text-xs font-mono text-slate-700 truncate">{value}</p>
      </div>
    </div>
  );
}

// ─── Color swatch ──────────────────────────────────────────────
function Swatch({ color, name, hex, textColor = 'text-white' }: {
  color: string; name: string; hex: string; textColor?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5 min-w-0">
      <div
        className={`h-16 rounded-lg flex items-end p-2 ${textColor}`}
        style={{ background: color }}
      >
        <span className="text-xs font-mono opacity-80">{hex}</span>
      </div>
      <p className="text-xs text-slate-700 truncate">{name}</p>
    </div>
  );
}

// ─── Component demo card ───────────────────────────────────────
function DemoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <p className="text-xs text-slate-400 uppercase tracking-widest mb-4">{title}</p>
      {children}
    </div>
  );
}

// ─── Nav anchor ───────────────────────────────────────────────
const NAV_SECTIONS = [
  { id: 'colors',      label: 'Colors',      icon: Palette },
  { id: 'typography',  label: 'Typography',  icon: Type },
  { id: 'spacing',     label: 'Spacing',     icon: Square },
  { id: 'shadows',     label: 'Shadows',     icon: Layers },
  { id: 'buttons',     label: 'Buttons',     icon: Component },
  { id: 'kpicards',    label: 'KPI Cards',   icon: Grid3X3 },
  { id: 'badges',      label: 'Badges',      icon: Star },
  { id: 'inputs',      label: 'Inputs',      icon: SlidersHorizontal },
  { id: 'tables',      label: 'Tables',      icon: Layers },
  { id: 'charts',      label: 'Charts',      icon: TrendingUp },
  { id: 'navigation',  label: 'Navigation',  icon: LayoutDashboard },
  { id: 'icons',       label: 'Icons',       icon: Paintbrush },
];

// ─── Main component ────────────────────────────────────────────
export function DesignSystem() {
  const [activeSection, setActiveSection] = useState('colors');

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex gap-8 relative">

      {/* Sticky side nav */}
      <aside className="hidden xl:flex flex-col gap-1 w-44 shrink-0 sticky top-4 self-start">
        <p className="text-xs text-slate-400 uppercase tracking-widest px-2 mb-2">Sections</p>
        {NAV_SECTIONS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-left text-xs transition-colors ${
              activeSection === id
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            {label}
          </button>
        ))}
      </aside>

      {/* Content */}
      <div className="flex-1 min-w-0 flex flex-col gap-12 pb-16">

        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-white">AI Metrics Dashboard</h1>
              <p className="text-slate-400 text-sm">Design System · v1.0</p>
            </div>
          </div>
          <p className="text-slate-300 text-sm max-w-2xl">
            Complete visual language for the AI Metrics Dashboard. Covers color tokens,
            typography, spacing, component variants, and chart conventions used across all
            five modules: General Overview, AI Adoption, Productivity Gain, Token Consumption,
            and Tool Usage.
          </p>
          <div className="flex flex-wrap gap-2 mt-5">
            {['React 18', 'Tailwind CSS v4', 'Recharts', 'Lucide Icons', 'React Router'].map(tag => (
              <span key={tag} className="text-xs bg-white/10 text-white/80 px-3 py-1 rounded-full border border-white/20">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ── 1. COLORS ───────────────────────────────────────── */}
        <Section id="colors" title="Color System" subtitle="All palette values used across the application — from semantic tokens to AI-tool brand colors.">

          {/* Neutrals */}
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">Neutral Scale (Slate)</p>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {[
                { shade: '50',  hex: '#f8fafc' },
                { shade: '100', hex: '#f1f5f9' },
                { shade: '200', hex: '#e2e8f0' },
                { shade: '300', hex: '#cbd5e1' },
                { shade: '400', hex: '#94a3b8' },
                { shade: '500', hex: '#64748b' },
                { shade: '600', hex: '#475569' },
                { shade: '700', hex: '#334155' },
                { shade: '800', hex: '#1e293b' },
                { shade: '900', hex: '#0f172a' },
              ].map(({ shade, hex }) => (
                <div key={shade} className="flex flex-col gap-1">
                  <div
                    className="h-10 rounded-md"
                    style={{ background: hex }}
                  />
                  <p className="text-xs text-center text-slate-500">{shade}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Semantic brand */}
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">Semantic Colors</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Swatch color="#2563eb" name="Primary / Active" hex="#2563eb (blue-600)" />
              <Swatch color="#10b981" name="Success / Productivity" hex="#10b981 (emerald-500)" />
              <Swatch color="#d4183d" name="Destructive / Error" hex="#d4183d" />
              <Swatch color="#f59e0b" name="Warning / Tokens" hex="#f59e0b (amber-500)" />
            </div>
          </div>

          {/* Surface tokens */}
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">Surface Tokens (from theme.css)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <TokenCard label="--background" value="#ffffff" preview={<div className="w-8 h-8 rounded-md border border-slate-200 bg-white" />} />
              <TokenCard label="--card" value="#ffffff" preview={<div className="w-8 h-8 rounded-md border border-slate-200 bg-white" />} />
              <TokenCard label="--muted" value="#ececf0" preview={<div className="w-8 h-8 rounded-md" style={{ background: '#ececf0' }} />} />
              <TokenCard label="--accent" value="#e9ebef" preview={<div className="w-8 h-8 rounded-md" style={{ background: '#e9ebef' }} />} />
              <TokenCard label="--input-background" value="#f3f3f5" preview={<div className="w-8 h-8 rounded-md" style={{ background: '#f3f3f5' }} />} />
              <TokenCard label="--sidebar (dark)" value="slate-900 / #0f172a" preview={<div className="w-8 h-8 rounded-md bg-slate-900" />} />
              <TokenCard label="--primary" value="#030213" preview={<div className="w-8 h-8 rounded-md" style={{ background: '#030213' }} />} />
              <TokenCard label="--destructive" value="#d4183d" preview={<div className="w-8 h-8 rounded-md" style={{ background: '#d4183d' }} />} />
              <TokenCard label="--border" value="rgba(0,0,0,0.1)" preview={<div className="w-8 h-8 rounded-md border border-slate-200" />} />
            </div>
          </div>

          {/* AI Tool Colors */}
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">AI Tool Brand Colors (TOOL_COLORS)</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Swatch color="#6366f1" name="Cursor" hex="#6366f1 (indigo-500)" />
              <Swatch color="#f59e0b" name="Claude Code" hex="#f59e0b (amber-500)" textColor="text-slate-900" />
              <Swatch color="#10b981" name="GitHub Copilot" hex="#10b981 (emerald-500)" />
              <Swatch color="#3b82f6" name="ChatGPT" hex="#3b82f6 (blue-500)" />
            </div>
          </div>

          {/* Chart palette */}
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">Chart & Drill-Down Palette (COLORS array)</p>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {[
                '#3b82f6','#6366f1','#8b5cf6','#ec4899',
                '#f97316','#10b981','#0ea5e9','#f59e0b',
              ].map((c, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="h-10 rounded-md" style={{ background: c }} />
                  <p className="text-xs text-center text-slate-500 font-mono text-[10px]">{c}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Top consumers palette */}
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">Top Token Consumers Palette</p>
            <div className="grid grid-cols-5 gap-2">
              {['#f59e0b','#f97316','#ef4444','#ec4899','#8b5cf6'].map((c, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="h-10 rounded-md" style={{ background: c }} />
                  <p className="text-xs text-center text-slate-500 font-mono text-[10px]">{c}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Metric accent swatches */}
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">KPI Icon Accent Colors</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { bg: 'bg-blue-50',    icon: 'text-blue-600',   label: 'User Stories / General',    hex: 'blue-50 + blue-600' },
                { bg: 'bg-purple-50',  icon: 'text-purple-600', label: 'AI Adoption',               hex: 'purple-50 + purple-600' },
                { bg: 'bg-emerald-50', icon: 'text-emerald-600',label: 'Productivity Gain',         hex: 'emerald-50 + emerald-600' },
                { bg: 'bg-amber-50',   icon: 'text-amber-600',  label: 'Token Consumption',         hex: 'amber-50 + amber-600' },
              ].map(({ bg, icon, label, hex }) => (
                <div key={label} className="bg-white rounded-lg border border-slate-200 p-3 flex items-center gap-3">
                  <div className={`${bg} p-2.5 rounded-xl`}>
                    <Coins className={`${icon} w-5 h-5`} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-700">{label}</p>
                    <p className="text-xs font-mono text-slate-400">{hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trend line colors */}
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">Trend Chart Line Colors</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { color: '#8b5cf6', label: 'AI Adoption (%)',       key: 'adoptionRate' },
                { color: '#10b981', label: 'Productivity Gain (%)', key: 'productivityGain' },
                { color: '#f59e0b', label: 'Token Consumption (M)', key: 'totalTokensM' },
              ].map(({ color, label, key }) => (
                <div key={key} className="bg-white rounded-lg border border-slate-200 p-3 flex items-center gap-3">
                  <div className="w-8 h-1 rounded-full" style={{ background: color }} />
                  <div>
                    <p className="text-xs text-slate-700">{label}</p>
                    <p className="text-xs font-mono text-slate-400">{color}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* ── 2. TYPOGRAPHY ───────────────────────────────────── */}
        <Section id="typography" title="Typography" subtitle="Type scale defined in theme.css @layer base. Tailwind utility classes override these defaults.">

          <DemoCard title="Headings">
            <div className="flex flex-col gap-4 divide-y divide-slate-100">
              {[
                { tag: 'h1', size: 'text-2xl', weight: 'medium (500)', sample: 'AI Metrics Dashboard' },
                { tag: 'h2', size: 'text-xl',  weight: 'medium (500)', sample: 'Overall Trend' },
                { tag: 'h3', size: 'text-lg',  weight: 'medium (500)', sample: 'Stories by Tool' },
                { tag: 'h4', size: 'text-base',weight: 'medium (500)', sample: 'Section Heading' },
              ].map(({ tag, size, weight, sample }) => (
                <div key={tag} className="flex items-baseline gap-4 pt-3 first:pt-0">
                  <span className="text-xs font-mono text-slate-400 w-6 shrink-0">{tag}</span>
                  <div className="flex-1">
                    {tag === 'h1' && <h1 className="text-slate-900">{sample}</h1>}
                    {tag === 'h2' && <h2 className="text-slate-900">{sample}</h2>}
                    {tag === 'h3' && <h3 className="text-slate-900">{sample}</h3>}
                    {tag === 'h4' && <h4 className="text-slate-900">{sample}</h4>}
                  </div>
                  <span className="text-xs text-slate-400 shrink-0">{size} · {weight}</span>
                </div>
              ))}
            </div>
          </DemoCard>

          <DemoCard title="Body & UI Text">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-700">Body text · sm · slate-700</p>
                <span className="text-xs font-mono text-slate-400">text-sm / #334155</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">Subtitle / secondary · sm · slate-500</p>
                <span className="text-xs font-mono text-slate-400">text-sm / #64748b</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">Caption / filter label · xs · slate-500</p>
                <span className="text-xs font-mono text-slate-400">text-xs / #64748b</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400">Micro / chart tick / muted · xs · slate-400</p>
                <span className="text-xs font-mono text-slate-400">text-xs / #94a3b8</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500 uppercase tracking-widest">Section label · xs uppercase widest</p>
                <span className="text-xs font-mono text-slate-400">uppercase tracking-widest</span>
              </div>
            </div>
          </DemoCard>

          <DemoCard title="KPI Value Scale">
            <div className="flex items-end gap-6 flex-wrap">
              <div>
                <span className="text-3xl text-slate-900" style={{ fontWeight: 700 }}>83.2</span>
                <span className="text-sm text-slate-500 ml-1">%</span>
                <p className="text-xs text-slate-400 mt-1">KPI primary value · text-3xl bold</p>
              </div>
              <div>
                <span className="text-xl text-slate-800" style={{ fontWeight: 600 }}>1,204</span>
                <p className="text-xs text-slate-400 mt-1">Secondary metric · text-xl semibold</p>
              </div>
              <div>
                <span className="text-sm font-medium text-emerald-600">↑ 4.2%</span>
                <p className="text-xs text-slate-400 mt-1">Trend delta · sm emerald-600</p>
              </div>
              <div>
                <span className="text-sm font-medium text-red-500">↓ 1.8%</span>
                <p className="text-xs text-slate-400 mt-1">Negative trend · sm red-500</p>
              </div>
            </div>
          </DemoCard>

          <DemoCard title="Monospace (Formula / Code)">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-4 text-white">
              <p className="text-sm opacity-80 mb-1">Productivity Gain Formula</p>
              <p className="font-mono text-sm">
                Gain (%) = (Total Story Points − AI Effort Applied) / Total Story Points × 100
              </p>
              <p className="text-xs opacity-70 mt-1">font-mono text-sm inside gradient banner</p>
            </div>
          </DemoCard>
        </Section>

        {/* ── 3. SPACING ──────────────────────────────────────── */}
        <Section id="spacing" title="Spacing Scale" subtitle="Tailwind spacing tokens most used in the dashboard layout and components.">
          <DemoCard title="Common Spacing Values">
            <div className="flex flex-col gap-2">
              {[
                { token: '0.5 / 2px',  usage: 'Micro gaps (dot indicators)' },
                { token: '1 / 4px',    usage: 'gap-1, py-1, px-1' },
                { token: '1.5 / 6px',  usage: 'Filter icon gap, inline label gap' },
                { token: '2 / 8px',    usage: 'Table row padding, breadcrumb gap' },
                { token: '2.5 / 10px', usage: 'Table header py, filter chip px' },
                { token: '3 / 12px',   usage: 'gap-3, card icon padding (p-3)' },
                { token: '4 / 16px',   usage: 'grid gap-4, KPI grid gap, table cell px' },
                { token: '5 / 20px',   usage: 'Card padding (p-5), sidebar px-5 py-5' },
                { token: '6 / 24px',   usage: 'Main layout gap-6, section gap-6, lg:p-6' },
                { token: '8 / 32px',   usage: 'Design system header padding' },
              ].map(({ token, usage }) => (
                <div key={token} className="flex items-center gap-3">
                  <div
                    className="bg-blue-200 rounded shrink-0"
                    style={{ width: parseInt(token) * 4, height: 16, maxWidth: 96 }}
                  />
                  <span className="text-xs font-mono text-slate-600 w-20 shrink-0">{token}</span>
                  <span className="text-xs text-slate-500">{usage}</span>
                </div>
              ))}
            </div>
          </DemoCard>

          <DemoCard title="Layout Grid Patterns">
            <div className="flex flex-col gap-5">
              <div>
                <p className="text-xs text-slate-500 mb-2">KPI Cards — <span className="font-mono">grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4</span></p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {['User Stories', 'AI Adoption', 'Productivity', 'Tokens'].map(l => (
                    <div key={l} className="bg-slate-100 rounded-lg h-16 flex items-center justify-center text-xs text-slate-500">{l}</div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-2">Two-column charts — <span className="font-mono">grid-cols-1 xl:grid-cols-2 gap-6</span></p>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {['Drill-Down Chart', 'Top 5 Consumers'].map(l => (
                    <div key={l} className="bg-slate-100 rounded-lg h-12 flex items-center justify-center text-xs text-slate-500">{l}</div>
                  ))}
                </div>
              </div>
            </div>
          </DemoCard>
        </Section>

        {/* ── 4. SHADOWS ──────────────────────────────────────── */}
        <Section id="shadows" title="Shadows & Elevation" subtitle="Box-shadow tokens applied to cards and interactive elements.">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { name: 'shadow-sm',  cls: 'shadow-sm',  usage: 'Default card state — KPI Cards, chart wrappers, filter bar rows' },
              { name: 'shadow-md',  cls: 'shadow-md',  usage: 'Hover state on KPI Cards (hover:shadow-md)' },
              { name: 'shadow-lg',  cls: 'shadow-lg',  usage: 'Tooltips, mobile sidebar overlay' },
            ].map(({ name, cls, usage }) => (
              <div key={name} className="flex flex-col gap-3">
                <div className={`bg-white rounded-xl border border-slate-200 p-5 ${cls}`}>
                  <p className="text-sm font-mono text-slate-700">{name}</p>
                </div>
                <p className="text-xs text-slate-500">{usage}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 5. BUTTONS ──────────────────────────────────────── */}
        <Section id="buttons" title="Buttons & Interactive Controls" subtitle="All button and chip variants used across filter bar, breadcrumbs, and drill-down controls.">

          <DemoCard title="Filter Chips (Month Period)">
            <div className="flex gap-2 flex-wrap">
              <button className="text-xs px-3 py-1 rounded-full border bg-blue-600 text-white border-blue-600">
                All (active)
              </button>
              {['Oct 2025', 'Nov 2025', 'Dec 2025', 'Jan 2026'].map(m => (
                <button key={m} className="text-xs px-3 py-1 rounded-full border bg-white text-slate-600 border-slate-200 hover:border-blue-300 transition-colors">
                  {m}
                </button>
              ))}
              <button className="text-xs px-3 py-1 rounded-full border bg-blue-600 text-white border-blue-600">
                Feb 2026 (selected)
              </button>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              Active: bg-blue-600 text-white border-blue-600 · Inactive: bg-white text-slate-600 border-slate-200 hover:border-blue-300
            </p>
          </DemoCard>

          <DemoCard title="Drill-Down Controls">
            <div className="flex items-center gap-2 flex-wrap">
              <button className="inline-flex items-center gap-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-md transition-colors">
                <ChevronLeft className="w-3 h-3" /> Go up
              </button>
              <button className="text-xs text-blue-600 hover:underline">SVP</button>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <button className="text-xs text-blue-600 hover:underline truncate max-w-32">VP Name</button>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-xs text-slate-600 font-medium">Director</span>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              Back button: bg-slate-100 rounded-md · Breadcrumb links: text-blue-600 hover:underline · Current level: text-slate-600 font-medium
            </p>
          </DemoCard>

          <DemoCard title="Clear Filter Button">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 px-2 py-1 rounded-md hover:bg-red-50 transition-colors">
                <X className="w-3 h-3" /> Clear
              </button>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors
            </p>
          </DemoCard>

          <DemoCard title="Mobile Menu Toggle">
            <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-600">
              <Menu className="w-5 h-5" />
            </button>
            <p className="text-xs font-mono text-slate-400 mt-3">
              p-2 rounded-lg hover:bg-slate-100 text-slate-600 · lg:hidden
            </p>
          </DemoCard>
        </Section>

        {/* ── 6. KPI CARDS ────────────────────────────────────── */}
        <Section id="kpicards" title="KPI Cards" subtitle="The primary data-at-a-glance component. Used at the top of every module page.">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* With trend */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-500 uppercase tracking-wide">AI Adoption</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl text-slate-900" style={{ fontWeight: 700 }}>76.4</span>
                    <span className="text-sm text-slate-500">%</span>
                  </div>
                  <span className="text-xs text-slate-400">of stories using AI</span>
                </div>
                <div className="bg-purple-50 p-3 rounded-xl">
                  <Brain className="text-purple-600 w-5 h-5" />
                </div>
              </div>
              <div className="flex items-center gap-1.5 pt-1 border-t border-slate-100">
                <span className="text-xs font-semibold text-emerald-600">↑ 4.2%</span>
                <span className="text-xs text-slate-400">vs previous month</span>
              </div>
            </div>

            {/* Without trend */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-500 uppercase tracking-wide">Productivity Gain</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl text-slate-900" style={{ fontWeight: 700 }}>42.7</span>
                    <span className="text-sm text-slate-500">%</span>
                  </div>
                  <span className="text-xs text-slate-400">effort reduced with AI</span>
                </div>
                <div className="bg-emerald-50 p-3 rounded-xl">
                  <Zap className="text-emerald-600 w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Tokens */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-500 uppercase tracking-wide">Tokens Consumed</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl text-slate-900" style={{ fontWeight: 700 }}>12.4</span>
                    <span className="text-sm text-slate-500">M</span>
                  </div>
                  <span className="text-xs text-slate-400">total tokens</span>
                </div>
                <div className="bg-amber-50 p-3 rounded-xl">
                  <Coins className="text-amber-600 w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Total stories */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-500 uppercase tracking-wide">Total User Stories</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl text-slate-900" style={{ fontWeight: 700 }}>2,184</span>
                  </div>
                  <span className="text-xs text-slate-400">with AI adopted</span>
                </div>
                <div className="bg-blue-50 p-3 rounded-xl">
                  <BookOpen className="text-blue-600 w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">KPI Card Anatomy</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-slate-400 rounded-full" /><span className="text-slate-600">Title: <span className="font-mono">text-xs text-slate-500 uppercase tracking-wide</span></span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-slate-700 rounded-full" /><span className="text-slate-600">Value: <span className="font-mono">text-3xl text-slate-900 font-bold</span></span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-slate-300 rounded-full" /><span className="text-slate-600">Suffix: <span className="font-mono">text-sm text-slate-500</span></span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-slate-200 rounded-full" /><span className="text-slate-600">Subtitle: <span className="font-mono">text-xs text-slate-400</span></span></div>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-purple-400 rounded-full" /><span className="text-slate-600">Icon container: <span className="font-mono">{'{color}-50 p-3 rounded-xl'}</span></span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-emerald-400 rounded-full" /><span className="text-slate-600">Trend +: <span className="font-mono">text-emerald-600 ↑</span></span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-red-400 rounded-full" /><span className="text-slate-600">Trend −: <span className="font-mono">text-red-500 ↓</span></span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-200 rounded-full" /><span className="text-slate-600">Card: <span className="font-mono">rounded-xl border-slate-200 shadow-sm hover:shadow-md</span></span></div>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 7. BADGES ───────────────────────────────────────── */}
        <Section id="badges" title="Badges & Tags" subtitle="Pill and tag variants for tools, statuses, and hierarchy levels.">
          <DemoCard title="AI Tool Tags">
            <div className="flex flex-wrap gap-2">
              {[
                { tool: 'Cursor',         color: '#6366f1' },
                { tool: 'Claude Code',    color: '#f59e0b' },
                { tool: 'GitHub Copilot', color: '#10b981' },
                { tool: 'ChatGPT',        color: '#3b82f6' },
              ].map(({ tool, color }) => (
                <span
                  key={tool}
                  className="px-2 py-0.5 rounded text-xs font-medium"
                  style={{ background: `${color}20`, color }}
                >
                  {tool}
                </span>
              ))}
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              background: {'`${TOOL_COLOR}20`'} (20% opacity hex) · color: TOOL_COLOR · px-2 py-0.5 rounded text-xs font-medium
            </p>
          </DemoCard>

          <DemoCard title="Status Indicator">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                Data up to date
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              bg-emerald-50 text-emerald-700 border-emerald-200 rounded-full · pulse dot: bg-emerald-500 animate-pulse
            </p>
          </DemoCard>

          <DemoCard title="Month Active Chips (in Filter Bar)">
            <div className="flex items-center gap-1 flex-wrap">
              {['Oct 2025', 'Jan 2026', 'Mar 2026'].map(m => (
                <span key={m} className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                  {m}
                </span>
              ))}
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              bg-blue-100 text-blue-700 rounded-full · appears when months are actively selected
            </p>
          </DemoCard>

          <DemoCard title="Rank Badges (Top Consumers)">
            <div className="flex items-center gap-3">
              {['#f59e0b','#f97316','#ef4444','#ec4899','#8b5cf6'].map((c, i) => (
                <span
                  key={i}
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold text-white"
                  style={{ background: c }}
                >
                  {i + 1}
                </span>
              ))}
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              w-6 h-6 rounded-full text-white font-bold · gradient: amber → orange → red → pink → violet
            </p>
          </DemoCard>

          <DemoCard title="Productivity Gain Inline Badge">
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
              <span className="w-2 h-2 bg-emerald-400 rounded-full" />
              42.7%
            </span>
            <p className="text-xs font-mono text-slate-400 mt-3">
              text-emerald-600 font-semibold · dot: bg-emerald-400 w-2 h-2 rounded-full
            </p>
          </DemoCard>
        </Section>

        {/* ── 8. INPUTS ───────────────────────────────────────── */}
        <Section id="inputs" title="Inputs & Selects" subtitle="Form controls used in the filter bar hierarchy dropdowns.">
          <DemoCard title="Hierarchy Select Dropdowns">
            <div className="flex flex-wrap gap-2">
              {['— SVP (All) —', '— VP (All) —', '— Director (All) —', '— Sr. Manager (All) —'].map(p => (
                <select
                  key={p}
                  className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
                >
                  <option>{p}</option>
                </select>
              ))}
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              text-xs border-slate-200 rounded-lg px-2.5 py-1.5 bg-white text-slate-700 · focus: ring-1 ring-blue-400
            </p>
          </DemoCard>
        </Section>

        {/* ── 9. TABLES ───────────────────────────────────────── */}
        <Section id="tables" title="Tables" subtitle="Standard data table used in adoption, productivity, token, and tool pages.">
          <DemoCard title="Data Table — Full Pattern">
            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs">
                  <tr>
                    <th className="text-left px-4 py-2.5">Tool</th>
                    <th className="text-right px-4 py-2.5">Stories</th>
                    <th className="text-right px-4 py-2.5">Tokens (M)</th>
                    <th className="text-right px-4 py-2.5">Productivity Gain</th>
                    <th className="text-right px-4 py-2.5">Active Devs</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { tool: 'Cursor',         color: '#6366f1', stories: 412, tokens: 4.2, gain: 45.3, devs: 18 },
                    { tool: 'Claude Code',    color: '#f59e0b', stories: 388, tokens: 6.8, gain: 51.7, devs: 21 },
                    { tool: 'GitHub Copilot', color: '#10b981', stories: 294, tokens: 2.1, gain: 38.9, devs: 15 },
                    { tool: 'ChatGPT',        color: '#3b82f6', stories: 276, tokens: 3.5, gain: 43.1, devs: 19 },
                  ].map(row => (
                    <tr key={row.tool} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full" style={{ background: row.color }} />
                          <span className="font-medium text-slate-800">{row.tool}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right text-slate-700">{row.stories}</td>
                      <td className="px-4 py-3 text-right text-slate-700">{row.tokens}</td>
                      <td className="px-4 py-3 text-right">
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                          <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                          {row.gain}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right text-slate-700">{row.devs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 text-xs text-slate-500">
              <span>Header: <span className="font-mono">bg-slate-50 text-slate-500 text-xs px-4 py-2.5</span></span>
              <span>Row divider: <span className="font-mono">border-t border-slate-100</span></span>
              <span>Row hover: <span className="font-mono">hover:bg-slate-50 transition-colors</span></span>
              <span>Cell: <span className="font-mono">px-4 py-3 text-sm</span></span>
            </div>
          </DemoCard>
        </Section>

        {/* ── 10. CHARTS ──────────────────────────────────────── */}
        <Section id="charts" title="Chart Containers & Conventions" subtitle="Recharts-based components wrapped in consistent white panels. Chart props and styling rules.">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DemoCard title="Chart Panel Anatomy">
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <h2 className="text-slate-800 mb-1">Chart Title (h2)</h2>
                <p className="text-xs text-slate-400 mb-4">Subtitle / description · text-xs text-slate-400</p>
                <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center text-xs text-slate-400 border border-dashed border-slate-200">
                  Recharts ResponsiveContainer
                </div>
              </div>
              <p className="text-xs font-mono text-slate-400 mt-3">
                bg-white rounded-xl border-slate-200 p-5 shadow-sm
              </p>
            </DemoCard>

            <DemoCard title="Tooltip Style">
              <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-lg text-sm w-fit">
                <p className="font-semibold text-slate-800 mb-1">VP Engineering North</p>
                <p className="text-slate-600">Adoption: <span className="font-bold text-slate-900">78.4%</span></p>
                <p className="text-slate-400 text-xs mt-1">124 stories · 97 with AI</p>
                <p className="text-blue-500 text-xs mt-1">Click to view Directors →</p>
              </div>
              <p className="text-xs font-mono text-slate-400 mt-3">
                bg-white border-slate-200 rounded-lg p-3 shadow-lg text-sm
              </p>
            </DemoCard>
          </div>

          <DemoCard title="Recharts Global Config">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {[
                { prop: 'CartesianGrid', value: 'strokeDasharray="3 3" stroke="#f1f5f9"' },
                { prop: 'XAxis tick', value: 'fontSize: 11, fill: #94a3b8' },
                { prop: 'YAxis tick', value: 'fontSize: 11, fill: #94a3b8' },
                { prop: 'Axis lines', value: 'axisLine={false} tickLine={false}' },
                { prop: 'Line strokeWidth', value: '2.5' },
                { prop: 'dot', value: 'r: 4, fill: color, strokeWidth: 0' },
                { prop: 'activeDot', value: 'r: 6' },
                { prop: 'Bar radius (H)', value: '[0, 6, 6, 0]' },
                { prop: 'Bar radius (V)', value: '[6, 6, 0, 0]' },
                { prop: 'Tooltip fontSize', value: '12px, borderRadius: 8' },
                { prop: 'Legend wrapperStyle', value: 'fontSize: 12, paddingTop: 8' },
                { prop: 'Tooltip cursor', value: 'fill: #f8fafc' },
              ].map(({ prop, value }) => (
                <div key={prop} className="bg-slate-50 rounded-lg p-2.5">
                  <p className="text-slate-500">{prop}</p>
                  <p className="font-mono text-slate-700">{value}</p>
                </div>
              ))}
            </div>
          </DemoCard>

          <DemoCard title="Drill-Down Bar Chart — Breadcrumb & Level Patterns">
            <div className="flex flex-col gap-4">
              {[
                { level: 'SVP',          arrow: 'Initial level (initialLevel="svp")' },
                { level: 'VP',           arrow: 'After clicking an SVP bar' },
                { level: 'Director',     arrow: 'After clicking a VP bar' },
                { level: 'Sr. Manager',  arrow: 'After clicking a Director bar' },
              ].map(({ level, arrow }, i) => (
                <div key={level} className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-xs">
                    {Array.from({ length: i + 1 }, (_, j) => (
                      <React.Fragment key={j}>
                        {j > 0 && <ChevronRight className="w-3 h-3 text-slate-400" />}
                        <span className={j < i ? 'text-blue-600' : 'text-slate-600 font-medium'}>
                          {['SVP','VP','Director','Sr. Manager'][j]}
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">← {arrow}</span>
                </div>
              ))}
            </div>
          </DemoCard>
        </Section>

        {/* ── 11. NAVIGATION ──────────────────────────────────── */}
        <Section id="navigation" title="Navigation & Layout" subtitle="Sidebar, header, filter bar, and page structure patterns.">

          <DemoCard title="Sidebar Navigation Items">
            <div className="bg-slate-900 rounded-xl p-3 w-56 flex flex-col gap-1">
              <p className="text-slate-500 text-xs uppercase tracking-widest px-3 mb-2">Modules</p>
              {[
                { label: 'General Overview', icon: LayoutDashboard, active: true },
                { label: 'AI Adoption',      icon: Brain,           active: false },
                { label: 'Productivity Gain',icon: Zap,             active: false },
                { label: 'Token Consumption',icon: Coins,           active: false },
                { label: 'Tool Usage',       icon: Wrench,          active: false },
              ].map(({ label, icon: Icon, active }) => (
                <div
                  key={label}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm ${
                    active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  } cursor-pointer transition-all`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="flex-1">{label}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 text-xs text-slate-500 space-y-1">
              <p>Active: <span className="font-mono">bg-blue-600 text-white</span></p>
              <p>Inactive: <span className="font-mono">text-slate-400 hover:bg-slate-800 hover:text-white</span></p>
              <p>Container: <span className="font-mono">bg-slate-900 w-64</span></p>
            </div>
          </DemoCard>

          <DemoCard title="Brand / Logo Block">
            <div className="bg-slate-900 rounded-xl p-5 w-64">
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
            <p className="text-xs font-mono text-slate-400 mt-3">
              Icon: w-9 h-9 bg-blue-600 rounded-xl · Name: text-white text-sm font-bold · Sub: text-slate-400 text-xs
            </p>
          </DemoCard>

          <DemoCard title="Header Bar">
            <div className="bg-white border border-slate-200 rounded-lg px-4 py-3 flex items-center gap-3">
              <div>
                <h1 className="text-slate-900">AI Metrics Dashboard</h1>
                <p className="text-xs text-slate-500">Cursor · Claude Code · GitHub Copilot · ChatGPT</p>
              </div>
              <div className="ml-auto">
                <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  Data up to date
                </span>
              </div>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              bg-white border-b border-slate-200 px-4 lg:px-6 py-3 · h1: text-slate-900
            </p>
          </DemoCard>

          <DemoCard title="Filter Bar Layout">
            <div className="bg-white border border-slate-200 rounded-lg px-4 py-3 flex flex-col gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 text-slate-500">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-medium">Period:</span>
                </div>
                <button className="text-xs px-3 py-1 rounded-full border bg-blue-600 text-white border-blue-600">All</button>
                {['Oct 2025','Nov 2025','Dec 2025'].map(m => (
                  <button key={m} className="text-xs px-3 py-1 rounded-full border bg-white text-slate-600 border-slate-200">{m}</button>
                ))}
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 text-slate-500">
                  <SlidersHorizontal className="w-4 h-4" />
                  <span className="text-xs font-medium">Hierarchy:</span>
                </div>
                {['— SVP (All) —','— VP (All) —','— Director (All) —'].map(p => (
                  <select key={p} className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white text-slate-700">
                    <option>{p}</option>
                  </select>
                ))}
              </div>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              Two rows: Period chips + Hierarchy selects · bg-white border-b border-slate-200 px-6 py-3
            </p>
          </DemoCard>

          <DemoCard title="Formula Banner">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-4 text-white">
              <div className="flex items-start gap-3">
                <Calculator className="w-5 h-5 mt-0.5 shrink-0 opacity-80" />
                <div>
                  <p className="text-sm opacity-80 mb-1">Productivity Gain Formula</p>
                  <p className="font-mono text-sm">
                    Gain (%) = (Total SP − AI Effort) / Total SP × 100
                  </p>
                  <p className="text-xs opacity-70 mt-1">Represents effort saved by using AI tools</p>
                </div>
              </div>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-4 text-white · used in Productivity page
            </p>
          </DemoCard>

          <DemoCard title="Sidebar Footer">
            <div className="bg-slate-900 rounded-xl p-4 w-64">
              <p className="text-slate-500 text-xs">Data: Oct 2025 – Apr 2026</p>
              <p className="text-slate-600 text-xs mt-0.5">48 developers · 2 SVPs</p>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              border-t border-slate-700/50 px-5 py-4 · text-slate-500 text-xs / text-slate-600 text-xs
            </p>
          </DemoCard>
        </Section>

        {/* ── 12. ICONS ───────────────────────────────────────── */}
        <Section id="icons" title="Iconography" subtitle="All Lucide React icons in use, with their semantic role in the application.">
          <DemoCard title="Icon Reference — Lucide React">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {[
                { icon: LayoutDashboard, name: 'LayoutDashboard',  role: 'General Overview nav' },
                { icon: Brain,           name: 'Brain',            role: 'AI Adoption nav / KPI' },
                { icon: Zap,             name: 'Zap',              role: 'Productivity nav / KPI' },
                { icon: Coins,           name: 'Coins',            role: 'Token Consumption nav / KPI' },
                { icon: Wrench,          name: 'Wrench',           role: 'Tool Usage nav' },
                { icon: Bot,             name: 'Bot',              role: 'Sidebar brand logo' },
                { icon: BookOpen,        name: 'BookOpen',         role: 'Total User Stories KPI' },
                { icon: CheckCircle2,    name: 'CheckCircle2',     role: 'Stories with AI KPI' },
                { icon: XCircle,         name: 'XCircle',          role: 'Stories without AI KPI' },
                { icon: TrendingUp,      name: 'TrendingUp',       role: 'Trend KPI / Stories w/tokens' },
                { icon: Users,           name: 'Users',            role: 'Active Developers KPI' },
                { icon: Calculator,      name: 'Calculator',       role: 'Formula banner / AI Effort' },
                { icon: Code2,           name: 'Code2',            role: 'Top Tool KPI' },
                { icon: Cpu,             name: 'Cpu',              role: 'Highest Token Usage KPI' },
                { icon: ArrowUpRight,    name: 'ArrowUpRight',     role: 'Total Story Points KPI' },
                { icon: SlidersHorizontal,name:'SlidersHorizontal',role: 'Hierarchy filter label' },
                { icon: Calendar,        name: 'Calendar',         role: 'Period filter label' },
                { icon: ChevronRight,    name: 'ChevronRight',     role: 'Breadcrumb separator' },
                { icon: ChevronLeft,     name: 'ChevronLeft',      role: 'Drill-up button' },
                { icon: X,               name: 'X',                role: 'Clear filters button' },
                { icon: Menu,            name: 'Menu',             role: 'Mobile sidebar toggle' },
                { icon: Star,            name: 'Star',             role: 'Design system nav' },
              ].map(({ icon: Icon, name, role }) => (
                <div key={name} className="flex items-center gap-2 bg-slate-50 rounded-lg p-2.5">
                  <Icon className="w-4 h-4 text-slate-600 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-slate-700 truncate">{name}</p>
                    <p className="text-xs text-slate-400 truncate">{role}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs font-mono text-slate-400 mt-3">
              Standard size: w-4 h-4 (nav, filter, breadcrumb) · w-5 h-5 (KPI icon, header) · w-3.5 h-3.5 (breadcrumb arrow) · w-3 h-3 (small controls)
            </p>
          </DemoCard>
        </Section>

        {/* Radius reference */}
        <Section id="radius" title="Border Radius" subtitle="Radius tokens applied across card, input, pill, and icon container components.">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'rounded-sm',   px: '4px',  cls: 'rounded-sm',   usage: 'Tiny elements' },
              { name: 'rounded-md',   px: '6px',  cls: 'rounded-md',   usage: 'Back button' },
              { name: 'rounded-lg',   px: '8px',  cls: 'rounded-lg',   usage: 'Selects, tokens table' },
              { name: 'rounded-xl',   px: '12px', cls: 'rounded-xl',   usage: 'KPI cards, chart panels, icon bg (p-3), sidebar' },
              { name: 'rounded-2xl',  px: '16px', cls: 'rounded-2xl',  usage: 'DS header banner' },
              { name: 'rounded-full', px: '999px', cls: 'rounded-full', usage: 'Filter chips, status pill, rank badge, dot' },
            ].map(({ name, px, cls, usage }) => (
              <div key={name} className="flex flex-col gap-2">
                <div className={`bg-blue-100 border-2 border-blue-300 h-16 ${cls}`} />
                <p className="text-xs font-mono text-slate-700">{name}</p>
                <p className="text-xs text-slate-400">{px} · {usage}</p>
              </div>
            ))}
          </div>
        </Section>

      </div>
    </div>
  );
}
