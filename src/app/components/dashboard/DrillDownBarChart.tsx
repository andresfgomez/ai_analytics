import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import {
  HierarchyLevel, DrillMetric, DrillItem,
  getDrillDownData, getLevelLabel, getNextLevel, getPrevLevel, getEntityName,
} from '../../data/dataUtils';
import { UserStory } from '../../data/mockData';
import { filterStories } from '../../data/dataUtils';

interface BreadcrumbItem { level: HierarchyLevel; id: string; name: string; }

interface Props {
  stories: UserStory[];
  metric: DrillMetric;
  color?: string;
  valueLabel?: string;
  valueSuffix?: string;
  formatValue?: (v: number) => string;
  initialLevel?: HierarchyLevel;
}

const COLORS = ['#3b82f6','#6366f1','#8b5cf6','#ec4899','#f97316','#10b981','#0ea5e9','#f59e0b'];

export function DrillDownBarChart({
  stories,
  metric,
  color = '#3b82f6',
  valueLabel,
  valueSuffix = '%',
  formatValue,
  initialLevel = 'svp',
}: Props) {
  const [level, setLevel] = useState<HierarchyLevel>(initialLevel);
  const [breadcrumb, setBreadcrumb] = useState<BreadcrumbItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<Partial<Record<HierarchyLevel, string>>>({});

  const filteredStories = filterStories(stories, {
    svpId:       activeFilter['svp'],
    vpId:        activeFilter['vp'],
    directorId:  activeFilter['director'],
    smId:        activeFilter['sm'],
  });

  const data: DrillItem[] = getDrillDownData(filteredStories, level, metric);
  const nextLevel = getNextLevel(level);

  const fmt = formatValue
    ? formatValue
    : (v: number) => `${v.toFixed(1)}${valueSuffix}`;

  const handleBarClick = (item: DrillItem) => {
    if (!nextLevel) return;
    setBreadcrumb(prev => [...prev, { level, id: item.id, name: item.name }]);
    setActiveFilter(prev => ({ ...prev, [level]: item.id }));
    setLevel(nextLevel);
  };

  const handleBreadcrumb = (idx: number) => {
    const crumb = breadcrumb[idx];
    const newBreadcrumb = breadcrumb.slice(0, idx + 1);
    const newFilter: Partial<Record<HierarchyLevel, string>> = {};
    newBreadcrumb.forEach(c => { newFilter[c.level] = c.id; });
    setActiveFilter(newFilter);
    setLevel(getNextLevel(crumb.level) ?? crumb.level);
    setBreadcrumb(newBreadcrumb);
  };

  const handleDrillUp = () => {
    if (breadcrumb.length === 0) return;
    const newBreadcrumb = breadcrumb.slice(0, -1);
    const prevLvl = getPrevLevel(level) ?? 'svp';
    const newFilter: Partial<Record<HierarchyLevel, string>> = {};
    newBreadcrumb.forEach(c => { newFilter[c.level] = c.id; });
    setActiveFilter(newFilter);
    setLevel(prevLvl);
    setBreadcrumb(newBreadcrumb);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const d: DrillItem = payload[0]?.payload;
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-lg text-sm">
        <p className="font-semibold text-slate-800 mb-1">{d.name}</p>
        <p className="text-slate-600">{valueLabel ?? metric}: <span className="font-bold text-slate-900">{fmt(d.value)}</span></p>
        <p className="text-slate-400 text-xs mt-1">{d.total} stories · {d.aiAdopted} with AI</p>
        {nextLevel && <p className="text-blue-500 text-xs mt-1">Click to view {getLevelLabel(nextLevel)}s →</p>}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 flex-wrap min-h-7">
        <button
          onClick={() => { setLevel(initialLevel); setBreadcrumb([]); setActiveFilter({}); }}
          className="text-xs text-blue-600 hover:underline"
        >
          {getLevelLabel(initialLevel)}
        </button>
        {breadcrumb.map((crumb, idx) => (
          <React.Fragment key={`bc-${idx}-${crumb.id}`}>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <button
              onClick={() => handleBreadcrumb(idx)}
              className="text-xs text-blue-600 hover:underline truncate max-w-32"
            >
              {crumb.name}
            </button>
          </React.Fragment>
        ))}
        {breadcrumb.length > 0 && (
          <ChevronRight className="w-3 h-3 text-slate-400" />
        )}
        <span className="text-xs text-slate-600 font-medium">{getLevelLabel(level)}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        {breadcrumb.length > 0 && (
          <button
            onClick={handleDrillUp}
            className="inline-flex items-center gap-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-md transition-colors"
          >
            <ChevronLeft className="w-3 h-3" /> Go up
          </button>
        )}
        <span className="text-xs text-slate-500 ml-auto">
          {data.length} {getLevelLabel(level)}{data.length !== 1 ? 's' : ''} · {nextLevel ? `Click to drill down to ${getLevelLabel(nextLevel)}` : 'Most detailed level'}
        </span>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={Math.max(220, data.length * 42)}>
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 4, right: 64, left: 10, bottom: 4 }}
        >
          <CartesianGrid key="cg" strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
          <XAxis
            key="xaxis"
            type="number"
            domain={[0, metric === 'tokens' ? 'auto' : 100]}
            tickFormatter={v => metric === 'tokens' ? `${v.toFixed(1)}M` : `${v.toFixed(0)}%`}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            key="yaxis"
            type="category"
            dataKey="name"
            width={130}
            tick={{ fontSize: 11, fill: '#475569' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip key="tooltip" content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
          <Bar
            key="bar"
            dataKey="value"
            radius={[0, 6, 6, 0]}
            cursor={nextLevel ? 'pointer' : 'default'}
            onClick={handleBarClick}
          >
            {data.map((entry, idx) => (
              <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
            ))}
            <LabelList
              dataKey="value"
              position="right"
              formatter={(v: number) => fmt(v)}
              style={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}