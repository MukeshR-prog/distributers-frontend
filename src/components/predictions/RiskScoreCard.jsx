"use client";

import React from "react";

export default function RiskScoreCard({ agent, rank, totalAgents }) {
  const { metrics } = agent;

  // Style helper for risk categories
  const categoryStyles = {
    "Critical Risk": "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 border-rose-200 dark:border-rose-900/50",
    "High Risk": "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-200 dark:border-amber-900/50",
    "Medium Risk": "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 border-blue-200 dark:border-blue-900/50",
    "Low Risk": "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50",
  };

  const currentCategoryStyle = categoryStyles[metrics.riskCategory] || categoryStyles["Low Risk"];

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      {/* Header Profile */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800 gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">{agent.name}</h3>
          <p className="text-xs text-gray-550 dark:text-gray-400">{agent.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 text-sm font-black border rounded-full ${currentCategoryStyle}`}>
            {metrics.riskCategory}
          </span>
          <span className="text-xs font-bold text-gray-500 dark:text-gray-450 bg-gray-100 dark:bg-gray-850 px-3 py-1 rounded-full">
            Rank #{rank} of {totalAgents}
          </span>
        </div>
      </div>

      {/* Main KPI metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-b border-gray-100 dark:border-gray-800">
        <div className="space-y-1">
          <span className="text-xxs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Predictive Risk Score</span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">{metrics.riskScore}</span>
            <span className="text-sm font-semibold text-gray-400 dark:text-gray-550">/ 100</span>
          </div>
          <span className="text-xxs font-semibold text-gray-400 dark:text-gray-500 block">Weighted average</span>
        </div>

        <div className="space-y-1">
          <span className="text-xxs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-widest block">Active Workload</span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">{metrics.activeTasks}</span>
          </div>
          <span className="text-xxs font-semibold text-gray-400 dark:text-gray-550 block">Tasks in progress</span>
        </div>

        <div className="space-y-1">
          <span className="text-xxs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-widest block">SLA Breaches Imminent</span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-rose-600 dark:text-rose-400 tracking-tight">{metrics.approachingTasks}</span>
          </div>
          <span className="text-xxs font-semibold text-gray-450 dark:text-gray-500 block">&lt; 24 hours remaining</span>
        </div>
      </div>

      {/* Progress metrics */}
      <div className="pt-6 space-y-4">
        {/* SLA Breach Probability */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-gray-650 dark:text-gray-400">SLA Breach Probability</span>
            <span className="text-gray-900 dark:text-white">{metrics.slaBreachProbability}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-rose-500 dark:bg-rose-500 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${metrics.slaBreachProbability}%` }}
            ></div>
          </div>
        </div>

        {/* Escalation Risk */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-gray-650 dark:text-gray-400">Escalation Risk</span>
            <span className="text-gray-900 dark:text-white">{metrics.escalationRisk}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-amber-500 dark:bg-amber-450 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${metrics.escalationRisk}%` }}
            ></div>
          </div>
        </div>

        {/* Agent Overload Risk */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-gray-650 dark:text-gray-400">Agent Capacity Overload Risk</span>
            <span className="text-gray-900 dark:text-white">{metrics.agentOverloadRisk}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${metrics.agentOverloadRisk}%` }}
            ></div>
          </div>
        </div>

        {/* Distribution Risk */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-gray-650 dark:text-gray-400">Task Priority Distribution Risk</span>
            <span className="text-gray-900 dark:text-white">{metrics.distributionRisk}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-500 dark:bg-indigo-450 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${metrics.distributionRisk}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
