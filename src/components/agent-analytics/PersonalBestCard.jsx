"use client";

import React from "react";

export default function PersonalBestCard({ personalBests = {}, loading = false }) {
  const {
    highestScore = 0,
    bestCompletionDay = "N/A",
    bestCompletionCount = 0,
    longestStreak = 0,
    fastestResolutionHours = 0
  } = personalBests;

  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-5 shadow-sm animate-pulse h-full min-h-[220px] flex flex-col justify-between">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/2 mb-4" />
        <div className="space-y-3">
          <div className="h-10 bg-gray-200 dark:bg-gray-850 rounded-xl" />
          <div className="h-10 bg-gray-200 dark:bg-gray-850 rounded-xl" />
        </div>
      </div>
    );
  }

  const renderBestRow = (title, val, icon, subtitle) => {
    return (
      <div className="flex items-center gap-3 p-3 bg-gray-50/50 dark:bg-gray-950/40 border border-gray-105 dark:border-gray-850/50 rounded-2xl transition-all hover:scale-[1.02]">
        <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 flex-shrink-0">
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">
            {title}
          </span>
          <span className="text-xs font-extrabold text-gray-850 dark:text-white truncate block">
            {val}
          </span>
          {subtitle && (
            <span className="text-[8px] text-gray-400 dark:text-gray-550 font-bold uppercase block mt-0.5">
              {subtitle}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-5 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-555 uppercase tracking-widest flex items-center gap-1.5 mb-4">
          <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
          Personal Achievements
        </h3>

        <div className="grid grid-cols-2 gap-3.5">
          {renderBestRow(
            "Highest Score",
            `${highestScore}%`,
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>,
            "peak productivity"
          )}

          {renderBestRow(
            "Best Completion Day",
            bestCompletionDay !== "N/A" ? bestCompletionDay : "No data",
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>,
            bestCompletionCount > 0 ? `${bestCompletionCount} tasks completed` : "no record yet"
          )}

          {renderBestRow(
            "Longest Streak",
            `${longestStreak} days`,
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>,
            "consecutive active"
          )}

          {renderBestRow(
            "Fastest Resolution",
            fastestResolutionHours > 0 ? `${fastestResolutionHours} hrs` : "No data",
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>,
            "record speed"
          )}
        </div>
      </div>
    </div>
  );
}
