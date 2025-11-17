"use client";

import React from "react";

export default function LiveMetricsGrid({ metrics }) {
  const stats = metrics || {
    activeAgentsOnline: 0,
    activeTasks: 0,
    criticalTasks: 0,
    slaCompliance: 100,
    openRisks: 0
  };

  const cards = [
    {
      title: "Online Agents",
      value: stats.activeAgentsOnline,
      description: "Sockets connected to agent rooms",
      icon: (
        <svg className="w-5 h-5 text-indigo-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bg: "bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400"
    },
    {
      title: "Active Tasks",
      value: stats.activeTasks,
      description: "Pending or in-progress tasks",
      icon: (
        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      bg: "bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400"
    },
    {
      title: "Critical Tasks",
      value: stats.criticalTasks,
      description: "High priority active tasks",
      icon: (
        <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      bg: "bg-rose-50/50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400"
    },
    {
      title: "SLA Compliance",
      value: `${stats.slaCompliance}%`,
      description: "Ratio of met/total targets",
      icon: (
        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      bg: "bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400"
    },
    {
      title: "Open Risks",
      value: stats.openRisks,
      description: "Agents displaying elevated risk",
      icon: (
        <svg className="w-5 h-5 text-amber-500 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      bg: "bg-amber-50/50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
      {cards.map((c, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">
              {c.title}
            </span>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
              {c.value}
            </h3>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
              {c.description}
            </p>
          </div>

          <div className={`p-3.5 rounded-2xl flex-shrink-0 ${c.bg}`}>
            {c.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
