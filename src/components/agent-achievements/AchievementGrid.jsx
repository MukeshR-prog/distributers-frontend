"use client";

import React, { memo } from "react";
import AchievementBadge from "./AchievementBadge";

function AchievementGrid({ achievements = [], loading = false }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm h-40" />
        ))}
      </div>
    );
  }

  const getDifficultyColor = (difficulty) => {
    switch ((difficulty || "medium").toLowerCase()) {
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {achievements.length === 0 ? (
        <div className="col-span-full py-16 text-center text-xs font-semibold text-gray-400 dark:text-gray-550 border border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
          No achievements available at the moment.
        </div>
      ) : (
        achievements.map((ach) => (
          <div
            key={ach.id}
            className={`bg-white/85 dark:bg-gray-900/80 backdrop-blur-md border rounded-3xl p-5 shadow-sm transition-all duration-300 hover:shadow-md ${
              ach.isUnlocked
                ? "border-green-300/40 dark:border-green-800/40"
                : "border-gray-200 dark:border-gray-800"
            }`}
          >
            {/* Top Info */}
            <div className="flex gap-4 items-start">
              <AchievementBadge icon={ach.badgeIcon} isUnlocked={ach.isUnlocked} />
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="text-xs font-bold text-gray-900 dark:text-white truncate">
                    {ach.title}
                  </h4>
                  <span className="text-[9px] font-black text-violet-600 dark:text-violet-400 shrink-0">
                    +{ach.pointsReward} PTS
                  </span>
                </div>

                <div className="flex items-center gap-1.5 mt-1">
                  <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider ${getDifficultyColor(ach.difficulty)}`}>
                    {ach.difficulty}
                  </span>
                  {ach.isUnlocked && (
                    <span className="text-[8px] font-black text-emerald-600 dark:text-emerald-450 uppercase tracking-widest">
                      Unlocked
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 mt-4 leading-relaxed line-clamp-2">
              {ach.description}
            </p>

            {/* Progress Area */}
            <div className="mt-4">
              <div className="flex justify-between items-center text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
                <span>Progress</span>
                <span>{ach.currentValue} / {ach.targetValue}</span>
              </div>
              
              <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    ach.isUnlocked ? "bg-emerald-500" : "bg-indigo-500"
                  }`}
                  style={{ width: `${ach.progressPercent}%` }}
                />
              </div>
            </div>

            {/* Unlocked date */}
            {ach.isUnlocked && ach.unlockedAt && (
              <span className="block text-[8px] font-bold text-gray-400 dark:text-gray-500 uppercase mt-3">
                Achieved on {new Date(ach.unlockedAt).toLocaleDateString()}
              </span>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default memo(AchievementGrid);
