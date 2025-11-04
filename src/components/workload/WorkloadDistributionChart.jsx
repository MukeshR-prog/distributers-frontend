"use client";

import React, { useMemo } from "react";

export default function WorkloadDistributionChart({ metrics = [], loading = false }) {
  const chartData = useMemo(() => {
    if (!metrics || metrics.length === 0) return [];
    
    // Sort agents by active tasks descending to display busiest agents at the top
    const sorted = [...metrics].sort((a, b) => (b.activeTasks || 0) - (a.activeTasks || 0));
    
    // Find the maximum value to scale the progress bars correctly
    const maxActive = Math.max(...sorted.map(m => m.activeTasks || 0), 1);
    
    return sorted.map(item => ({
      ...item,
      activePercent: ((item.activeTasks || 0) / maxActive) * 100,
      overduePercent: ((item.overdueTasks || 0) / maxActive) * 100,
      criticalPercent: ((item.criticalTasks || 0) / maxActive) * 100
    }));
  }, [metrics]);

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm animate-pulse h-96">
        <div className="h-4 w-40 bg-gray-200 dark:bg-gray-800 rounded mb-2"></div>
        <div className="h-3 w-72 bg-gray-200 dark:bg-gray-800 rounded mb-8"></div>
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-3.5 w-24 bg-gray-200 dark:bg-gray-800 rounded"></div>
              <div className="h-6 w-full bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
      <div>
        <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1">Agent Workload Allocations</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">Compare active workload distributions against overdue and critical thresholds.</p>
      </div>

      <div className="space-y-6 max-h-[350px] overflow-y-auto pr-2 scrollbar-thin">
        {chartData.length > 0 ? (
          chartData.map((agent) => (
            <div key={agent.agentId} className="space-y-2 group">
              {/* Labels & Counts */}
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {agent.name}
                </span>
                <div className="flex items-center gap-3 font-semibold text-gray-900 dark:text-white">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    <span>{agent.activeTasks} active</span>
                  </span>
                  {agent.overdueTasks > 0 && (
                    <span className="flex items-center gap-1 text-rose-600 dark:text-rose-450">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                      <span>{agent.overdueTasks} overdue</span>
                    </span>
                  )}
                  {agent.criticalTasks > 0 && (
                    <span className="flex items-center gap-1 text-purple-600 dark:text-purple-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                      <span>{agent.criticalTasks} critical</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Progress Visualizer Grid */}
              <div className="space-y-1.5">
                {/* Active workload bar */}
                <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden relative">
                  <div
                    className="bg-blue-600 dark:bg-blue-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${agent.activePercent}%` }}
                  ></div>
                </div>
                
                {/* Sub-metrics secondary micro-bars (only shown if they have values) */}
                {(agent.overdueTasks > 0 || agent.criticalTasks > 0) && (
                  <div className="flex gap-2 w-full pl-0.5">
                    {agent.overdueTasks > 0 && (
                      <div className="flex-1 bg-gray-50 dark:bg-gray-950/40 border border-gray-100 dark:border-gray-800/80 rounded p-1.5 flex items-center justify-between text-[10px]">
                        <span className="text-gray-400 font-medium">Overdue Impact</span>
                        <div className="flex items-center gap-2 flex-grow max-w-[50%] ml-2">
                          <div className="w-full bg-gray-200 dark:bg-gray-800 h-1 rounded-full overflow-hidden">
                            <div className="bg-rose-500 h-full rounded-full" style={{ width: `${agent.overduePercent}%` }}></div>
                          </div>
                          <span className="font-bold text-rose-600 dark:text-rose-400">{agent.overdueTasks}</span>
                        </div>
                      </div>
                    )}
                    {agent.criticalTasks > 0 && (
                      <div className="flex-1 bg-gray-50 dark:bg-gray-950/40 border border-gray-100 dark:border-gray-800/80 rounded p-1.5 flex items-center justify-between text-[10px]">
                        <span className="text-gray-400 font-medium">Critical Burden</span>
                        <div className="flex items-center gap-2 flex-grow max-w-[50%] ml-2">
                          <div className="w-full bg-gray-200 dark:bg-gray-800 h-1 rounded-full overflow-hidden">
                            <div className="bg-purple-500 h-full rounded-full" style={{ width: `${agent.criticalPercent}%` }}></div>
                          </div>
                          <span className="font-bold text-purple-650 dark:text-purple-400">{agent.criticalTasks}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="h-full flex items-center justify-center text-sm text-gray-400 dark:text-gray-500 font-medium py-12">
            No active agent workload data recorded.
          </div>
        )}
      </div>
    </div>
  );
}
