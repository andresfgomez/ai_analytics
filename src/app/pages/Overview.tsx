import React from 'react';
import {
  BookOpen, Brain, Zap, Coins,
} from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import { KPICard } from '../components/dashboard/KPICard';
import { TrendChart } from '../components/dashboard/TrendChart';
import { DrillDownBarChart } from '../components/dashboard/DrillDownBarChart';
import { TopTokenConsumers } from '../components/dashboard/TopTokenConsumers';
import { getTrendData, getTopTokenConsumers } from '../data/dataUtils';

export function Overview() {
  const { filteredStories, globalMetrics, activeMonths } = useFilters();

  const trend         = getTrendData(filteredStories, activeMonths);
  const topConsumers  = getTopTokenConsumers(filteredStories, 5);

  // month-over-month comparison
  const prevMonthStories = filteredStories.filter(s => s.month === activeMonths[activeMonths.length - 2]);
  const currMonthStories = filteredStories.filter(s => s.month === activeMonths[activeMonths.length - 1]);
  const prevAdopt = prevMonthStories.length > 0
    ? (prevMonthStories.filter(s => s.aiAdopted).length / prevMonthStories.length) * 100
    : 0;
  const currAdopt = currMonthStories.length > 0
    ? (currMonthStories.filter(s => s.aiAdopted).length / currMonthStories.length) * 100
    : 0;

  return (
    <div className="flex flex-col gap-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard
          title="Total User Stories"
          value={globalMetrics.total.toLocaleString()}
          subtitle={`${globalMetrics.aiAdopted} with AI adopted`}
          icon={BookOpen}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />
        <KPICard
          title="AI Adoption"
          value={globalMetrics.adoptionRate.toFixed(1)}
          suffix="%"
          subtitle="of stories using AI"
          icon={Brain}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
          trend={{ value: currAdopt - prevAdopt, label: 'vs previous month' }}
        />
        <KPICard
          title="Productivity Gain"
          value={globalMetrics.productivityGain.toFixed(1)}
          suffix="%"
          subtitle="effort reduced with AI"
          icon={Zap}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <KPICard
          title="Tokens Consumed"
          value={globalMetrics.totalTokensM.toFixed(1)}
          suffix="M"
          subtitle="total tokens"
          icon={Coins}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />
      </div>

      {/* Trend chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-slate-800 mb-1">Overall Trend</h2>
        <p className="text-xs text-slate-400 mb-4">AI adoption and productivity by month</p>
        <TrendChart
          data={trend}
          lines={[
            { key: 'adoptionRate',     label: 'AI Adoption (%)',        color: '#8b5cf6' },
            { key: 'productivityGain', label: 'Productivity Gain (%)', color: '#10b981' },
          ]}
          height={260}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Drill-down: adoption */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-slate-800 mb-1">Adoption by Leader</h2>
          <p className="text-xs text-slate-400 mb-4">Click a bar to drill down</p>
          <DrillDownBarChart
            stories={filteredStories}
            metric="adoption"
            valueSuffix="%"
            valueLabel="Adoption"
          />
        </div>

        {/* Top 5 token consumers */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-slate-800 mb-1">Top 5 Token Consumers</h2>
          <p className="text-xs text-slate-400 mb-4">Developers with highest consumption</p>
          <TopTokenConsumers data={topConsumers} />
        </div>
      </div>
    </div>
  );
}