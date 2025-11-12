"use client";

import React from "react";

export default function AutomationMetricsCard({ metrics, loading }) {
  const stats = metrics || {
    totalRules: 0,
    activeRules: 0,
    executionsToday: 0,
    failedExecutions: 0,
    successRate: 100,
    averageRuntime: 0
  };

  const cards = [
    {
      title: "Total Rules",
      value: stats.totalRules,
      trend: "Configured triggers",
      icon: (
        <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
      bg: "bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400"
    },
    {
      title: "Active Rules",
      value: stats.activeRules,
      trend: `${stats.totalRules - stats.activeRules} rules paused`,
      icon: (
        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bg: "bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400"
    },
    {
      title: "Executions Today",
      value: stats.executionsToday,
      trend: `Success rate: ${stats.successRate}%`,
      icon: (
        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      bg: "bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400"
    },
    {
      title: "Failed Runs",
      value: stats.failedExecutions,
      trend: `Average runtime: ${stats.averageRuntime}ms`,
      icon: (
        <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      bg: "bg-rose-50/50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-450"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((c, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between"
        >
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider block">
              {c.title}
            </span>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              {loading ? "..." : c.value}
            </h3>
            <span className="text-xxs font-semibold text-gray-450 dark:text-gray-500 block">
              {c.trend}
            </span>
          </div>

          <div className={`p-3.5 rounded-2xl flex-shrink-0 ${c.bg}`}>
            {c.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
