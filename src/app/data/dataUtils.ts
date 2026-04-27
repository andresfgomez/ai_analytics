import {
  UserStory, HierarchyLevel, OrgNode,
  svps, vps, directors, seniorManagers, developers,
  MONTHS, MONTH_LABELS,
} from './mockData';

// ── Filter ────────────────────────────────────────────────
export interface FilterParams {
  months?: string[];
  svpId?: string;
  vpId?: string;
  directorId?: string;
  smId?: string;
}

export function filterStories(stories: UserStory[], p: FilterParams): UserStory[] {
  return stories.filter(s => {
    if (p.months && p.months.length > 0 && !p.months.includes(s.month)) return false;
    if (p.svpId      && s.svpId      !== p.svpId)      return false;
    if (p.vpId       && s.vpId       !== p.vpId)       return false;
    if (p.directorId && s.directorId !== p.directorId) return false;
    if (p.smId       && s.smId       !== p.smId)       return false;
    return true;
  });
}

// ── Metrics ───────────────────────────────────────────────
export interface Metrics {
  total: number;
  aiAdopted: number;
  adoptionRate: number;        // %
  totalSP: number;
  totalAIEffort: number;
  productivityGain: number;    // % = (totalSP - totalAIEffort) / totalSP * 100
  totalTokens: number;         // raw
  totalTokensM: number;        // millions
}

export function calcMetrics(stories: UserStory[]): Metrics {
  const total     = stories.length;
  const aiAdopted = stories.filter(s => s.aiAdopted).length;
  const adoptionRate = total > 0 ? (aiAdopted / total) * 100 : 0;
  const totalSP   = stories.reduce((a, s) => a + s.storyPoints, 0);
  const totalAIEffort = stories.reduce((a, s) => a + s.aiEffortApplied, 0);
  const productivityGain = totalSP > 0 ? ((totalSP - totalAIEffort) / totalSP) * 100 : 0;
  const totalTokens  = stories.reduce((a, s) => a + s.tokensConsumed, 0);
  return { total, aiAdopted, adoptionRate, totalSP, totalAIEffort, productivityGain, totalTokens, totalTokensM: totalTokens / 1_000_000 };
}

// ── Hierarchy helpers ─────────────────────────────────────
function getIdField(level: HierarchyLevel, s: UserStory): string {
  switch (level) {
    case 'svp':       return s.svpId;
    case 'vp':        return s.vpId;
    case 'director':  return s.directorId;
    case 'sm':        return s.smId;
    case 'developer': return s.developerId;
  }
}

export function getEntityName(level: HierarchyLevel | string, id: string): string {
  const find = (arr: OrgNode[]) => arr.find(x => x.id === id)?.name ?? id;
  switch (level) {
    case 'svp':       return find(svps);
    case 'vp':        return find(vps);
    case 'director':  return find(directors);
    case 'sm':        return find(seniorManagers);
    case 'developer': return find(developers);
    default:          return id;
  }
}

export function getLevelLabel(level: string): string {
  switch (level) {
    case 'svp':       return 'Senior Vice President';
    case 'vp':        return 'Vice President';
    case 'director':  return 'Director';
    case 'sm':        return 'Senior Manager';
    case 'developer': return 'Developer';
    default:          return level;
  }
}

export function getNextLevel(level: HierarchyLevel): HierarchyLevel | null {
  const map: Record<HierarchyLevel, HierarchyLevel | null> = {
    svp: 'vp', vp: 'director', director: 'sm', sm: 'developer', developer: null,
  };
  return map[level];
}

export function getPrevLevel(level: HierarchyLevel): HierarchyLevel | null {
  const map: Record<HierarchyLevel, HierarchyLevel | null> = {
    svp: null, vp: 'svp', director: 'vp', sm: 'director', developer: 'sm',
  };
  return map[level];
}

// ── Drill-down chart data ─────────────────────────────────
export type DrillMetric = 'adoption' | 'productivity' | 'tokens';

export interface DrillItem {
  id: string;
  name: string;
  value: number;
  adoptionRate: number;
  productivityGain: number;
  totalTokensM: number;
  total: number;
  aiAdopted: number;
}

export function getDrillDownData(
  stories: UserStory[],
  level: HierarchyLevel,
  metric: DrillMetric,
): DrillItem[] {
  const groups: Record<string, UserStory[]> = {};
  stories.forEach(s => {
    const key = getIdField(level, s);
    if (!groups[key]) groups[key] = [];
    groups[key].push(s);
  });

  return Object.entries(groups)
    .map(([id, list]) => {
      const m = calcMetrics(list);
      const value =
        metric === 'adoption'      ? m.adoptionRate :
        metric === 'productivity'  ? m.productivityGain :
        m.totalTokensM;
      return {
        id,
        name: getEntityName(level, id),
        value,
        adoptionRate: m.adoptionRate,
        productivityGain: m.productivityGain,
        totalTokensM: m.totalTokensM,
        total: m.total,
        aiAdopted: m.aiAdopted,
      };
    })
    .sort((a, b) => b.value - a.value);
}

// ── Trend data ────────────────────────────────────────────
export interface TrendPoint {
  month: string;
  label: string;
  adoptionRate: number;
  productivityGain: number;
  totalTokensM: number;
  totalStories: number;
}

export function getTrendData(stories: UserStory[], months = MONTHS): TrendPoint[] {
  return months.map(month => {
    const m = calcMetrics(stories.filter(s => s.month === month));
    return {
      month,
      label: MONTH_LABELS[month] ?? month,
      adoptionRate: parseFloat(m.adoptionRate.toFixed(1)),
      productivityGain: parseFloat(m.productivityGain.toFixed(1)),
      totalTokensM: parseFloat(m.totalTokensM.toFixed(2)),
      totalStories: m.total,
    };
  });
}

// ── Top token consumers ───────────────────────────────────
export interface TokenConsumer {
  id: string;
  name: string;
  tokens: number;
  tokensM: number;
  topTool: string;
  managerName: string;
}

export function getTopTokenConsumers(stories: UserStory[], n = 5): TokenConsumer[] {
  const devMap: Record<string, { tokens: number; toolCount: Record<string, number> }> = {};
  stories.forEach(s => {
    if (!devMap[s.developerId]) devMap[s.developerId] = { tokens: 0, toolCount: {} };
    devMap[s.developerId].tokens += s.tokensConsumed;
    if (s.aiTool) {
      devMap[s.developerId].toolCount[s.aiTool] = (devMap[s.developerId].toolCount[s.aiTool] || 0) + 1;
    }
  });
  return Object.entries(devMap)
    .map(([id, d]) => {
      const topTool = Object.entries(d.toolCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';
      const dev = developers.find(x => x.id === id);
      const manager = dev?.smId ? seniorManagers.find(x => x.id === dev.smId)?.name ?? '' : '';
      return {
        id,
        name: getEntityName('developer', id),
        tokens: d.tokens,
        tokensM: parseFloat((d.tokens / 1_000_000).toFixed(2)),
        topTool,
        managerName: manager,
      };
    })
    .sort((a, b) => b.tokens - a.tokens)
    .slice(0, n);
}

// ── Tool usage stats ──────────────────────────────────────
export interface ToolStat {
  tool: string;
  stories: number;
  tokensM: number;
  avgGain: number;
  adoptedDevs: number;
}

export function getToolUsageStats(stories: UserStory[]): ToolStat[] {
  const map: Record<string, { stories: number; tokens: number; sp: number; effort: number; devs: Set<string> }> = {};
  stories.filter(s => s.aiAdopted && s.aiTool).forEach(s => {
    const t = s.aiTool!;
    if (!map[t]) map[t] = { stories: 0, tokens: 0, sp: 0, effort: 0, devs: new Set() };
    map[t].stories++;
    map[t].tokens += s.tokensConsumed;
    map[t].sp     += s.storyPoints;
    map[t].effort += s.aiEffortApplied;
    map[t].devs.add(s.developerId);
  });
  return Object.entries(map)
    .map(([tool, d]) => ({
      tool,
      stories: d.stories,
      tokensM: parseFloat((d.tokens / 1_000_000).toFixed(2)),
      avgGain: d.sp > 0 ? parseFloat(((d.sp - d.effort) / d.sp * 100).toFixed(1)) : 0,
      adoptedDevs: d.devs.size,
    }))
    .sort((a, b) => b.stories - a.stories);
}

// ── Entities by parent ────────────────────────────────────
export function getVPsBySVP(svpId: string)       { return vps.filter(x => x.svpId === svpId); }
export function getDirsByVP(vpId: string)         { return directors.filter(x => x.vpId === vpId); }
export function getSMsByDir(directorId: string)   { return seniorManagers.filter(x => x.directorId === directorId); }
export function getDevsBySM(smId: string)         { return developers.filter(x => x.smId === smId); }

export { svps, vps, directors, seniorManagers, developers };
export { userStories } from './mockData';