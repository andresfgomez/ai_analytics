import React from 'react';
import { Zap, ArrowUpRight, Calculator } from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import { KPICard } from '../components/dashboard/KPICard';
import { DrillDownBarChart } from '../components/dashboard/DrillDownBarChart';
import { TrendChart } from '../components/dashboard/TrendChart';
import { getTrendData, getToolUsageStats } from '../data/dataUtils';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import { TOOL_COLORS } from '../data/mockData';

export function Productivity() {
  const { filteredStories, globalMetrics, activeMonths } = useFilters();

  const trend     = getTrendData(filteredStories, activeMonths);
  const toolStats = getToolUsageStats(filteredStories);

  const savedSP = globalMetrics.totalSP - globalMetrics.totalAIEffort;

  return (
    <div className="flex flex-col gap-6">
      {/* Formula banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-4 text-white">
        <div className="flex items-start gap-3">
          <Calculator className="w-5 h-5 mt-0.5 shrink-0 opacity-80" />
          <div>
            <p className="text-sm opacity-80 mb-1">Productivity Gain Formula</p>
            <p className="font-mono text-sm">
              Gain (%) = (Total Story Points − AI Effort Applied) / Total Story Points × 100
            </p>
            <p className="text-xs opacity-70 mt-1">
              Represents the percentage of effort saved by using AI tools
            </p>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard
          title="Productivity Gain"
          value={globalMetrics.productivityGain.toFixed(1)}
          suffix="%"
          subtitle="effort saved with AI"
          icon={Zap}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <KPICard
          title="Total Story Points"
          value={globalMetrics.totalSP.toLocaleString()}
          subtitle="in the selected period"
          icon={ArrowUpRight}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />
        <KPICard
          title="SP Saved with AI"
          value={savedSP.toLocaleString()}
          subtitle={`of ${globalMetrics.totalSP.toLocaleString()} total SP`}
          icon={Zap}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />
        <KPICard
          title="AI Effort Applied"
          value={globalMetrics.totalAIEffort.toLocaleString()}
          suffix=" SP"
          subtitle="residual effort with AI"
          icon={Calculator}
          iconBg="bg-slate-100"
          iconColor="text-slate-500"
        />
      </div>

      {/* Drill-down chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-slate-800 mb-1">Productivity Gain by Leader</h2>
        <p className="text-xs text-slate-400 mb-5">
          % of effort saved in stories where AI was used · Click to drill down
        </p>
        <DrillDownBarChart
          stories={filteredStories}
          metric="productivity"
          color="#10b981"
          valueSuffix="%"
          valueLabel="Gain"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Productivity trend */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-slate-800 mb-1">Productivity Trend</h2>
          <p className="text-xs text-slate-400 mb-4">Monthly productivity gain</p>
          <TrendChart
            data={trend}
            lines={[
              { key: 'productivityGain', label: 'Gain (%)', color: '#10b981' },
              { key: 'adoptionRate',     label: 'Adoption (%)', color: '#8b5cf6', },
            ]}
            height={240}
          />
        </div>

        {/* Gain by tool */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-slate-800 mb-1">Gain by Tool</h2>
          <p className="text-xs text-slate-400 mb-4">Average productivity gain per tool</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={toolStats} margin={{ top: 8, right: 48, left: -8, bottom: 4 }}>
              <CartesianGrid key="cg" strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis key="xaxis" dataKey="tool" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis
                key="yaxis"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
                domain={[0, 100]}
                tickFormatter={v => `${v}%`}
              />
              <Tooltip
                key="tooltip"
                formatter={(v: any) => [`${Number(v).toFixed(1)}%`, 'Gain']}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
              <Bar key="bar" dataKey="avgGain" name="Gain %" radius={[6, 6, 0, 0]}>
                {toolStats.map((t, idx) => (
                  <Cell key={`cell-${idx}`} fill={TOOL_COLORS[t.tool] ?? '#94a3b8'} />
                ))}
                <LabelList
                  dataKey="avgGain"
                  position="top"
                  formatter={(v: number) => `${v.toFixed(1)}%`}
                  style={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SP breakdown table */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-slate-800 mb-4">Story Points Breakdown by Tool</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs">
              <tr>
                <th className="text-left px-4 py-2.5">Tool</th>
                <th className="text-right px-4 py-2.5">Stories</th>
                <th className="text-right px-4 py-2.5">Original SP</th>
                <th className="text-right px-4 py-2.5">Gain (%)</th>
                <th className="text-right px-4 py-2.5">Tokens (M)</th>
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
                  <td className="px-4 py-3 text-right text-slate-700">—</td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                      {row.avgGain.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700">{row.tokensM.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}