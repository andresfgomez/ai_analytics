import React, { useState } from 'react';
import {
  Database, Globe, Code2, Copy, Check, ChevronDown, ChevronRight,
  Table2, ArrowRightLeft, FileJson, Layers, Shield, Zap
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────
type TabId = 'schema' | 'endpoints' | 'typescript' | 'integration';
type SectionId = string;

// ─── Helpers ──────────────────────────────────────────────
function CodeBlock({ code, lang = 'sql' }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative group rounded-lg overflow-hidden border border-slate-200">
      <div className="flex items-center justify-between bg-slate-800 px-4 py-2">
        <span className="text-xs text-slate-400 font-mono">{lang}</span>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="bg-slate-900 text-slate-100 text-xs p-4 overflow-x-auto leading-relaxed font-mono whitespace-pre">
        {code}
      </pre>
    </div>
  );
}

function Section({
  id, title, children, defaultOpen = true
}: {
  id: SectionId; title: string; children: React.ReactNode; defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-3.5 bg-white hover:bg-slate-50 transition-colors"
      >
        <span className="text-sm font-medium text-slate-800">{title}</span>
        {open ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
      </button>
      {open && <div className="px-5 pb-5 pt-2 bg-white flex flex-col gap-4">{children}</div>}
    </div>
  );
}

function Badge({ color, children }: { color: string; children: React.ReactNode }) {
  const colors: Record<string, string> = {
    get:    'bg-blue-100 text-blue-700 border-blue-200',
    post:   'bg-emerald-100 text-emerald-700 border-emerald-200',
    put:    'bg-amber-100 text-amber-700 border-amber-200',
    delete: 'bg-red-100 text-red-700 border-red-200',
  };
  return (
    <span className={`text-xs font-mono px-2 py-0.5 rounded border ${colors[color] ?? 'bg-slate-100 text-slate-700 border-slate-200'}`}>
      {children}
    </span>
  );
}

function EndpointRow({
  method, path, description, params, response
}: {
  method: string; path: string; description: string;
  params?: string; response: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-4 py-3 bg-white hover:bg-slate-50 transition-colors text-left"
      >
        <Badge color={method.toLowerCase()}>{method}</Badge>
        <code className="text-xs text-slate-700 font-mono flex-1">{path}</code>
        <span className="text-xs text-slate-500 hidden sm:block">{description}</span>
        {open ? <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
      </button>
      {open && (
        <div className="border-t border-slate-100 p-4 bg-slate-50 flex flex-col gap-3">
          <p className="text-sm text-slate-600">{description}</p>
          {params && (
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1.5">Query Parameters</p>
              <CodeBlock code={params} lang="params" />
            </div>
          )}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1.5">Response (application/json)</p>
            <CodeBlock code={response} lang="json" />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Content ──────────────────────────────────────────────
const SQL_SCHEMA = `-- ══════════════════════════════════════════════════════════
-- AI Metrics Dashboard — PostgreSQL / Supabase Schema
-- Version: 1.0.0
-- ══════════════════════════════════════════════════════════

-- Enable UUID extension (Supabase has this by default)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── Organizational Hierarchy ─────────────────────────────

CREATE TABLE svps (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(255) NOT NULL,
  email       VARCHAR(255) UNIQUE NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE vps (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(255) NOT NULL,
  email       VARCHAR(255) UNIQUE NOT NULL,
  svp_id      UUID        NOT NULL REFERENCES svps(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE directors (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(255) NOT NULL,
  email       VARCHAR(255) UNIQUE NOT NULL,
  vp_id       UUID        NOT NULL REFERENCES vps(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE senior_managers (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(255) NOT NULL,
  email       VARCHAR(255) UNIQUE NOT NULL,
  director_id UUID        NOT NULL REFERENCES directors(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE developers (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(255) NOT NULL,
  email       VARCHAR(255) UNIQUE NOT NULL,
  sm_id       UUID        NOT NULL REFERENCES senior_managers(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

-- ── Sprints ──────────────────────────────────────────────

CREATE TABLE sprints (
  id             UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name           VARCHAR(100) NOT NULL,
  sprint_number  INTEGER     NOT NULL,
  period         CHAR(7)     NOT NULL,   -- format: 'YYYY-MM'
  start_date     DATE        NOT NULL,
  end_date       DATE        NOT NULL,
  sm_id          UUID        REFERENCES senior_managers(id),
  created_at     TIMESTAMPTZ DEFAULT now(),
  UNIQUE (sprint_number, sm_id)
);

-- ── User Stories ─────────────────────────────────────────

CREATE TYPE story_status AS ENUM ('in_progress', 'completed', 'cancelled');
CREATE TYPE ai_tool_name AS ENUM ('Cursor', 'Claude Code', 'GitHub Copilot', 'ChatGPT');
CREATE TYPE sp_value AS ENUM ('1','2','3','5','8','13');

CREATE TABLE user_stories (
  id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  title           VARCHAR(500) NOT NULL,
  story_points    INTEGER      NOT NULL CHECK (story_points IN (1,2,3,5,8,13)),
  developer_id    UUID         NOT NULL REFERENCES developers(id),
  sprint_id       UUID         NOT NULL REFERENCES sprints(id),
  status          story_status DEFAULT 'completed',
  completed_at    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ  DEFAULT now(),
  updated_at      TIMESTAMPTZ  DEFAULT now()
);

-- ── AI Usage (one record per story that used AI) ─────────

CREATE TABLE ai_usage (
  id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  user_story_id   UUID         UNIQUE NOT NULL REFERENCES user_stories(id) ON DELETE CASCADE,
  tool            ai_tool_name NOT NULL,
  tokens_consumed BIGINT       NOT NULL DEFAULT 0 CHECK (tokens_consumed >= 0),
  ai_effort_sp    DECIMAL(5,2) NOT NULL CHECK (ai_effort_sp >= 0),
  recorded_at     TIMESTAMPTZ  DEFAULT now()
);

-- ── Denormalized hierarchy view for fast filtering ───────

CREATE VIEW v_story_hierarchy AS
SELECT
  us.id              AS story_id,
  us.title,
  us.story_points,
  us.status,
  us.completed_at,
  sp.period          AS month,
  sp.sprint_number,
  au.tool            AS ai_tool,
  au.tokens_consumed,
  au.ai_effort_sp,
  CASE WHEN au.id IS NOT NULL THEN true ELSE false END AS ai_adopted,
  dev.id             AS developer_id,
  dev.name           AS developer_name,
  sm.id              AS sm_id,
  sm.name            AS sm_name,
  dir.id             AS director_id,
  dir.name           AS director_name,
  vp.id              AS vp_id,
  vp.name            AS vp_name,
  svp.id             AS svp_id,
  svp.name           AS svp_name
FROM user_stories us
JOIN sprints          sp  ON sp.id  = us.sprint_id
JOIN developers       dev ON dev.id = us.developer_id
JOIN senior_managers  sm  ON sm.id  = dev.sm_id
JOIN directors        dir ON dir.id = sm.director_id
JOIN vps              vp  ON vp.id  = dir.vp_id
JOIN svps             svp ON svp.id = vp.svp_id
LEFT JOIN ai_usage    au  ON au.user_story_id = us.id;

-- ── Indexes for performance ───────────────────────────────

CREATE INDEX idx_stories_developer ON user_stories(developer_id);
CREATE INDEX idx_stories_sprint    ON user_stories(sprint_id);
CREATE INDEX idx_sprints_period    ON sprints(period);
CREATE INDEX idx_ai_usage_story    ON ai_usage(user_story_id);
CREATE INDEX idx_ai_usage_tool     ON ai_usage(tool);
CREATE INDEX idx_dev_sm            ON developers(sm_id);
CREATE INDEX idx_sm_director       ON senior_managers(director_id);
CREATE INDEX idx_dir_vp            ON directors(vp_id);
CREATE INDEX idx_vp_svp            ON vps(svp_id);`;

const SQL_METRICS_FUNCTIONS = `-- ══════════════════════════════════════════════════════════
-- Aggregate Metrics Function (used by /api/v1/metrics/summary)
-- ══════════════════════════════════════════════════════════

CREATE OR REPLACE FUNCTION get_metrics_summary(
  p_months      TEXT[]   DEFAULT NULL,  -- e.g. ARRAY['2025-10','2025-11']
  p_svp_id      UUID     DEFAULT NULL,
  p_vp_id       UUID     DEFAULT NULL,
  p_director_id UUID     DEFAULT NULL,
  p_sm_id       UUID     DEFAULT NULL
)
RETURNS TABLE (
  total_stories       BIGINT,
  ai_adopted_stories  BIGINT,
  adoption_rate       NUMERIC,
  total_sp            BIGINT,
  total_ai_effort_sp  NUMERIC,
  productivity_gain   NUMERIC,
  total_tokens        BIGINT,
  total_tokens_m      NUMERIC
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    COUNT(*)::BIGINT                                              AS total_stories,
    COUNT(*) FILTER (WHERE ai_adopted)::BIGINT                   AS ai_adopted_stories,
    ROUND(
      100.0 * COUNT(*) FILTER (WHERE ai_adopted) / NULLIF(COUNT(*), 0), 2
    )                                                             AS adoption_rate,
    SUM(story_points)::BIGINT                                    AS total_sp,
    SUM(COALESCE(ai_effort_sp, story_points))                    AS total_ai_effort_sp,
    ROUND(
      100.0 * (SUM(story_points) - SUM(COALESCE(ai_effort_sp, story_points)))
        / NULLIF(SUM(story_points), 0), 2
    )                                                             AS productivity_gain,
    SUM(COALESCE(tokens_consumed, 0))::BIGINT                    AS total_tokens,
    ROUND(SUM(COALESCE(tokens_consumed, 0)) / 1000000.0, 4)     AS total_tokens_m
  FROM v_story_hierarchy
  WHERE (p_months      IS NULL OR month = ANY(p_months))
    AND (p_svp_id      IS NULL OR svp_id      = p_svp_id)
    AND (p_vp_id       IS NULL OR vp_id       = p_vp_id)
    AND (p_director_id IS NULL OR director_id = p_director_id)
    AND (p_sm_id       IS NULL OR sm_id       = p_sm_id);
END;
$$ LANGUAGE plpgsql STABLE;`;

const TS_INTERFACES = `// ══════════════════════════════════════════════════════════
// TypeScript Interfaces — AI Metrics Dashboard API Client
// ══════════════════════════════════════════════════════════

// ── Filter Parameters ────────────────────────────────────
export interface MetricsFilter {
  months?:      string[];   // ['2025-10', '2025-11']
  svpId?:       string;     // UUID
  vpId?:        string;
  directorId?:  string;
  smId?:        string;
}

// ── Organization Hierarchy ───────────────────────────────
export interface SVP        { id: string; name: string; email: string; }
export interface VP         { id: string; name: string; email: string; svpId: string; }
export interface Director   { id: string; name: string; email: string; vpId: string; }
export interface SeniorManager { id: string; name: string; email: string; directorId: string; }
export interface Developer  { id: string; name: string; email: string; smId: string; }

export interface OrgHierarchy {
  svps:     SVP[];
  vps:      VP[];
  directors: Director[];
  seniorManagers: SeniorManager[];
  developers: Developer[];
}

// ── KPI Summary ──────────────────────────────────────────
export interface MetricsSummary {
  totalStories:      number;
  aiAdoptedStories:  number;
  adoptionRate:      number;   // percentage 0–100
  totalSP:           number;
  totalAIEffortSP:   number;
  productivityGain:  number;   // percentage = (totalSP - totalAIEffortSP) / totalSP * 100
  totalTokens:       number;   // raw
  totalTokensM:      number;   // in millions
}

// ── Monthly Trend ────────────────────────────────────────
export interface TrendPoint {
  month:            string;    // 'YYYY-MM'
  label:            string;    // 'Oct 2025'
  adoptionRate:     number;
  productivityGain: number;
  totalTokensM:     number;
  totalStories:     number;
}

// ── Drill-down ───────────────────────────────────────────
export type HierarchyLevel = 'svp' | 'vp' | 'director' | 'sm' | 'developer';
export type DrillMetric    = 'adoption' | 'productivity' | 'tokens';

export interface DrillItem {
  id:               string;
  name:             string;
  value:            number;
  adoptionRate:     number;
  productivityGain: number;
  totalTokensM:     number;
  totalStories:     number;
  aiAdoptedStories: number;
}

// ── Top Token Consumers ──────────────────────────────────
export interface TokenConsumer {
  developerId:  string;
  name:         string;
  tokensM:      number;
  totalTokens:  number;
  topTool:      string;
  managerName:  string;
}

// ── Tool Statistics ──────────────────────────────────────
export type AITool = 'Cursor' | 'Claude Code' | 'GitHub Copilot' | 'ChatGPT';

export interface ToolStat {
  tool:         AITool;
  totalStories: number;
  tokensM:      number;
  avgGain:      number;   // average productivity gain %
  adoptedDevs:  number;
}

// ── User Stories ─────────────────────────────────────────
export interface UserStory {
  id:           string;
  title:        string;
  storyPoints:  number;
  developerId:  string;
  sprintId:     string;
  status:       'in_progress' | 'completed' | 'cancelled';
  completedAt?: string;
  createdAt:    string;
  aiUsage?:     AIUsage;
}

export interface AIUsage {
  id:             string;
  tool:           AITool;
  tokensConsumed: number;
  aiEffortSP:     number;
  recordedAt:     string;
}

export interface CreateUserStoryPayload {
  title:       string;
  storyPoints: number;
  developerId: string;
  sprintId:    string;
  status?:     'in_progress' | 'completed';
}

export interface RecordAIUsagePayload {
  tool:           AITool;
  tokensConsumed: number;
  aiEffortSP:     number;
}

// ── API Response Wrapper ─────────────────────────────────
export interface APIResponse<T> {
  data:      T;
  meta?: {
    total?:   number;
    page?:    number;
    perPage?: number;
  };
  error?: {
    code:    string;
    message: string;
  };
}`;

const TS_CLIENT = `// ══════════════════════════════════════════════════════════
// API Client — Replace BASE_URL with your backend URL
// ══════════════════════════════════════════════════════════

const BASE_URL = 'https://api.your-domain.com/v1';

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const token = localStorage.getItem('auth_token');
  const res = await fetch(\`\${BASE_URL}\${path}\`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: \`Bearer \${token}\` } : {}),
      ...options?.headers,
    },
  });
  if (!res.ok) throw new Error(\`API error \${res.status}: \${await res.text()}\`);
  return res.json();
}

function buildQuery(filter: MetricsFilter): string {
  const params = new URLSearchParams();
  if (filter.months?.length)  params.set('months', filter.months.join(','));
  if (filter.svpId)           params.set('svp_id', filter.svpId);
  if (filter.vpId)            params.set('vp_id', filter.vpId);
  if (filter.directorId)      params.set('director_id', filter.directorId);
  if (filter.smId)            params.set('sm_id', filter.smId);
  const q = params.toString();
  return q ? \`?\${q}\` : '';
}

// ── API Functions (replace mock data imports with these) ──

export const api = {
  // Organization
  getHierarchy: () =>
    apiFetch<APIResponse<OrgHierarchy>>('/org/hierarchy'),

  // Metrics
  getSummary: (filter: MetricsFilter = {}) =>
    apiFetch<APIResponse<MetricsSummary>>(\`/metrics/summary\${buildQuery(filter)}\`),

  getTrend: (filter: MetricsFilter = {}) =>
    apiFetch<APIResponse<TrendPoint[]>>(\`/metrics/trend\${buildQuery(filter)}\`),

  getDrillDown: (level: HierarchyLevel, metric: DrillMetric, filter: MetricsFilter = {}) => {
    const params = new URLSearchParams({ level, metric });
    if (filter.months?.length)  params.set('months', filter.months.join(','));
    if (filter.svpId)           params.set('svp_id', filter.svpId);
    return apiFetch<APIResponse<DrillItem[]>>(\`/metrics/drilldown?\${params}\`);
  },

  getTopConsumers: (n = 5, filter: MetricsFilter = {}) =>
    apiFetch<APIResponse<TokenConsumer[]>>(\`/metrics/top-consumers?n=\${n}\${buildQuery(filter).replace('?','&')}\`),

  getToolStats: (filter: MetricsFilter = {}) =>
    apiFetch<APIResponse<ToolStat[]>>(\`/metrics/tool-stats\${buildQuery(filter)}\`),

  // User Stories
  getStories: (filter: MetricsFilter & { page?: number; perPage?: number } = {}) =>
    apiFetch<APIResponse<UserStory[]>>(\`/stories\${buildQuery(filter)}\`),

  createStory: (payload: CreateUserStoryPayload) =>
    apiFetch<APIResponse<UserStory>>('/stories', { method: 'POST', body: JSON.stringify(payload) }),

  recordAIUsage: (storyId: string, payload: RecordAIUsagePayload) =>
    apiFetch<APIResponse<AIUsage>>(\`/stories/\${storyId}/ai-usage\`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};`;

const INTEGRATION_GUIDE = `// ══════════════════════════════════════════════════════════
// Integration Guide — How to replace mock data
// ══════════════════════════════════════════════════════════

// STEP 1 — Update FilterContext.tsx
// Replace the static import of userStories with a fetch:

// Before (mock):
// import { userStories } from '../data/mockData';

// After (real API):
// Inside FilterContext, add a useEffect:

const [stories, setStories] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  api.getSummary({ months: selectedMonths, svpId, vpId, directorId, smId })
    .then(res => setGlobalMetrics(res.data))
    .catch(console.error);
}, [selectedMonths, svpId, vpId, directorId, smId]);

// STEP 2 — Update each page to call API instead of dataUtils

// Before (mock):
// const trend = getTrendData(filteredStories, activeMonths);

// After (real API):
// const [trend, setTrend] = useState([]);
// useEffect(() => {
//   api.getTrend(filter).then(res => setTrend(res.data));
// }, [filter]);

// STEP 3 — Environment variables
// Create a .env file at the project root:

VITE_API_BASE_URL=https://api.your-domain.com/v1
VITE_API_KEY=your_api_key_here   # only if using API key auth

// Then update the client:
const BASE_URL = import.meta.env.VITE_API_BASE_URL;`;

// ─── Tab definitions ──────────────────────────────────────
const TABS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: 'schema',      label: 'Database Schema',  icon: Database },
  { id: 'endpoints',   label: 'REST Endpoints',   icon: Globe },
  { id: 'typescript',  label: 'TypeScript Types', icon: Code2 },
  { id: 'integration', label: 'Integration',      icon: Zap },
];

// ─── Component ────────────────────────────────────────────
export function APIContracts() {
  const [activeTab, setActiveTab] = useState<TabId>('schema');

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto">

      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-blue-500/20 border border-blue-400/30 rounded-xl flex items-center justify-center">
            <FileJson className="w-5 h-5 text-blue-300" />
          </div>
          <div>
            <h1 className="text-white">API Service Contracts</h1>
            <p className="text-slate-400 text-xs">AI Metrics Dashboard — Backend Integration Spec v1.0</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {[
            { icon: Table2,         label: '5 database tables + 1 view' },
            { icon: Globe,          label: '12 REST endpoints' },
            { icon: Layers,         label: 'PostgreSQL / Supabase compatible' },
            { icon: Shield,         label: 'JWT Bearer authentication' },
            { icon: ArrowRightLeft, label: 'Full TypeScript contracts' },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5 text-xs bg-white/10 border border-white/10 rounded-full px-3 py-1 text-slate-300">
              <Icon className="w-3 h-3" />{label}
            </span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex-1 flex items-center justify-center gap-2 text-xs py-2 px-3 rounded-lg transition-all ${
              activeTab === id
                ? 'bg-white text-slate-900 shadow-sm font-medium'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* ── DATABASE SCHEMA TAB ────────────────────────── */}
      {activeTab === 'schema' && (
        <div className="flex flex-col gap-4">
          <Section id="erd" title="Entity Relationship Overview">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {[
                { color: 'bg-purple-100 border-purple-300', label: 'SVPs', desc: 'Senior Vice Presidents', fields: 'id, name, email' },
                { color: 'bg-blue-100 border-blue-300',     label: 'VPs', desc: 'Vice Presidents → SVP', fields: 'id, name, email, svp_id' },
                { color: 'bg-teal-100 border-teal-300',     label: 'Directors', desc: 'Directors → VP', fields: 'id, name, email, vp_id' },
                { color: 'bg-emerald-100 border-emerald-300', label: 'Senior Managers', desc: 'Sr. Managers → Director', fields: 'id, name, email, director_id' },
                { color: 'bg-amber-100 border-amber-300',   label: 'Developers', desc: 'Developers → Sr. Manager', fields: 'id, name, email, sm_id' },
                { color: 'bg-slate-100 border-slate-300',   label: 'Sprints', desc: 'Sprint periods per team', fields: 'id, sprint_number, period, sm_id' },
                { color: 'bg-rose-100 border-rose-300',     label: 'User Stories', desc: 'Stories → Sprint + Developer', fields: 'id, title, story_points, status' },
                { color: 'bg-orange-100 border-orange-300', label: 'AI Usage', desc: '1:1 with User Story', fields: 'tool, tokens_consumed, ai_effort_sp' },
                { color: 'bg-indigo-100 border-indigo-300', label: 'v_story_hierarchy', desc: 'Denormalized view (read-only)', fields: 'All fields joined for fast queries' },
              ].map(({ color, label, desc, fields }) => (
                <div key={label} className={`rounded-lg border p-3 ${color}`}>
                  <p className="font-medium text-slate-800">{label}</p>
                  <p className="text-slate-500 mt-0.5">{desc}</p>
                  <p className="text-slate-400 mt-1 font-mono text-[10px]">{fields}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="tables" title="Full SQL Schema — Tables & Views">
            <CodeBlock code={SQL_SCHEMA} lang="sql" />
          </Section>

          <Section id="functions" title="Aggregate Functions (used internally by API)">
            <CodeBlock code={SQL_METRICS_FUNCTIONS} lang="sql" />
          </Section>

          <Section id="rls" title="Row Level Security (Supabase)" defaultOpen={false}>
            <CodeBlock lang="sql" code={`-- Enable RLS on all tables
ALTER TABLE svps             ENABLE ROW LEVEL SECURITY;
ALTER TABLE vps              ENABLE ROW LEVEL SECURITY;
ALTER TABLE directors        ENABLE ROW LEVEL SECURITY;
ALTER TABLE senior_managers  ENABLE ROW LEVEL SECURITY;
ALTER TABLE developers       ENABLE ROW LEVEL SECURITY;
ALTER TABLE sprints          ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stories     ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_usage         ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read all org data
CREATE POLICY "authenticated_read_all" ON svps
  FOR SELECT USING (auth.role() = 'authenticated');
-- (repeat for each table)

-- Allow developers to insert their own stories only
CREATE POLICY "developer_insert_own" ON user_stories
  FOR INSERT WITH CHECK (
    developer_id = (
      SELECT id FROM developers WHERE email = auth.email()
    )
  );

-- Allow service role (backend) full access
CREATE POLICY "service_full_access" ON user_stories
  FOR ALL USING (auth.role() = 'service_role');`} />
          </Section>
        </div>
      )}

      {/* ── REST ENDPOINTS TAB ─────────────────────────── */}
      {activeTab === 'endpoints' && (
        <div className="flex flex-col gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-800">
            <p className="font-medium mb-1">Base URL</p>
            <code className="font-mono bg-blue-100 px-2 py-0.5 rounded">https://api.your-domain.com/v1</code>
            <p className="mt-2 text-blue-600">All requests require <code className="font-mono bg-blue-100 px-1 rounded">Authorization: Bearer &lt;JWT&gt;</code> header.</p>
          </div>

          <Section id="org-endpoints" title="Organization Endpoints">
            <EndpointRow
              method="GET" path="/org/hierarchy"
              description="Returns full organizational hierarchy (SVPs → Developers)"
              response={`{
  "data": {
    "svps": [{ "id": "uuid", "name": "Carlos Montoya", "email": "c.montoya@co.com" }],
    "vps": [{ "id": "uuid", "name": "Roberto Vargas", "email": "...", "svpId": "uuid" }],
    "directors": [...],
    "seniorManagers": [...],
    "developers": [...]
  }
}`}
            />
            <EndpointRow
              method="GET" path="/org/developers"
              description="List developers with optional hierarchy filter"
              params={`sm_id        UUID    (optional) Filter by Senior Manager
director_id  UUID    (optional) Filter by Director
vp_id        UUID    (optional) Filter by VP
svp_id       UUID    (optional) Filter by SVP`}
              response={`{
  "data": [
    {
      "id": "uuid",
      "name": "Javier García",
      "email": "j.garcia@co.com",
      "smId": "uuid"
    }
  ],
  "meta": { "total": 48 }
}`}
            />
          </Section>

          <Section id="metrics-endpoints" title="Metrics Endpoints">
            <EndpointRow
              method="GET" path="/metrics/summary"
              description="Returns aggregated KPI metrics for the Overview cards"
              params={`months       string  (optional) Comma-separated: '2025-10,2025-11'
svp_id       UUID    (optional)
vp_id        UUID    (optional)
director_id  UUID    (optional)
sm_id        UUID    (optional)`}
              response={`{
  "data": {
    "totalStories":     1456,
    "aiAdoptedStories": 987,
    "adoptionRate":     67.8,
    "totalSP":          6234,
    "totalAIEffortSP":  3820.5,
    "productivityGain": 38.7,
    "totalTokens":      248500000,
    "totalTokensM":     248.5
  }
}`}
            />
            <EndpointRow
              method="GET" path="/metrics/trend"
              description="Monthly trend data for line charts (adoption, productivity, tokens)"
              params={`months       string  (optional) Comma-separated periods to include
svp_id       UUID    (optional)
vp_id        UUID    (optional)
director_id  UUID    (optional)
sm_id        UUID    (optional)`}
              response={`{
  "data": [
    {
      "month": "2025-10",
      "label": "Oct 2025",
      "adoptionRate": 30.2,
      "productivityGain": 22.1,
      "totalTokensM": 8.4,
      "totalStories": 180
    },
    { "month": "2025-11", "label": "Nov 2025", "adoptionRate": 41.5, ... }
  ]
}`}
            />
            <EndpointRow
              method="GET" path="/metrics/drilldown"
              description="Aggregated metrics grouped by a hierarchy level for bar charts"
              params={`level        string  REQUIRED  'svp'|'vp'|'director'|'sm'|'developer'
metric       string  REQUIRED  'adoption'|'productivity'|'tokens'
months       string  (optional)
svp_id       UUID    (optional)
vp_id        UUID    (optional)
director_id  UUID    (optional)
sm_id        UUID    (optional)`}
              response={`{
  "data": [
    {
      "id": "uuid",
      "name": "Carlos Montoya",
      "value": 72.4,
      "adoptionRate": 72.4,
      "productivityGain": 40.1,
      "totalTokensM": 124.3,
      "totalStories": 728,
      "aiAdoptedStories": 527
    }
  ]
}`}
            />
            <EndpointRow
              method="GET" path="/metrics/top-consumers"
              description="Top N developers by token consumption"
              params={`n            number  (optional, default: 5) How many developers to return
months       string  (optional)
svp_id       UUID    (optional)
vp_id        UUID    (optional)
director_id  UUID    (optional)
sm_id        UUID    (optional)`}
              response={`{
  "data": [
    {
      "developerId": "uuid",
      "name": "Daniela Rodríguez",
      "totalTokens": 9840000,
      "tokensM": 9.84,
      "topTool": "Claude Code",
      "managerName": "Jorge Peña"
    }
  ]
}`}
            />
            <EndpointRow
              method="GET" path="/metrics/tool-stats"
              description="Per-tool usage statistics for the Tool Usage module"
              params={`months       string  (optional)
svp_id       UUID    (optional)
vp_id        UUID    (optional)
director_id  UUID    (optional)
sm_id        UUID    (optional)`}
              response={`{
  "data": [
    {
      "tool": "Claude Code",
      "totalStories": 412,
      "tokensM": 98.6,
      "avgGain": 44.2,
      "adoptedDevs": 32
    },
    { "tool": "Cursor", "totalStories": 388, ... },
    { "tool": "GitHub Copilot", ... },
    { "tool": "ChatGPT", ... }
  ]
}`}
            />
          </Section>

          <Section id="stories-endpoints" title="User Stories Endpoints">
            <EndpointRow
              method="GET" path="/stories"
              description="Paginated list of user stories with hierarchy filters"
              params={`months       string  (optional)
developer_id UUID    (optional)
sm_id        UUID    (optional)
director_id  UUID    (optional)
vp_id        UUID    (optional)
svp_id       UUID    (optional)
status       string  (optional) 'completed'|'in_progress'|'cancelled'
page         number  (optional, default: 1)
per_page     number  (optional, default: 50, max: 200)`}
              response={`{
  "data": [
    {
      "id": "uuid",
      "title": "Implement OAuth2 authentication flow",
      "storyPoints": 8,
      "developerId": "uuid",
      "sprintId": "uuid",
      "status": "completed",
      "completedAt": "2025-10-14T18:00:00Z",
      "createdAt": "2025-10-10T09:00:00Z",
      "aiUsage": {
        "id": "uuid",
        "tool": "Claude Code",
        "tokensConsumed": 145200,
        "aiEffortSP": 3.5,
        "recordedAt": "2025-10-14T18:00:00Z"
      }
    }
  ],
  "meta": { "total": 1456, "page": 1, "perPage": 50 }
}`}
            />
            <EndpointRow
              method="POST" path="/stories"
              description="Create a new user story (when a sprint story is committed)"
              response={`// Request body:
{
  "title": "Build REST API for user management",
  "storyPoints": 5,
  "developerId": "uuid",
  "sprintId": "uuid",
  "status": "in_progress"
}

// Response 201:
{
  "data": {
    "id": "new-uuid",
    "title": "Build REST API for user management",
    "storyPoints": 5,
    "developerId": "uuid",
    "sprintId": "uuid",
    "status": "in_progress",
    "createdAt": "2026-04-26T10:00:00Z",
    "aiUsage": null
  }
}`}
            />
            <EndpointRow
              method="POST" path="/stories/:id/ai-usage"
              description="Record AI tool usage when a developer completes a story using AI"
              response={`// Request body:
{
  "tool": "Cursor",
  "tokensConsumed": 98500,
  "aiEffortSP": 2.0
}

// Response 201:
{
  "data": {
    "id": "uuid",
    "tool": "Cursor",
    "tokensConsumed": 98500,
    "aiEffortSP": 2.0,
    "recordedAt": "2026-04-26T11:30:00Z"
  }
}`}
            />
          </Section>

          <Section id="sprints-endpoints" title="Sprints Endpoints">
            <EndpointRow
              method="GET" path="/sprints"
              description="List sprints filtered by period or team"
              params={`period       string  (optional) 'YYYY-MM'
sm_id        UUID    (optional)
page         number  (optional)`}
              response={`{
  "data": [
    {
      "id": "uuid",
      "name": "Sprint 14",
      "sprintNumber": 14,
      "period": "2026-04",
      "startDate": "2026-04-07",
      "endDate": "2026-04-18",
      "smId": "uuid"
    }
  ],
  "meta": { "total": 112 }
}`}
            />
            <EndpointRow
              method="POST" path="/sprints"
              description="Create a new sprint for a team"
              response={`// Request body:
{
  "name": "Sprint 15",
  "sprintNumber": 15,
  "period": "2026-05",
  "startDate": "2026-05-05",
  "endDate": "2026-05-16",
  "smId": "uuid"
}

// Response 201:
{ "data": { "id": "new-uuid", ... } }`}
            />
          </Section>
        </div>
      )}

      {/* ── TYPESCRIPT TAB ──────────────────────────────── */}
      {activeTab === 'typescript' && (
        <div className="flex flex-col gap-4">
          <Section id="interfaces" title="TypeScript Interfaces">
            <p className="text-xs text-slate-500">
              These types replace the existing interfaces in <code className="font-mono bg-slate-100 px-1 rounded">dataUtils.ts</code> and <code className="font-mono bg-slate-100 px-1 rounded">mockData.ts</code>.
              Drop them into a new file <code className="font-mono bg-slate-100 px-1 rounded">src/app/types/api.ts</code>.
            </p>
            <CodeBlock code={TS_INTERFACES} lang="typescript" />
          </Section>

          <Section id="client" title="API Client (drop-in replacement for data utils)">
            <p className="text-xs text-slate-500">
              Create <code className="font-mono bg-slate-100 px-1 rounded">src/app/lib/apiClient.ts</code> and export
              the <code className="font-mono bg-slate-100 px-1 rounded">api</code> object. Then replace
              calls to <code className="font-mono bg-slate-100 px-1 rounded">dataUtils</code> functions with the corresponding <code className="font-mono bg-slate-100 px-1 rounded">api.*</code> calls.
            </p>
            <CodeBlock code={TS_CLIENT} lang="typescript" />
          </Section>
        </div>
      )}

      {/* ── INTEGRATION TAB ─────────────────────────────── */}
      {activeTab === 'integration' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                step: '01',
                color: 'bg-blue-600',
                title: 'Database',
                items: [
                  'Create a Supabase project (or any PostgreSQL instance)',
                  'Run the SQL Schema from the Database Schema tab',
                  'Run the Aggregate Functions SQL',
                  'Configure Row Level Security policies',
                  'Seed with real organization data',
                ],
              },
              {
                step: '02',
                color: 'bg-purple-600',
                title: 'Backend API',
                items: [
                  'Create REST API (Node/Express, FastAPI, or use Supabase Edge Functions)',
                  'Implement all 12 endpoints using the contracts',
                  'Use the SQL functions for aggregated metrics',
                  'Add JWT authentication (Supabase Auth recommended)',
                  'Deploy to your cloud provider',
                ],
              },
              {
                step: '03',
                color: 'bg-emerald-600',
                title: 'Frontend',
                items: [
                  'Create src/app/types/api.ts with TypeScript types',
                  'Create src/app/lib/apiClient.ts with the API client',
                  'Set VITE_API_BASE_URL in .env',
                  'Update FilterContext to fetch from API',
                  'Replace dataUtils calls with api.* calls in each page',
                ],
              },
            ].map(({ step, color, title, items }) => (
              <div key={step} className="bg-white border border-slate-200 rounded-xl p-4">
                <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center mb-3`}>
                  <span className="text-xs text-white font-mono font-bold">{step}</span>
                </div>
                <h3 className="text-slate-800 mb-2">{title}</h3>
                <ul className="space-y-1.5">
                  {items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-500">
                      <span className="w-1 h-1 rounded-full bg-slate-300 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Section id="integration-code" title="Code Changes Guide">
            <CodeBlock code={INTEGRATION_GUIDE} lang="typescript" />
          </Section>

          <Section id="supabase-alt" title="Supabase Option (no separate backend needed)" defaultOpen={false}>
            <p className="text-xs text-slate-500 mb-2">
              With Supabase you can skip building a REST API entirely. The dashboard can call Supabase directly using the Supabase JS client.
            </p>
            <CodeBlock lang="typescript" code={`// Install: npm install @supabase/supabase-js
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

// Example: fetch metrics summary using the SQL function
const { data, error } = await supabase
  .rpc('get_metrics_summary', {
    p_months:      ['2025-10', '2025-11'],
    p_svp_id:      null,
    p_vp_id:       null,
    p_director_id: null,
    p_sm_id:       null,
  });

// Example: drill-down via the view
const { data: drillData } = await supabase
  .from('v_story_hierarchy')
  .select('svp_id, svp_name, story_points, ai_effort_sp, tokens_consumed, ai_adopted')
  .in('month', ['2025-10', '2025-11']);

// Then aggregate client-side (or add a Postgres function for each drill level)`} />
          </Section>

          <Section id="data-pipeline" title="Data Ingestion Options" defaultOpen={false}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                {
                  title: 'Manual Entry (MVP)',
                  desc: 'Developers report AI usage via a simple form at sprint review. Sr. Managers approve. Lowest engineering effort.',
                  badge: 'Recommended to start',
                  color: 'border-emerald-300 bg-emerald-50',
                },
                {
                  title: 'Jira / Linear Integration',
                  desc: 'Webhook listens for story completion events. AI usage is a custom field on the ticket. Sprint data syncs automatically.',
                  badge: 'Most accurate',
                  color: 'border-blue-300 bg-blue-50',
                },
                {
                  title: 'IDE Plugins / Telemetry',
                  desc: 'Cursor and GitHub Copilot provide usage APIs. A background agent can collect token data per developer and push to your DB.',
                  badge: 'Automated tokens',
                  color: 'border-purple-300 bg-purple-50',
                },
                {
                  title: 'CI/CD Hook',
                  desc: 'On PR merge, a GitHub Action reads commit metadata tags (e.g. #ai:claude-code:8500) and records usage automatically.',
                  badge: 'Developer-friendly',
                  color: 'border-amber-300 bg-amber-50',
                },
              ].map(({ title, desc, badge, color }) => (
                <div key={title} className={`rounded-lg border p-3 ${color}`}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-slate-800">{title}</p>
                    <span className="text-[10px] bg-white/70 border border-slate-200 rounded-full px-2 py-0.5 text-slate-600">{badge}</span>
                  </div>
                  <p className="text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>
      )}
    </div>
  );
}
