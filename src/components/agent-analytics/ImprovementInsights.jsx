"use client";

import React from "react";

export default function ImprovementInsights({ improvement = {}, loading = false }) {
  const {
    improvementPercent = 0,
    direction = "up",
    previousRank = 1,
    currentRank = 1,
    rankMovement = 0,
    rankMovementDirection = "stable",
    completionChange = 0,
    completionDirection = "up",
    slaChange = 0,
    slaDirection = "up"
  } = improvement;

  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[220px] flex flex-col justify-between">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/2 mb-4" />
        <div className="space-y-3">
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-3/4" />
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-5/6" />
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-2/3" />
        </div>
      </div>
    );
  }

  const renderInsightRow = (val, dir, textLabel, suffix = "%") => {
    const isUp = dir === "up";
    const isZero = val === 0;
    
    let colorClass = "text-gray-500 dark:text-gray-400";
    let icon = "▬";
    
    if (!isZero) {
      colorClass = isUp ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-rose-600 dark:text-rose-400 font-bold";
      icon = isUp ? "↑" : "↓";
    }

    return (
      <div className="flex items-center gap-3 py-1 bg-transparent border-b border-gray-100/50 dark:border-gray-800/40 last:border-0">
        <span className={`text-lg leading-none ${colorClass}`}>
          {icon}
        </span>
        <div className="text-xs font-semibold text-gray-700 dark:text-gray-300">
          {textLabel} <span className={colorClass}>{isZero ? "no change" : `${isUp ? "improved" : "declined"} by ${val}${suffix}`}</span>
        </div>
      </div>
    );
  };

  const renderRankMovement = () => {
    const isUp = rankMovementDirection === "up";
    const isZero = rankMovement === 0 || rankMovementDirection === "stable";

    let colorClass = "text-gray-500 dark:text-gray-400";
    let text = "Rank is stable";
    let icon = "▬";

    if (!isZero) {
      colorClass = isUp ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-rose-600 dark:text-rose-400 font-bold";
      icon = isUp ? "↑" : "↓";
      text = isUp ? `Moved up ${rankMovement} positions` : `Dropped ${rankMovement} positions`;
    }

    return (
      <div className="flex items-center gap-3 py-1 bg-transparent border-b border-gray-100/50 dark:border-gray-800/40">
        <span className={`text-lg leading-none ${colorClass}`}>
          {icon}
        </span>
        <div className="text-xs font-semibold text-gray-700 dark:text-gray-300">
          Rank Movement: <span className={colorClass}>{text}</span> <span className="text-[10px] text-gray-400 dark:text-gray-550">({previousRank} → {currentRank})</span>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest flex items-center gap-1.5 mb-4">
          <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          Improvement Insights
        </h3>

        <div className="space-y-3.5">
          {renderInsightRow(improvementPercent, direction, "Productivity", "%")}
          {renderRankMovement()}
          {renderInsightRow(completionChange, completionDirection, "Completion Rate", "%")}
          {renderInsightRow(slaChange, slaDirection, "SLA Compliance", "%")}
        </div>
      </div>
    </div>
  );
}
