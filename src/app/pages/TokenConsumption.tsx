import React from 'react';
import { Coins, TrendingUp, Users, Zap } from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import { KPICard } from '../components/dashboard/KPICard';
import { DrillDownBarChart } from '../components/dashboard/DrillDownBarChart';
import { TrendChart } from '../components/dashboard/TrendChart';
import { TopTokenConsumers } from '../components/dashboard/TopTokenConsumers';
import { getTrendData, getTopTokenConsumers } from '../data/dataUtils';

export function TokenConsumption() {
  const { filteredStories, globalMetrics, activeMonths } = useFilters();

  const trend        = getTrendData(filteredStories, activeMonths);
  const topConsumers = getTopTokenConsumers(filteredStories, 5);

  const avgTokensPerAIStory = globalMetrics.aiAdopted > 0
    ? (globalMetrics.totalTokens / globalMetrics.aiAdopted / 1000).toFixed(0)
    : '0';

  return (
    <div className="flex flex-col gap-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard
          title="Total Tokens Consumed"
          value={globalMetrics.totalTokensM.toFixed(1)}
          suffix="M"
          subtitle="millions of tokens"
          icon={Coins}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />
        <KPICard
          title="Avg per AI Story"
          value={avgTokensPerAIStory}
          suffix="K"
          subtitle="tokens per AI story"
          icon={Zap}
          iconBg="bg-orange-50"
          iconColor="text-orange-500"
        />
        <KPICard
          title="Stories with Consumption"
          value={globalMetrics.aiAdopted.toLocaleString()}
          subtitle="stories with recorded tokens"
          icon={TrendingUp}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />
        <KPICard
          title="Active Developers"
          value={new Set(filteredStories.filter(s => s.aiAdopted).map(s => s.developerId)).size}
          subtitle="using AI tools"
          icon={Users}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />
      </div>

      {/* Top 5 consumers */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-slate-800 mb-1">Top 5 Developers by Token Consumption</h2>
        <p className="text-xs text-slate-400 mb-5">Accumulated over the selected period</p>
        <TopTokenConsumers data={topConsumers} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Token trend */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-slate-800 mb-1">Token Consumption Trend</h2>
          <p className="text-xs text-slate-400 mb-4">Millions of tokens per month</p>
          <TrendChart
            data={trend}
            lines={[
              { key: 'totalTokensM', label: 'Tokens (M)', color: '#f59e0b' },
            ]}
            height={240}
          />
        </div>

        {/* Drill-down: tokens by leader */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-slate-800 mb-1">Tokens by Leader</h2>
          <p className="text-xs text-slate-400 mb-4">Millions of tokens · Click to drill down</p>
          <DrillDownBarChart
            stories={filteredStories}
            metric="tokens"
            color="#f59e0b"
            valueSuffix=""
            formatValue={v => `${v.toFixed(2)}M`}
            valueLabel="Tokens"
          />
        </div>
      </div>

      {/* Token × adoption combo trend */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-slate-800 mb-1">Correlation: Tokens vs Adoption</h2>
        <p className="text-xs text-slate-400 mb-4">Does token consumption grow alongside adoption?</p>
        <TrendChart
          data={trend}
          lines={[
            { key: 'adoptionRate',  label: 'AI Adoption (%)',  color: '#8b5cf6' },
            { key: 'totalTokensM',  label: 'Tokens (M)',       color: '#f59e0b' },
          ]}
          height={240}
        />
      </div>
    </div>
  );
}