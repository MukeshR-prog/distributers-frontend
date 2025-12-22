"use client";

import React from "react";

function ProductivitySnapshot({ analytics, gamification, coaching, loading }) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full animate-pulse text-left">
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/3 mb-4"></div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 bg-gray-150 dark:bg-gray-800 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const score = analytics?.productivity?.score ?? 0;
  const grade = analytics?.productivity?.grade ?? "N/A";
  const completedToday = analytics?.completionMetrics?.completed ?? 0;
  const totalAssigned = analytics?.completionMetrics?.totalAssigned ?? 0;
  const globalRank = analytics?.ranking?.globalRank ?? "N/A";
  const totalAgents = analytics?.ranking?.totalAgents ?? 0;
  
  const xp = gamification?.xp ?? 0;
  const level = gamification?.level ?? 1;
  const levelName = gamification?.levelName ?? "Bronze Tier";
  const streak = gamification?.currentStreak ?? 0;
  const points = gamification?.points ?? 0;

  const focusArea = coaching?.focusArea ?? "General Performance";

  // Score text/grade badge colors
  const getGradeColor = (g) => {
    if (g.startsWith("A")) return "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20";
    if (g.startsWith("B")) return "text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20";
    if (g.startsWith("C")) return "text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20";
    return "text-rose-600 dark:text-rose-450 bg-rose-500/10 border border-rose-500/20";
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full flex flex-col text-left">
      {/* Title */}
      <div className="pb-3 border-b border-gray-150 dark:border-gray-850">
        <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Productivity Snapshot
        </h4>
        <p className="text-[10px] text-gray-550 font-bold">
          Overview of gamification points and analytics KPIs
        </p>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-2 gap-4 mt-4 flex-grow">
        {/* Productivity score */}
        <div className="p-4 bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl flex flex-col justify-between hover:shadow-xs transition-shadow">
          <span className="text-[9px] font-black uppercase text-gray-400 dark:text-gray-550 tracking-wider">Productivity Score</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black text-gray-900 dark:text-white">{score}%</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-black tracking-wider uppercase ${getGradeColor(grade)}`}>
              {grade}
            </span>
          </div>
        </div>

        {/* Global Standings Rank */}
        <div className="p-4 bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl flex flex-col justify-between hover:shadow-xs transition-shadow">
          <span className="text-[9px] font-black uppercase text-gray-400 dark:text-gray-550 tracking-wider">Workspace Rank</span>
          <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 block mt-2">
            #{globalRank} <span className="text-[10px] font-bold text-gray-400 dark:text-gray-600">of {totalAgents}</span>
          </span>
        </div>

        {/* Active Streaks */}
        <div className="p-4 bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl flex flex-col justify-between hover:shadow-xs transition-shadow">
          <span className="text-[9px] font-black uppercase text-gray-400 dark:text-gray-550 tracking-wider">Active Streak</span>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-2xl font-black text-orange-500 block">🔥 {streak}</span>
            <span className="text-[9px] font-extrabold uppercase text-orange-600 dark:text-orange-400 bg-orange-500/10 px-1.5 py-0.5 rounded">Days</span>
          </div>
        </div>

        {/* Level XP points progress */}
        <div className="p-4 bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl flex flex-col justify-between hover:shadow-xs transition-shadow">
          <span className="text-[9px] font-black uppercase text-gray-400 dark:text-gray-550 tracking-wider">Progression Tier</span>
          <div className="mt-2">
            <span className="text-xs font-black text-gray-800 dark:text-gray-200 block truncate leading-tight">
              Level {level}
            </span>
            <span className="text-[9px] font-black uppercase text-violet-600 dark:text-violet-400 block truncate">
              {levelName}
            </span>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between text-[10px] font-extrabold text-gray-500 uppercase tracking-wider pl-1">
        <span>Task Ratio: {completedToday}/{totalAssigned}</span>
        <span className="text-indigo-600 dark:text-indigo-400 font-black">Focus: {focusArea}</span>
      </div>
    </div>
  );
}

export default ProductivitySnapshot;
