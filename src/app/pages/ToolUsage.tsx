import React from 'react';
import { Wrench, Code2, Bot, Cpu } from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import { KPICard } from '../components/dashboard/KPICard';
import { ToolUsageCharts } from '../components/dashboard/ToolUsageCharts';
import { TrendChart } from '../components/dashboard/TrendChart';
import { getToolUsageStats } from '../data/dataUtils';
import { MONTHS, MONTH_LABELS, TOOL_COLORS } from '../data/mockData';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';

export function ToolUsage() {
  const { filteredStories, globalMetrics, activeMonths } = useFilters();

  const toolStats = getToolUsageStats(filteredStories);

  // Trend by tool over months
  const trendByTool = activeMonths.map(month => {
    const monthStories = filteredStories.filter(s => s.month === month && s.aiAdopted && s.aiTool);
    const row: Record<string, any> = { month, label: MONTH_LABELS[month] ?? month };
    Object.keys(TOOL_COLORS).forEach(tool => {
      row[tool] = monthStories.filter(s => s.aiTool === tool).length;
    });
    return row;
  });

  const topTool = toolStats[0];

  return (
    <div className="flex flex-col gap-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard
          title="Active Tools"
          value={toolStats.length}
          subtitle="AI tools in use"
          icon={Wrench}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />
        <KPICard
          title="Top Tool"
          value={topTool?.tool ?? '—'}
          subtitle={`${topTool?.stories ?? 0} stories`}
          icon={Code2}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
        />
        <KPICard
          title="Highest Gain"
          value={[...toolStats].sort((a, b) => b.avgGain - a.avgGain)[0]?.tool ?? '—'}
          subtitle={`${[...toolStats].sort((a, b) => b.avgGain - a.avgGain)[0]?.avgGain.toFixed(1) ?? 0}% average`}
          icon={Bot}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <KPICard
          title="Highest Token Usage"
          value={[...toolStats].sort((a, b) => b.tokensM - a.tokensM)[0]?.tool ?? '—'}
          subtitle={`${[...toolStats].sort((a, b) => b.tokensM - a.tokensM)[0]?.tokensM.toFixed(1) ?? 0}M tokens`}
          icon={Cpu}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />
      </div>

      {/* Main charts */}
      <ToolUsageCharts data={toolStats} />

      {/* Trend by tool */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-slate-800 mb-1">Adoption by Tool Over Time</h2>
        <p className="text-xs text-slate-400 mb-4">Number of stories per tool per month</p>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={trendByTool} margin={{ top: 8, right: 16, left: -8, bottom: 4 }}>
            <CartesianGrid key="cg" strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              key="xaxis"
              dataKey="label"
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              key="yaxis"
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip key="tooltip" contentStyle={{ fontSize: 12, borderRadius: 8 }} />
            <Legend key="legend" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
            {Object.entries(TOOL_COLORS).map(([tool, color], idx) => (
              <Line
                key={`line-${idx}-${tool}`}
                type="monotone"
                dataKey={tool}
                name={tool}
                stroke={color}
                strokeWidth={2.5}
                dot={{ r: 4, fill: color, strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}