import React from 'react';
import { Brain, CheckCircle2, XCircle, TrendingUp } from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import { KPICard } from '../components/dashboard/KPICard';
import { DrillDownBarChart } from '../components/dashboard/DrillDownBarChart';
import { TrendChart } from '../components/dashboard/TrendChart';
import { getTrendData, getToolUsageStats } from '../data/dataUtils';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { TOOL_COLORS } from '../data/mockData';

export function AIAdoption() {
  const { filteredStories, globalMetrics, activeMonths } = useFilters();

  const trend      = getTrendData(filteredStories, activeMonths);
  const toolStats  = getToolUsageStats(filteredStories);

  const pieData = toolStats.map(t => ({ name: t.tool, value: t.stories }));
  const nonAI   = globalMetrics.total - globalMetrics.aiAdopted;

  return (
    <div className="flex flex-col gap-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard
          title="AI Adoption Rate"
          value={globalMetrics.adoptionRate.toFixed(1)}
          suffix="%"
          subtitle="of total stories"
          icon={Brain}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />
        <KPICard
          title="Stories with AI"
          value={globalMetrics.aiAdopted.toLocaleString()}
          subtitle="stories using AI"
          icon={CheckCircle2}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <KPICard
          title="Stories without AI"
          value={nonAI.toLocaleString()}
          subtitle="no AI tool used"
          icon={XCircle}
          iconBg="bg-slate-100"
          iconColor="text-slate-500"
        />
        <KPICard
          title="Trend"
          value={`+${(trend[trend.length - 1]?.adoptionRate - trend[0]?.adoptionRate).toFixed(1)}`}
          suffix="pp"
          subtitle="since start of period"
          icon={TrendingUp}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />
      </div>

      {/* Drill-down chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-slate-800 mb-1">AI Adoption by Leader</h2>
        <p className="text-xs text-slate-400 mb-5">
          % of user stories that recorded AI usage · Click to drill down
        </p>
        <DrillDownBarChart
          stories={filteredStories}
          metric="adoption"
          valueSuffix="%"
          valueLabel="AI Adoption"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Adoption trend */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-slate-800 mb-1">Adoption Trend</h2>
          <p className="text-xs text-slate-400 mb-4">% of stories with AI per month</p>
          <TrendChart
            data={trend}
            lines={[
              { key: 'adoptionRate', label: 'AI Adoption (%)', color: '#8b5cf6' },
            ]}
            height={240}
          />
        </div>

        {/* Adoption by tool */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-slate-800 mb-1">Distribution by Tool</h2>
          <p className="text-xs text-slate-400 mb-4">AI stories, by tool used</p>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                key="pie"
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
              >
                {pieData.map((entry, idx) => (
                  <Cell key={`pie-cell-${idx}`} fill={TOOL_COLORS[entry.name] ?? '#94a3b8'} />
                ))}
              </Pie>
              <Tooltip
                key="tooltip"
                formatter={(value, name) => [`${value} stories`, name]}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
              <Legend key="legend" formatter={v => <span className="text-xs text-slate-600">{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Adoption table by tool */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-slate-800 mb-4">Adoption by AI Tool</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs">
              <tr>
                <th className="text-left px-4 py-2.5">Tool</th>
                <th className="text-right px-4 py-2.5">Adopted Stories</th>
                <th className="text-right px-4 py-2.5">% of total AI</th>
                <th className="text-right px-4 py-2.5">Active Devs</th>
                <th className="text-right px-4 py-2.5">Productivity Gain</th>
              </tr>
            </thead>
            <tbody>
              {toolStats.map(row => (
                <tr key={row.tool} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ background: TOOL_COLORS[row.tool] }} />
                      <span className="font-medium text-slate-800">{row.tool}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700">{row.stories.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-slate-700">
                    {globalMetrics.aiAdopted > 0
                      ? ((row.stories / globalMetrics.aiAdopted) * 100).toFixed(1)
                      : '0.0'}%
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700">{row.adoptedDevs}</td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-semibold text-emerald-600">{row.avgGain.toFixed(1)}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}