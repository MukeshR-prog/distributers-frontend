"use client";

import React, { memo } from "react";

function AchievementProgress({ achievements = [], loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[160px]">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/3 mb-4" />
        <div className="h-6 bg-gray-200 dark:bg-gray-850 rounded w-5/6 mb-2" />
        <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-full" />
      </div>
    );
  }

  const total = achievements.length;
  const unlocked = achievements.filter(a => a.isUnlocked).length;
  const percent = total > 0 ? Math.round((unlocked / total) * 100) : 0;

  // Group count by category
  const categories = {
    completion: { title: "Task Milestones", count: 0, unlocked: 0, icon: "🏆" },
    sla: { title: "SLA Targets", count: 0, unlocked: 0, icon: "🛡️" },
    streaks: { title: "Streak Milestones", count: 0, unlocked: 0, icon: "🔥" },
    productivity: { title: "Productivity", count: 0, unlocked: 0, icon: "📈" }
  };

  achievements.forEach(ach => {
    const cat = ach.category || "general";
    if (categories[cat]) {
      categories[cat].count++;
      if (ach.isUnlocked) {
        categories[cat].unlocked++;
      }
    }
  });

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest flex items-center gap-1.5 mb-5">
          <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Achievement Progression
        </h3>

        <div className="flex justify-between items-baseline mb-2 text-left">
          <span className="text-2xl font-black text-gray-900 dark:text-white">
            {unlocked} <span className="text-xs font-bold text-gray-450 dark:text-gray-500">/ {total} Unlocked</span>
          </span>
          <span className="text-xs font-black text-emerald-600 dark:text-emerald-450">{percent}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Category breakdown list */}
        <div className="grid grid-cols-2 gap-4 text-left">
          {Object.keys(categories).map(key => {
            const cat = categories[key];
            if (cat.count === 0) return null;
            return (
              <div key={key} className="bg-gray-50/50 dark:bg-gray-955/20 border border-gray-100/50 dark:border-gray-850 rounded-2xl p-3 flex items-center gap-3">
                <span className="text-lg">{cat.icon}</span>
                <div>
                  <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block">
                    {cat.title}
                  </span>
                  <span className="text-xs font-black text-gray-850 dark:text-white mt-0.5 block">
                    {cat.unlocked} <span className="text-[10px] font-semibold text-gray-400">/ {cat.count}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default memo(AchievementProgress);
