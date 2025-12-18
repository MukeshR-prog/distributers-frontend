"use client";

import React, { memo } from "react";

function RewardsTimeline({ milestones = [], loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[300px]">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/3 mb-6" />
        <div className="space-y-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-4 h-4 rounded-full bg-gray-200 dark:bg-gray-800 mt-1" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-1/4" />
                <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest flex items-center gap-1.5 mb-6">
          <svg className="w-4 h-4 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Rewards Progression Timeline
        </h3>

        {milestones.length === 0 ? (
          <p className="text-xs text-gray-400 dark:text-gray-550 italic font-semibold text-center py-10">
            No milestones configured.
          </p>
        ) : (
          <div className="relative border-l border-gray-150 dark:border-gray-800 pl-6 ml-3 space-y-6">
            {milestones.map((ms, idx) => (
              <div key={idx} className="relative group text-left">
                {/* Node indicator */}
                <div className={`absolute -left-[30px] top-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-900 flex items-center justify-center text-[7px] font-black transition-all duration-300 group-hover:scale-110 ${
                  ms.isUnlocked
                    ? "bg-emerald-500 text-white shadow-sm"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-650"
                }`}>
                  {ms.isUnlocked ? "✓" : "🔒"}
                </div>
                
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[9px] font-extrabold text-gray-400 dark:text-gray-500 uppercase">
                      Level {ms.level} Checkpoint
                    </span>
                    <h4 className={`text-xs font-bold mt-0.5 ${
                      ms.isUnlocked ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-450"
                    }`}>
                      {ms.title}
                    </h4>
                  </div>

                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                    ms.isUnlocked
                      ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20"
                      : "bg-gray-50 dark:bg-gray-950/20 text-gray-400 dark:text-gray-600 border-gray-150 dark:border-gray-850"
                  }`}>
                    +{ms.pointsReward} PTS
                  </span>
                </div>

                <p className="text-[10px] font-semibold text-gray-550 dark:text-gray-450 mt-1">
                  {ms.isUnlocked 
                    ? "Points unlocked and applied to your total balance." 
                    : "Progress to this level to unlock additional points rewards."
                  }
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(RewardsTimeline);
