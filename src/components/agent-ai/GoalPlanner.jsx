"use client";

import React, { memo } from "react";

function GoalPlanner({ goals = [], loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[160px]">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/3 mb-4" />
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-5/6" />
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-4/5" />
        </div>
      </div>
    );
  }

  const getDifficultyColor = (diff) => {
    const d = (diff || "medium").toLowerCase();
    switch (d) {
      case "easy":
        return "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 border border-emerald-100 dark:border-emerald-500/20";
      case "hard":
        return "bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-455 border border-rose-100 dark:border-rose-500/20";
      case "medium":
      default:
        return "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-455 border border-amber-100 dark:border-amber-500/20";
    }
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-555 uppercase tracking-widest flex items-center gap-1.5 mb-4">
          <svg className="w-4 h-4 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
          </svg>
          Next Week Goals
        </h3>
        
        {goals.length === 0 ? (
          <p className="text-xs text-gray-400 dark:text-gray-550 italic font-semibold">No upcoming goals planned yet.</p>
        ) : (
          <ul className="space-y-3">
            {goals.map((g, idx) => {
              // Handle both raw strings and goal objects gracefully
              const goalText = typeof g === 'string' ? g : g.goal;
              const difficulty = typeof g === 'string' ? 'medium' : g.difficulty || 'medium';
              const impact = typeof g === 'string' ? 10 : g.estimatedImpact || 10;

              return (
                <li key={idx} className="flex flex-col gap-1.5 p-3 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-100/50 dark:border-gray-850 rounded-2xl">
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-lg bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5">
                      ⚑
                    </span>
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed flex-1">
                      {goalText}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-1.5 justify-end">
                    <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider ${getDifficultyColor(difficulty)}`}>
                      {difficulty}
                    </span>
                    <span className="text-[8px] font-black text-violet-600 dark:text-violet-400 border border-violet-500/10 dark:border-violet-500/25 px-1.5 py-0.5 rounded uppercase tracking-wider">
                      Impact: +{impact}%
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default memo(GoalPlanner);
