"use client";

import React, { useMemo } from "react";

export default function WorkloadSummaryCard({ metrics = [], loading = false }) {
  const summary = useMemo(() => {
    if (!metrics || metrics.length === 0) {
      return {
        overloadedCount: 0,
        healthyCount: 0,
        averageWorkload: 0,
        reassignmentOps: 0
      };
    }

    const overloaded = metrics.filter(m => m.status === "Overloaded");
    const healthy = metrics.filter(m => m.status === "Healthy");
    const totalActiveTasks = metrics.reduce((sum, m) => sum + (m.activeTasks || 0), 0);
    const avgWorkload = totalActiveTasks / metrics.length;
    
    // Reassignment opportunities: total active tasks on overloaded agents
    const overloadedActiveTasks = overloaded.reduce((sum, m) => sum + (m.activeTasks || 0), 0);

    return {
      overloadedCount: overloaded.length,
      healthyCount: healthy.length,
      averageWorkload: Math.round(avgWorkload * 10) / 10,
      reassignmentOps: overloadedActiveTasks
    };
  }, [metrics]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 animate-pulse shadow-sm h-32">
            <div className="h-4 w-28 bg-gray-200 dark:bg-gray-800 rounded mb-4"></div>
            <div className="h-8 w-16 bg-gray-200 dark:bg-gray-800 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Overloaded Agents Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wide">Overloaded Agents</span>
          <div className="p-2.5 bg-rose-50 dark:bg-rose-950/20 rounded-xl text-rose-600 dark:text-rose-400 group-hover:bg-rose-100/50 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            {summary.overloadedCount}
          </span>
          <p className="mt-2 text-xs text-rose-650 dark:text-rose-400 font-semibold">
            Require workload balancing
          </p>
        </div>
      </div>

      {/* Healthy Agents Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wide">Healthy Agents</span>
          <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-100/50 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            {summary.healthyCount}
          </span>
          <p className="mt-2 text-xs text-emerald-650 dark:text-emerald-400 font-semibold">
            Operating within SLA targets
          </p>
        </div>
      </div>

      {/* Average Workload Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wide">Average Workload</span>
          <div className="p-2.5 bg-blue-50 dark:bg-blue-950/20 rounded-xl text-blue-600 dark:text-blue-400 group-hover:bg-blue-100/50 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            {summary.averageWorkload}
          </span>
          <p className="mt-2 text-xs text-gray-400 dark:text-gray-500 font-semibold">
            Active tasks per agent
          </p>
        </div>
      </div>

      {/* Reassignment Opportunities Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wide">Reassignment Ops</span>
          <div className="p-2.5 bg-purple-50 dark:bg-purple-950/20 rounded-xl text-purple-600 dark:text-purple-400 group-hover:bg-purple-100/50 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            {summary.reassignmentOps}
          </span>
          <p className="mt-2 text-xs text-purple-600 dark:text-purple-400 font-semibold">
            Overloaded tasks for distribution
          </p>
        </div>
      </div>
    </div>
  );
}
