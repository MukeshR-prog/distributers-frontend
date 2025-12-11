"use client";

import React from "react";

export default function ProductivityScoreCard({ score = 0, grade = "D", percentile = 0, rank = 0, totalAgents = 1, loading = false }) {
  const getGradeColor = (g) => {
    switch (g) {
      case "A+":
      case "A":
        return "from-emerald-500 to-teal-600 text-white dark:from-emerald-650 dark:to-teal-750";
      case "B":
        return "from-blue-500 to-indigo-600 text-white dark:from-blue-650 dark:to-indigo-755";
      case "C":
        return "from-amber-400 to-orange-500 text-white dark:from-amber-550 dark:to-orange-600";
      default:
        return "from-rose-500 to-red-600 text-white dark:from-rose-600 dark:to-red-700";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-350 relative overflow-hidden flex flex-col justify-between h-full group">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 -mt-8 -mr-8 w-28 h-28 bg-indigo-500/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Productivity Rating</span>
          <span className="text-3xl font-black text-gray-900 dark:text-white transition-all">
            {loading ? "..." : `${score}%`}
          </span>
        </div>
        
        {/* Grade Badge */}
        {!loading && (
          <div className={`px-4 py-2 rounded-2xl bg-gradient-to-br ${getGradeColor(grade)} shadow-sm font-black text-lg tracking-wider`}>
            {grade}
          </div>
        )}
      </div>

      {/* Score Progress Bar */}
      <div className="my-6">
        <div className="w-full bg-gray-100 dark:bg-gray-850 h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-500" 
            style={{ width: loading ? "0%" : `${score}%` }} 
          />
        </div>
      </div>

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-850 pt-4">
        <div>
          <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Leader Position</span>
          <span className="text-xs font-black text-gray-900 dark:text-white block mt-0.5">
            {loading ? "..." : `Rank #${rank} of ${totalAgents}`}
          </span>
        </div>
        <div>
          <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Division Percentile</span>
          <span className="text-xs font-black text-emerald-600 dark:text-emerald-450 block mt-0.5">
            {loading ? "..." : `Top ${100 - percentile}%`}
          </span>
        </div>
      </div>
    </div>
  );
}
