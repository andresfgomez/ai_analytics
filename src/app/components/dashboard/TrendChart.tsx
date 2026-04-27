import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { TrendPoint } from '../../data/dataUtils';

interface TrendChartProps {
  data: TrendPoint[];
  lines: {
    key: keyof TrendPoint;
    label: string;
    color: string;
    suffix?: string;
  }[];
  height?: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-lg text-sm">
      <p className="font-semibold text-slate-700 mb-2">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={`tooltip-item-${i}`} className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: p.color }} />
          <span className="text-slate-600">{p.name}:</span>
          <span className="font-bold text-slate-900">{typeof p.value === 'number' ? p.value.toFixed(1) : p.value}</span>
        </p>
      ))}
    </div>
  );
};

export function TrendChart({ data, lines, height = 260 }: TrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: -8, bottom: 4 }}>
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
        <Tooltip key="tooltip" content={<CustomTooltip />} />
        <Legend key="legend" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        {lines.map((l, idx) => (
          <Line
            key={`line-${idx}`}
            type="monotone"
            dataKey={l.key as string}
            name={l.label}
            stroke={l.color}
            strokeWidth={2.5}
            dot={{ r: 4, fill: l.color, strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
