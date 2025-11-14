"use client";

import React from "react";

export default function ExecutiveKPIGrid({ metrics }) {
  const stats = metrics || {
    activeAgents: { currentValue: 0, previousValue: 0, percentageChange: 0 },
    tasksManaged: { currentValue: 0, previousValue: 0, percentageChange: 0 },
    slaCompliance: { currentValue: 100, previousValue: 100, percentageChange: 0 },
    automationSuccessRate: { currentValue: 100, previousValue: 100, percentageChange: 0 },
    aiAdoptionRate: { currentValue: 0, previousValue: 0, percentageChange: 0 }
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
      title: "Active Agents",
      value: stats.activeAgents.currentValue,
      trend: getTrendBadge(stats.activeAgents),
      icon: (
        <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      bg: "bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400"
    },
    {
      title: "Tasks Managed",
      value: stats.tasksManaged.currentValue,
      trend: getTrendBadge(stats.tasksManaged),
      icon: (
        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      bg: "bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400"
    },
    {
      title: "SLA Compliance",
      value: `${stats.slaCompliance.currentValue}%`,
      trend: getTrendBadge(stats.slaCompliance),
      icon: (
        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      bg: "bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400"
    },
    {
      title: "Automation Success",
      value: `${stats.automationSuccessRate.currentValue}%`,
      trend: getTrendBadge(stats.automationSuccessRate),
      icon: (
        <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      bg: "bg-purple-50/50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400"
    },
    {
      title: "AI Adoption Rate",
      value: `${stats.aiAdoptionRate.currentValue}%`,
      trend: getTrendBadge(stats.aiAdoptionRate),
      icon: (
        <svg className="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      bg: "bg-pink-50/50 dark:bg-pink-950/20 text-pink-600 dark:text-pink-400"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {cards.map((c, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between"
        >
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">
              {c.title}
            </span>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
              {c.value}
            </h3>
            <div className="flex items-center gap-1">
              {c.trend}
              <span className="text-[10px] text-gray-400 dark:text-gray-500">vs historical</span>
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
