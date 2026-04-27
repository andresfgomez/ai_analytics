import React from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LabelList,
} from 'recharts';
import { ToolStat } from '../../data/dataUtils';
import { TOOL_COLORS } from '../../data/mockData';

interface Props { data: ToolStat[]; }

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  if (percent < 0.06) return null;
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d: ToolStat = payload[0]?.payload;
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-lg text-sm">
      <p className="font-semibold mb-1" style={{ color: TOOL_COLORS[d.tool] }}>{d.tool}</p>
      <p className="text-slate-600">Stories: <span className="font-bold text-slate-900">{d.stories}</span></p>
      <p className="text-slate-600">Tokens: <span className="font-bold text-slate-900">{d.tokensM.toFixed(1)}M</span></p>
      <p className="text-slate-600">Avg gain: <span className="font-bold text-emerald-600">{d.avgGain.toFixed(1)}%</span></p>
      <p className="text-slate-600">Active devs: <span className="font-bold text-slate-900">{d.adoptedDevs}</span></p>
    </div>
  );
};

export function ToolUsageCharts({ data }: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Donut – stories distribution */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h3 className="text-slate-700 mb-4">Stories by Tool</h3>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              key="pie-stories"
              data={data}
              dataKey="stories"
              nameKey="tool"
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={95}
              labelLine={false}
              label={renderCustomizedLabel}
            >
              {data.map((entry, idx) => (
                <Cell key={`pie-cell-${idx}`} fill={TOOL_COLORS[entry.tool] ?? '#94a3b8'} />
              ))}
            </Pie>
            <Tooltip key="tooltip" content={<CustomTooltip />} />
            <Legend
              key="legend"
              formatter={(value) => <span className="text-xs text-slate-600">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar – tokens by tool */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h3 className="text-slate-700 mb-4">Tokens Consumed by Tool (M)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} margin={{ top: 8, right: 48, left: -8, bottom: 4 }}>
            <CartesianGrid key="cg" strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis key="xaxis" dataKey="tool" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis key="yaxis" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}M`} />
            <Tooltip key="tooltip" content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
            <Bar key="bar" dataKey="tokensM" radius={[6, 6, 0, 0]}>
              {data.map((entry, idx) => (
                <Cell key={`bar-cell-${idx}`} fill={TOOL_COLORS[entry.tool] ?? '#94a3b8'} />
              ))}
              <LabelList
                dataKey="tokensM"
                position="top"
                formatter={(v: number) => `${v.toFixed(1)}M`}
                style={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary table */}
      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h3 className="text-slate-700 mb-4">Tool Summary</h3>
        <div className="overflow-x-auto">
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
              {data.map((row, idx) => (
                <tr key={`row-${idx}-${row.tool}`} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ background: TOOL_COLORS[row.tool] ?? '#94a3b8' }} />
                      <span className="font-medium text-slate-800">{row.tool}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700">{row.stories.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-slate-700">{row.tokensM.toFixed(1)}</td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-semibold text-emerald-600">{row.avgGain.toFixed(1)}%</span>
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700">{row.adoptedDevs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}