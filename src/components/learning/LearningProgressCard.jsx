"use client";

import React from "react";

export default function LearningProgressCard({
  totalStartedPaths = 0,
  completedModules = 0,
  totalTimeSpentHours = 0,
  activePaths = [],
  totalCourses = 0,
  activeCourses = 0,
  completedCourses = 0,
  totalCertifications = 0,
  learningScore = 0
}) {
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (learningScore / 100) * circumference;

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm h-full flex flex-col justify-between text-left">
      <div>
        <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider mb-4">
          Learning Progress Overview
        </h3>
        
        {/* HSL Neon Radial Gauge for Learning Score */}
        <div className="flex items-center gap-6 mb-6">
          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r={radius}
                className="stroke-gray-100 dark:stroke-gray-800 fill-none"
                strokeWidth="5"
              />
              <circle
                cx="40"
                cy="40"
                r={radius}
                className="stroke-indigo-650 dark:stroke-indigo-400 fill-none transition-all duration-1000"
                strokeWidth="5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-sm font-black text-gray-900 dark:text-white block leading-none">
                {learningScore}%
              </span>
              <span className="text-[8px] text-gray-405 dark:text-gray-500 uppercase tracking-widest font-black mt-0.5 block">
                Score
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-800 dark:text-gray-200">
              Progression Score
            </span>
            <p className="text-[10px] text-gray-550 dark:text-gray-450 leading-relaxed font-bold">
              You completed {completedCourses} out of {totalCourses} available courses. Keep learning to level up your career role metrics.
            </p>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gray-50/50 dark:bg-gray-850/30 border border-gray-150/15 dark:border-gray-800/30 rounded-2xl p-3">
            <span className="text-[9px] text-gray-405 dark:text-gray-500 uppercase font-black tracking-wider block">Total Courses</span>
            <span className="text-sm font-bold text-gray-850 dark:text-gray-200 mt-0.5 block">{totalCourses} Courses</span>
          </div>
          <div className="bg-gray-50/50 dark:bg-gray-850/30 border border-gray-150/15 dark:border-gray-800/30 rounded-2xl p-3">
            <span className="text-[9px] text-gray-405 dark:text-gray-500 uppercase font-black tracking-wider block">Active Courses</span>
            <span className="text-sm font-bold text-gray-850 dark:text-gray-200 mt-0.5 block">{activeCourses} Active</span>
          </div>
          <div className="bg-gray-50/50 dark:bg-gray-850/30 border border-gray-150/15 dark:border-gray-800/30 rounded-2xl p-3">
            <span className="text-[9px] text-gray-405 dark:text-gray-500 uppercase font-black tracking-wider block">Completed</span>
            <span className="text-sm font-bold text-gray-850 dark:text-gray-200 mt-0.5 block">{completedCourses} Done</span>
          </div>
          <div className="bg-gray-50/50 dark:bg-gray-850/30 border border-gray-150/15 dark:border-gray-800/30 rounded-2xl p-3">
            <span className="text-[9px] text-gray-405 dark:text-gray-500 uppercase font-black tracking-wider block">Certifications</span>
            <span className="text-sm font-bold text-gray-850 dark:text-gray-200 mt-0.5 block">{totalCertifications} Earned</span>
          </div>
        </div>
      </div>

      {/* Path List Progress */}
      {activePaths && activePaths.length > 0 && (
        <div className="border-t border-gray-100 dark:border-gray-850 pt-4 mt-2">
          <h4 className="text-[10px] font-black uppercase tracking-wider text-gray-400 dark:text-gray-550 mb-3">
            Active Syllabus Path
          </h4>
          <div className="flex flex-col gap-2">
            {activePaths.slice(0, 2).map((path) => (
              <div key={path.id} className="flex justify-between items-center bg-gray-50/30 dark:bg-gray-850/10 rounded-xl p-2.5 border border-gray-150/10 dark:border-gray-800/30">
                <span className="text-xs font-bold text-gray-700 dark:text-gray-300 truncate max-w-[140px]">{path.name}</span>
                <span className="text-[10px] text-indigo-650 dark:text-indigo-400 font-extrabold bg-indigo-500/10 border border-indigo-500/10 px-2 py-0.5 rounded-md">{path.completionPercentage}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
