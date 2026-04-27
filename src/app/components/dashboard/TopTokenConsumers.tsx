import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import { TokenConsumer } from '../../data/dataUtils';
import { TOOL_COLORS } from '../../data/mockData';

interface Props {
  data: TokenConsumer[];
}

const COLORS = ['#f59e0b', '#f97316', '#ef4444', '#ec4899', '#8b5cf6'];

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d: TokenConsumer = payload[0]?.payload;
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-lg text-sm">
      <p className="font-semibold text-slate-800 mb-1">{d.name}</p>
      <p className="text-slate-600">Tokens: <span className="font-bold text-slate-900">{d.tokensM.toFixed(2)} M</span></p>
      <p className="text-slate-400 text-xs mt-0.5">Manager: {d.managerName}</p>
      <p className="text-slate-400 text-xs">Main tool: <span style={{ color: TOOL_COLORS[d.topTool] ?? '#64748b' }} className="font-medium">{d.topTool}</span></p>
    </div>
  );
};

export function TopTokenConsumers({ data }: Props) {
  return (
    <div className="flex flex-col gap-4">
      {/* Chart */}
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 4, right: 72, left: 10, bottom: 4 }}
        >
          <CartesianGrid key="cg" strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
          <XAxis
            key="xaxis"
            type="number"
            tickFormatter={v => `${v.toFixed(1)}M`}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            key="yaxis"
            type="category"
            dataKey="name"
            width={140}
            tick={{ fontSize: 11, fill: '#475569' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip key="tooltip" content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
          <Bar key="bar" dataKey="tokensM" radius={[0, 6, 6, 0]}>
            {data.map((entry, idx) => (
              <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
            ))}
            <LabelList
              dataKey="tokensM"
              position="right"
              formatter={(v: number) => `${v.toFixed(2)}M`}
              style={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-100">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-xs">
            <tr>
              <th className="text-left px-4 py-2.5">#</th>
              <th className="text-left px-4 py-2.5">Developer</th>
              <th className="text-left px-4 py-2.5">Senior Manager</th>
              <th className="text-left px-4 py-2.5">Tool</th>
              <th className="text-right px-4 py-2.5">Tokens (M)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((dev, idx) => (
              <tr key={`row-${idx}-${dev.id}`} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <span
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold text-white"
                    style={{ background: COLORS[idx % COLORS.length] }}
                  >
                    {idx + 1}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-slate-800">{dev.name}</td>
                <td className="px-4 py-3 text-slate-500">{dev.managerName}</td>
                <td className="px-4 py-3">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-medium"
                    style={{ background: `${TOOL_COLORS[dev.topTool] ?? '#64748b'}20`, color: TOOL_COLORS[dev.topTool] ?? '#64748b' }}
                  >
                    {dev.topTool}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-bold text-slate-800">{dev.tokensM.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}