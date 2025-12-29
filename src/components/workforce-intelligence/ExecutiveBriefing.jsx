"use client";

import React from "react";

export default function ExecutiveBriefing({ insights = {} }) {
  const {
    workforceHealthScore = 85,
    slaCompliance = 100,
    utilizationRate = 0,
    activeAgentsCount = 0,
    activeTasksCount = 0,
    successorsCount = 0,
    avgPipelineReadiness = 0,
    topOpportunities = []
  } = insights;

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (workforceHealthScore / 100) * circumference;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
      {/* Workforce Health Dashboard Dials */}
      <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center relative overflow-hidden group">
        <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-xl pointer-events-none" />
        
        <span className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-6 block w-full text-left">
          Workforce Health Score
        </span>

        {/* Circular SVG Gauge */}
        <div className="relative flex items-center justify-center w-36 h-36 mb-6">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="72"
              cy="72"
              r={radius}
              className="stroke-gray-100 dark:stroke-gray-850"
              strokeWidth="9"
              fill="transparent"
            />
            <circle
              cx="72"
              cy="72"
              r={radius}
              stroke="url(#workforce-gauge-gradient)"
              strokeWidth="9"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="workforce-gauge-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#3b82f6" }} />
                <stop offset="100%" style={{ stopColor: "#8b5cf6" }} />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{workforceHealthScore}</span>
            <span className="text-[9px] font-black uppercase tracking-wider text-gray-450 dark:text-gray-500">INDEX</span>
          </div>
        </div>

        {/* Quick status grids */}
        <div className="grid grid-cols-2 gap-3.5 w-full mt-2">
          <div className="p-3 bg-gray-50/50 dark:bg-gray-950/40 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl flex flex-col text-left">
            <span className="text-[8px] font-black uppercase tracking-wider text-gray-450 dark:text-gray-500 mb-0.5">SLA Compliance</span>
            <span className="text-xs font-black text-gray-900 dark:text-white">{slaCompliance}%</span>
          </div>

          <div className="p-3 bg-gray-50/50 dark:bg-gray-950/40 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl flex flex-col text-left">
            <span className="text-[8px] font-black uppercase tracking-wider text-gray-450 dark:text-gray-500 mb-0.5">Avg Utilization</span>
            <span className="text-xs font-black text-gray-900 dark:text-white">{utilizationRate}%</span>
          </div>
        </div>
      </div>

      {/* Leadership Pipeline Summary */}
      <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-350">
        <div className="space-y-4 w-full">
          <span className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-550 block text-left">
            Leadership Pipeline Health
          </span>

          <div className="space-y-3.5">
            <div className="flex justify-between items-center p-3 bg-gray-50/40 dark:bg-gray-950/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl">
              <div className="text-left">
                <span className="text-[10px] font-bold text-gray-900 dark:text-white block">Succession Successors</span>
                <span className="text-[9px] text-gray-450 dark:text-gray-500 mt-0.5 block">Strategic & High Potential counts</span>
              </div>
              <span className="text-base font-black text-gray-900 dark:text-white">{successorsCount} Agents</span>
            </div>

            <div className="flex justify-between items-center p-3 bg-gray-50/40 dark:bg-gray-950/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl">
              <div className="text-left">
                <span className="text-[10px] font-bold text-gray-900 dark:text-white block">Avg Pipeline Readiness</span>
                <span className="text-[9px] text-gray-450 dark:text-gray-500 mt-0.5 block">Calculated successor timeline scores</span>
              </div>
              <span className="text-base font-black text-indigo-650 dark:text-indigo-400">{avgPipelineReadiness}%</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-indigo-500/[0.02] border border-indigo-500/10 rounded-2xl text-[11px] text-gray-500 dark:text-gray-400 mt-6 leading-relaxed">
          ⚡ Pipeline consists of highly qualified, high-influence agents recommended for immediate succession shadowing roles.
        </div>
      </div>

      {/* Top Talent Matchups Opportunities */}
      <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-350">
        <div className="space-y-4 w-full">
          <span className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-550 block text-left">
            Top Talent Matchups
          </span>

          <div className="space-y-3">
            {topOpportunities.length > 0 ? (
              topOpportunities.map((match, idx) => (
                <div key={idx} className="flex justify-between items-center p-3.5 bg-gray-50/50 dark:bg-gray-950/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl">
                  <div className="text-left max-w-[150px]">
                    <span className="text-[10px] font-extrabold text-gray-900 dark:text-white truncate block">{match.opportunityTitle}</span>
                    <span className="text-[8px] font-black uppercase text-gray-450 dark:text-gray-550 block mt-0.5">{match.category} match</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold text-indigo-650 dark:text-indigo-400 block">{match.bestCandidateName}</span>
                    <span className="text-[9px] text-emerald-650 dark:text-emerald-450 font-black block mt-0.5">{match.matchPercentage}% Score</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-[11px] text-gray-450 dark:text-gray-550 italic py-6 text-center">No high-confidence matchups discovered at this time.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
