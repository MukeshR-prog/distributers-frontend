"use client";

import React, { memo } from "react";

function ChallengeCard({
  title = "Daily Challenge",
  description = "Complete target metrics",
  type = "daily",
  targetType = "task_completion",
  currentValue = 0,
  targetValue = 10,
  isCompleted = false,
  xpReward = 100,
  pointsReward = 50
}) {
  const isSla = targetType === "sla_compliance";
  const progressPercent = Math.min(100, Math.round((currentValue / targetValue) * 100));

  return (
    <div className={`bg-white dark:bg-gray-900 border rounded-3xl p-5 shadow-sm transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-full ${
      isCompleted 
        ? "border-emerald-200 dark:border-emerald-900/30 bg-emerald-500/[0.02]" 
        : "border-gray-200/60 dark:border-gray-800/60 hover:border-gray-300 dark:hover:border-gray-700"
    }`}>
      <div>
        {/* Header (Type Tag & Status Badge) */}
        <div className="flex justify-between items-center gap-2 mb-3">
          <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-widest border ${
            type === 'daily'
              ? "bg-sky-50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-900/30"
              : "bg-violet-50 dark:bg-violet-950/20 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-900/30"
          }`}>
            {type}
          </span>

          {isCompleted ? (
            <span className="text-[9px] font-black uppercase text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              ✓ Completed
            </span>
          ) : (
            <span className="text-[9px] font-black uppercase text-amber-600 dark:text-amber-500 animate-pulse">
              ● Active
            </span>
          )}
        </div>

        {/* Content */}
        <h4 className="text-sm font-black tracking-tight text-gray-900 dark:text-white leading-tight">
          {title}
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-bold mt-1 leading-snug">
          {description}
        </p>
      </div>

      {/* Progress Section */}
      <div className="mt-6 w-full text-left">
        <div className="flex justify-between items-end text-[9px] font-black uppercase tracking-widest mb-1.5 text-gray-400">
          <span>Progress</span>
          <span>
            {currentValue} / {targetValue}
            {isSla ? "%" : ""}
          </span>
        </div>

        {/* Bar */}
        <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 border border-gray-200/30 dark:border-gray-800/30 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isCompleted
                ? "bg-emerald-500"
                : type === "daily"
                ? "bg-sky-500"
                : "bg-violet-500"
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Rewards Footer */}
        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center text-[10px] font-black uppercase text-gray-400">
          <span>Rewards</span>
          <div className="flex gap-2 text-gray-900 dark:text-white">
            <span className="bg-sky-100 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 px-2 py-0.5 rounded text-[9px]">
              +{xpReward} XP
            </span>
            <span className="bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-500 px-2 py-0.5 rounded text-[9px]">
              🪙 +{pointsReward} PTS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(ChallengeCard);
