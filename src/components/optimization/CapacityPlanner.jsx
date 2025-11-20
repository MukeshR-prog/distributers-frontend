"use client";

import React from "react";

export default function CapacityPlanner({ capacityMetrics }) {
  const metrics = capacityMetrics || {
    utilizationRate: { currentValue: 0, previousValue: 0, percentageChange: 0 },
    capacityScore: { currentValue: 100, previousValue: 100, percentageChange: 0 },
    workforceEfficiencyScore: { currentValue: 100, previousValue: 100, percentageChange: 0 }
  };

  const getTrendBadge = (metricData, invertColors = false) => {
    const change = metricData.percentageChange;
    if (change === 0) {
      return (
        <span className="text-xxs font-bold text-gray-400 dark:text-gray-500">
          Stable (0%)
        </span>
      );
    }

    const isPositive = change > 0;
    const isGood = invertColors ? !isPositive : isPositive;

    const colorClass = isGood
      ? "text-emerald-600 dark:text-emerald-400"
      : "text-rose-600 dark:text-rose-450";

    const arrow = isPositive ? "↑" : "↓";

    return (
      <span className={`text-xxs font-extrabold flex items-center gap-0.5 ${colorClass}`}>
        {arrow} {Math.abs(change)}%
      </span>
    );
  };

  const cards = [
    {
      title: "Workforce Efficiency Score",
      value: `${metrics.workforceEfficiencyScore.currentValue}%`,
      trend: getTrendBadge(metrics.workforceEfficiencyScore),
      icon: (
        <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      bg: "bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400"
    },
    {
      title: "Capacity Score",
      value: `${metrics.capacityScore.currentValue}%`,
      trend: getTrendBadge(metrics.capacityScore),
      icon: (
        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      bg: "bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400"
    },
    {
      title: "Utilization Rate",
      value: `${metrics.utilizationRate.currentValue}%`,
      trend: getTrendBadge(metrics.utilizationRate, true), // lower utilization can be better, or standard
      icon: (
        <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      bg: "bg-amber-50/50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {cards.map((c, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between"
        >
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider block">
              {c.title}
            </span>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
              {c.value}
            </h3>
            <div className="flex items-center gap-1">
              {c.trend}
              <span className="text-[10px] text-gray-400 dark:text-gray-500">vs 24h ago</span>
            </div>
          </div>

          <div className={`p-3.5 rounded-2xl flex-shrink-0 ${c.bg}`}>
            {c.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
