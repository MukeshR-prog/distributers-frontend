"use client";

import React from "react";

export default function LearningProgressCard({ totalStartedPaths = 0, completedModules = 0, totalTimeSpentHours = 0, activePaths = [] }) {
  // Let's take the first 3 active paths to render radial rings
  const displayPaths = activePaths.slice(0, 3);

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm h-full flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Learning & Progress Overview
        </h3>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          <div className="bg-gray-50/50 dark:bg-gray-800/30 border border-gray-150/20 dark:border-gray-800/30 rounded-2xl p-3 text-center">
            <span className="text-xl block mb-1">🧭</span>
            <span className="text-xs text-gray-400 dark:text-gray-500 block font-medium">Started</span>
            <span className="text-base font-bold text-gray-800 dark:text-gray-200">{totalStartedPaths} Paths</span>
          </div>
          <div className="bg-gray-50/50 dark:bg-gray-800/30 border border-gray-150/20 dark:border-gray-800/30 rounded-2xl p-3 text-center">
            <span className="text-xl block mb-1">✅</span>
            <span className="text-xs text-gray-400 dark:text-gray-500 block font-medium">Completed</span>
            <span className="text-base font-bold text-gray-800 dark:text-gray-200">{completedModules} Mods</span>
          </div>
          <div className="bg-gray-50/50 dark:bg-gray-800/30 border border-gray-150/20 dark:border-gray-800/30 rounded-2xl p-3 text-center">
            <span className="text-xl block mb-1">⏱️</span>
            <span className="text-xs text-gray-400 dark:text-gray-500 block font-medium">Time Spent</span>
            <span className="text-base font-bold text-gray-800 dark:text-gray-200">{totalTimeSpentHours} hrs</span>
          </div>
        </div>
      </div>

      {/* Radial Progress Rings Section */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">
          Active Path Progress
        </h4>
        {displayPaths.length === 0 ? (
          <div className="text-sm text-gray-400 dark:text-gray-500 py-4 text-center">
            No active learning path progress yet. Choose a path below to begin!
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {displayPaths.map((path) => {
              const radius = 18;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset = circumference - (path.completionPercentage / 100) * circumference;

              return (
                <div key={path.id} className="flex items-center justify-between bg-gray-50/30 dark:bg-gray-850/30 rounded-2xl p-3 border border-gray-100/30 dark:border-gray-800/30">
                  <div className="flex items-center gap-3">
                    {/* SVG Radial Ring */}
                    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        {/* Background track */}
                        <circle
                          cx="24"
                          cy="24"
                          r={radius}
                          className="stroke-gray-200 dark:stroke-gray-800 fill-none"
                          strokeWidth="3.5"
                        />
                        {/* Progress ring */}
                        <circle
                          cx="24"
                          cy="24"
                          r={radius}
                          className="stroke-indigo-500 dark:stroke-indigo-400 fill-none transition-all duration-550"
                          strokeWidth="3.5"
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                          strokeLinecap="round"
                        />
                      </svg>
                      {/* Percent text overlay */}
                      <span className="absolute text-[9px] font-black text-gray-800 dark:text-gray-200">
                        {path.completionPercentage}%
                      </span>
                    </div>

                    <div className="text-left">
                      <h5 className="text-sm font-bold text-gray-800 dark:text-gray-200 line-clamp-1">
                        {path.name}
                      </h5>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
                        Difficulty: {path.difficulty}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs text-indigo-500 dark:text-indigo-400 font-bold shrink-0">
                    {path.completionPercentage === 100 ? "Done! 🎉" : "In Progress"}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
