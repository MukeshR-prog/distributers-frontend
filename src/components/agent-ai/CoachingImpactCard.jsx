"use client";

import React, { memo } from "react";

function CoachingImpactCard({
  recommendationsFollowed = 0,
  goalsAchieved = 0,
  productivityImprovement = 0,
  rankImprovement = 0,
  loading = false
}) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[300px]">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/3 mb-6" />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 bg-gray-200 dark:bg-gray-850 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest flex items-center gap-1.5 mb-6">
          <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          Coaching Impact Metrics
        </h3>

        <div className="grid grid-cols-2 gap-4">
          {/* Recommendations Followed */}
          <div className="bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl p-4 flex flex-col justify-between hover:shadow-sm transition-all duration-200">
            <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Recommendations Followed</span>
            <span className="text-xl font-black text-indigo-600 dark:text-indigo-400 mt-2 block">
              {recommendationsFollowed}
            </span>
          </div>

          {/* Goals Achieved */}
          <div className="bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl p-4 flex flex-col justify-between hover:shadow-sm transition-all duration-200">
            <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Goals Achieved</span>
            <span className="text-xl font-black text-violet-600 dark:text-violet-400 mt-2 block">
              {goalsAchieved}
            </span>
          </div>

          {/* Productivity Improvement */}
          <div className="bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl p-4 flex flex-col justify-between hover:shadow-sm transition-all duration-200">
            <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Productivity Improvement</span>
            <span className="text-xl font-black text-emerald-600 dark:text-emerald-450 mt-2 block">
              {productivityImprovement > 0 ? `+${productivityImprovement}%` : `${productivityImprovement}%`}
            </span>
          </div>

          {/* Rank Improvement */}
          <div className="bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl p-4 flex flex-col justify-between hover:shadow-sm transition-all duration-200">
            <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Rank Movement</span>
            <span className={`text-xl font-black mt-2 block ${rankImprovement > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-gray-400 dark:text-gray-500"}`}>
              {rankImprovement > 0 ? `↑ ${rankImprovement}` : rankImprovement === 0 ? "Steady" : `↓ ${Math.abs(rankImprovement)}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(CoachingImpactCard);
