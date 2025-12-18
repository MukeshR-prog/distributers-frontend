"use client";

import React, { memo, useMemo } from "react";

function StreakTracker({
  currentStreak = 0,
  longestStreak = 0,
  weeklyData = [], // array of { date: 'YYYY-MM-DD', completed: number }
  loading = false
}) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[160px]">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/3 mb-4" />
        <div className="h-10 bg-gray-200 dark:bg-gray-850 rounded w-1/2" />
      </div>
    );
  }

  // Generate last 7 days checklist dynamically
  const last7Days = useMemo(() => {
    const list = [];
    const completionMap = new Map(
      (weeklyData || []).map(wd => [
        new Date(wd.date).toISOString().split('T')[0],
        wd.completed || 0
      ])
    );

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dStr = d.toISOString().split('T')[0];
      const dayLabel = d.toLocaleDateString("en-US", { weekday: "narrow" }); // M, T, W, T, F, etc.
      
      list.push({
        label: dayLabel,
        dateStr: dStr,
        isActive: completionMap.get(dStr) > 0
      });
    }
    return list;
  }, [weeklyData]);

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-555 uppercase tracking-widest flex items-center gap-1.5 mb-5">
          <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.657 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
          </svg>
          Streak Tracker
        </h3>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Current Streak */}
          <div className="bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/10 dark:border-amber-500/20 rounded-2xl p-4 flex items-center gap-4 text-left">
            <span className="text-3xl animate-bounce">🔥</span>
            <div>
              <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Current Streak</span>
              <span className="text-xl font-black text-amber-600 dark:text-amber-400 block">
                {currentStreak} <span className="text-[10px] font-bold">Days</span>
              </span>
            </div>
          </div>

          {/* Longest Streak */}
          <div className="bg-gray-50/50 dark:bg-gray-955/20 border border-gray-100 dark:border-gray-850 rounded-2xl p-4 flex items-center gap-4 text-left">
            <span className="text-3xl">🏆</span>
            <div>
              <span className="text-[9px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Longest Streak</span>
              <span className="text-xl font-black text-gray-800 dark:text-white block">
                {longestStreak} <span className="text-[10px] font-bold text-gray-400">Days</span>
              </span>
            </div>
          </div>
        </div>

        {/* Weekly Activity Checklist */}
        <div className="text-left">
          <span className="text-[9px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest block mb-3">Weekly Activity Log</span>
          
          <div className="flex justify-between items-center gap-2">
            {last7Days.map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1.5 flex-1">
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-black transition-all ${
                  day.isActive
                    ? "bg-amber-500/10 dark:bg-amber-500/20 border-amber-500/30 text-amber-600 dark:text-amber-400 shadow-sm"
                    : "bg-gray-50 dark:bg-gray-950/20 border-gray-150 dark:border-gray-850 text-gray-400 dark:text-gray-600"
                }`}>
                  {day.isActive ? "🔥" : day.label}
                </div>
                <span className="text-[8px] font-black text-gray-400 dark:text-gray-550 uppercase">
                  {idx === 6 ? "Today" : day.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(StreakTracker);
