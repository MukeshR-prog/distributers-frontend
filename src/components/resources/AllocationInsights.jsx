"use client";

import React from "react";

export default function AllocationInsights({ teams, recommendations }) {
  const getPriorityBadge = (prio) => {
    const base = "text-[9px] font-black uppercase px-2 py-0.5 rounded border tracking-wider";
    switch (prio?.toLowerCase()) {
      case "critical":
        return `${base} bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-450 border-rose-500/20 animate-pulse`;
      case "high":
        return `${base} bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border-amber-500/20`;
      case "medium":
        return `${base} bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border-blue-500/20`;
      default:
        return `${base} bg-gray-50 dark:bg-gray-800 text-gray-650 dark:text-gray-300 border-gray-500/10`;
    }
  };

  const teamList = teams || [];
  const recs = recommendations || [];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
        <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          Allocation Insights & AI Suggestions
        </h2>
        <p className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase tracking-widest mt-0.5">
          AI-assisted staffing restructuring and team health audits
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Team Health Scores */}
        <div className="lg:col-span-1 border border-gray-100 dark:border-gray-850 bg-gray-50/10 dark:bg-gray-950/5 rounded-2xl p-4 space-y-4">
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-wider block">Team Health Scores</span>
          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
            {teamList.map((team) => (
              <div key={team._id} className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 p-3 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-black text-gray-850 dark:text-gray-200 block">{team.name}</span>
                  <span className="text-[9px] text-gray-400 uppercase font-semibold">{team.department}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black text-indigo-650 dark:text-indigo-400">{team.performanceScore}%</span>
                  <span className="text-[8px] text-gray-400 block uppercase font-bold">Health Score</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Capacity Loading metrics */}
        <div className="lg:col-span-2 border border-gray-100 dark:border-gray-850 bg-gray-50/10 dark:bg-gray-950/5 rounded-2xl p-4 space-y-4">
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-wider block">Capacity Load Distributions</span>
          <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
            {teamList.map((team) => (
              <div key={team._id} className="space-y-1">
                <div className="flex items-center justify-between text-xxs font-bold">
                  <span className="text-gray-700 dark:text-gray-300">{team.name}</span>
                  <span className="text-gray-500">{team.utilizationRate}% Load ({team.members?.length || 0} agents)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <div 
                    style={{ width: `${Math.min(100, team.utilizationRate)}%` }} 
                    className={`h-full rounded-full ${
                      team.utilizationRate > 85 
                        ? "bg-rose-500" 
                        : team.utilizationRate < 50 
                        ? "bg-blue-500" 
                        : "bg-emerald-500"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Suggestions Board */}
      <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-850">
        <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest block">AI Allocation Suggestions</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recs.length === 0 ? (
            <div className="col-span-full h-24 flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest border border-dashed border-gray-150 dark:border-gray-850 rounded-xl">
              No structuring recommendations generated
            </div>
          ) : (
            recs.map((rec, i) => (
              <div key={i} className="p-4 border border-gray-100 dark:border-gray-850 bg-gray-50/15 dark:bg-gray-950/10 rounded-xl space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {getPriorityBadge(rec.priority)}
                    <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/15 uppercase">
                      {rec.type || "reallocation"}
                    </span>
                  </div>
                </div>

                <p className="text-xs font-bold text-gray-850 dark:text-gray-150 leading-relaxed">
                  {rec.reason}
                </p>

                <div className="text-xxs font-semibold text-gray-550 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 p-2.5 rounded-lg space-y-1.5">
                  <p className="leading-relaxed">
                    <span className="font-extrabold uppercase text-[8px] text-gray-400 block mb-0.5">Proposed Restructure:</span>
                    Move {rec.taskCount} tasks from {rec.sourceTeamName} to {rec.targetTeamName}
                  </p>
                  <p className="leading-relaxed border-t border-gray-100 dark:border-gray-850/80 pt-2">
                    <span className="font-extrabold uppercase text-[8px] text-gray-400 block mb-0.5">Expected SLA Gain:</span>
                    {rec.expectedImpact}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
