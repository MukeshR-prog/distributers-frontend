"use client";

import React, { useMemo } from "react";

export default function PerformanceScoreCard({ agent, rank, totalAgents }) {
  const { metrics, history } = agent;

  // Calculate score trend comparison with the latest historical week
  const trendData = useMemo(() => {
    if (!history || history.length === 0) {
      return { value: "No history", direction: "neutral" };
    }
    const lastWeeklyScore = history[history.length - 1].metrics.performanceScore;
    const currentScore = metrics.performanceScore;
    const diff = currentScore - lastWeeklyScore;
    
    if (diff > 0) {
      return { value: `+${diff} vs last week`, direction: "up" };
    } else if (diff < 0) {
      return { value: `${diff} vs last week`, direction: "down" };
    } else {
      return { value: "No change", direction: "neutral" };
    }
  }, [history, metrics.performanceScore]);

  // Style grade colors
  const gradeStyles = {
    "A+": "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50",
    "A": "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border-green-200 dark:border-green-900/50",
    "B": "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 border-blue-200 dark:border-blue-900/50",
    "C": "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-200 dark:border-amber-900/50",
    "D": "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 border-rose-200 dark:border-rose-900/50",
  };

  const trendClass =
    trendData.direction === "up"
      ? "text-emerald-600 dark:text-emerald-450 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30"
      : trendData.direction === "down"
      ? "text-rose-600 dark:text-rose-450 bg-rose-50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-900/30"
      : "text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-850/40 border-gray-100 dark:border-gray-850/40";

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800 gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">{agent.name}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">{agent.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 text-sm font-black border rounded-full ${gradeStyles[metrics.grade] || gradeStyles["D"]}`}>
            Grade {metrics.grade}
          </span>
          <span className="text-xs font-bold text-gray-500 dark:text-gray-455 bg-gray-100 dark:bg-gray-850 px-3 py-1 rounded-full">
            Rank #{rank} of {totalAgents}
          </span>
        </div>
      </div>

      {/* Primary KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-b border-gray-100 dark:border-gray-800">
        <div className="space-y-1">
          <span className="text-xxs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Performance Score</span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">{metrics.performanceScore}</span>
            <span className="text-sm font-semibold text-gray-400 dark:text-gray-550">/ 100</span>
          </div>
          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xxs font-bold border ${trendClass} mt-1`}>
            {trendData.direction === "up" && (
              <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            )}
            {trendData.direction === "down" && (
              <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            )}
            {trendData.value}
          </span>
        </div>

        <div className="space-y-1">
          <span className="text-xxs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">SLA Compliance</span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">{metrics.slaComplianceRate}%</span>
          </div>
          <span className="text-xxs font-semibold text-gray-400 dark:text-gray-500 block">Target: 80%+</span>
        </div>

        <div className="space-y-1">
          <span className="text-xxs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Avg Resolution Time</span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">{metrics.averageResolutionTime}h</span>
          </div>
          <span className="text-xxs font-semibold text-gray-400 dark:text-gray-500 block">Lower is better</span>
        </div>
      </div>

      {/* Secondary Progress Metrics */}
      <div className="pt-6 space-y-4">
        {/* Completion Rate */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-gray-600 dark:text-gray-400">Completion Rate</span>
            <span className="text-gray-900 dark:text-white">{metrics.completionRate}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${metrics.completionRate}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xxs text-gray-400 dark:text-gray-550 font-semibold">
            <span>{metrics.completedTasks} Completed</span>
            <span>{metrics.totalAssigned} Total Tasks</span>
          </div>
        </div>

        {/* Critical Task Handling */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-gray-600 dark:text-gray-400">Critical Task Handling</span>
            <span className="text-gray-900 dark:text-white">{metrics.criticalTaskHandlingRate}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-amber-500 dark:bg-amber-400 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${metrics.criticalTaskHandlingRate}%` }}
            ></div>
          </div>
        </div>

        {/* Activity Participation */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-gray-600 dark:text-gray-400">Activity Participation</span>
            <span className="text-gray-900 dark:text-white">{metrics.activityParticipationRate}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-emerald-500 dark:bg-emerald-450 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${metrics.activityParticipationRate}%` }}
            ></div>
          </div>
        </div>

        {/* Overdue Percentage */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-gray-600 dark:text-gray-400">Overdue Task Percentage</span>
            <span className="text-rose-600 dark:text-rose-400 font-extrabold">{metrics.overduePercentage}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-rose-500 dark:bg-rose-500 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${metrics.overduePercentage}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
