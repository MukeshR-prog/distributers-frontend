"use client";

import React, { memo } from "react";

function CoachingSummaryCard({
  summary = "",
  confidence = "high",
  focusArea = "",
  motivationMessage = "",
  improvement = null,
  loading = false
}) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[220px] flex flex-col justify-between">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/3 mb-4" />
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-full" />
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-5/6" />
        </div>
        <div className="h-8 bg-gray-200 dark:bg-gray-850 rounded w-1/2 mt-4" />
      </div>
    );
  }

  // Check if rank or productivity improved
  const didImprove = improvement && (
    improvement.direction === 'up' ||
    (improvement.rankMovement && improvement.rankMovement > 0) ||
    improvement.improvementPercent > 0
  );

  const getConfidenceColor = (conf) => {
    const c = (conf || "high").toLowerCase();
    switch (c) {
      case "high":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20";
      case "medium":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20";
      case "low":
      default:
        return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20";
    }
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col gap-5 h-full transition-all duration-300 hover:shadow-md">
      
      {/* Top Header & Confidence Badge */}
      <div className="flex items-center justify-between">
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest flex items-center gap-1.5">
          <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          Weekly Performance Summary
        </h3>
        
        <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full border tracking-widest ${getConfidenceColor(confidence)}`}>
          Confidence: {confidence}
        </span>
      </div>

      {/* Dynamic Success Celebration */}
      {didImprove && (
        <div className="flex items-center gap-2 p-3 bg-gradient-to-r from-emerald-500/10 to-indigo-500/10 dark:from-emerald-500/20 dark:to-indigo-500/20 border border-emerald-500/20 rounded-2xl animate-pulse">
          <span className="text-base">🏆</span>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Achievement unlocked: Performance improved this week!
          </span>
        </div>
      )}

      {/* Core Summary Paragraph */}
      <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed">
        {summary || "Your coach is analyzing your work pattern. Complete tasks to receive summaries."}
      </p>

      {/* Focus Area Highlight */}
      {focusArea && (
        <div className="bg-indigo-50/50 dark:bg-indigo-950/10 border-l-4 border-indigo-500 rounded-r-xl p-3">
          <span className="text-[9px] font-black text-indigo-500 dark:text-indigo-400 uppercase tracking-widest block mb-0.5">Focus Area</span>
          <span className="text-xs font-bold text-gray-800 dark:text-gray-200">
            {focusArea}
          </span>
        </div>
      )}

      {/* Motivation Quote */}
      {motivationMessage && (
        <div className="mt-auto border-t border-gray-100 dark:border-gray-850 pt-4 flex gap-2.5 items-start">
          <span className="text-lg text-gray-300 dark:text-gray-750 font-serif leading-none">“</span>
          <p className="text-xs font-semibold italic text-gray-500 dark:text-gray-400 leading-relaxed">
            {motivationMessage}
          </p>
        </div>
      )}

    </div>
  );
}

export default memo(CoachingSummaryCard);
