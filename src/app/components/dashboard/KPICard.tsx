import React from 'react';
import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  trend?: { value: number; label: string };
  suffix?: string;
}

export function KPICard({ title, value, subtitle, icon: Icon, iconBg, iconColor, trend, suffix }: KPICardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-slate-500 uppercase tracking-wide">{title}</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl text-slate-900" style={{ fontWeight: 700 }}>{value}</span>
            {suffix && <span className="text-sm text-slate-500">{suffix}</span>}
          </div>
          {subtitle && <span className="text-xs text-slate-400">{subtitle}</span>}
        </div>
        <div className={`${iconBg} p-3 rounded-xl`}>
          <Icon className={`${iconColor} w-5 h-5`} />
        </div>
      </div>
      {trend && (
        <div className="flex items-center gap-1.5 pt-1 border-t border-slate-100">
          <span
            className={`text-xs font-semibold ${trend.value >= 0 ? 'text-emerald-600' : 'text-red-500'}`}
          >
            {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value).toFixed(1)}%
          </span>
          <span className="text-xs text-slate-400">{trend.label}</span>
        </div>
      )}
    </div>
  );
}
