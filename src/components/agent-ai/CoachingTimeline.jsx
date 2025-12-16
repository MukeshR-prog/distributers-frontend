"use client";

import React, { memo } from "react";

function CoachingTimeline({ history = [], loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[300px]">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/3 mb-6" />
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-2 h-2 rounded-full bg-gray-200 dark:bg-gray-800 mt-1" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-1/4" />
                <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-5/6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Format the date label dynamically
  const formatDateLabel = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 1) return "Today";
    if (diffDays <= 7) return "Last Week";
    if (diffDays <= 14) return "Two Weeks Ago";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest flex items-center gap-1.5 mb-6">
          <svg className="w-4 h-4 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Previous Coaching Sessions
        </h3>

        {history.length === 0 ? (
          <p className="text-xs text-gray-400 dark:text-gray-550 italic font-semibold text-center py-10">
            No previous sessions found. Your history will accumulate here.
          </p>
        ) : (
          <div className="relative border-l border-gray-100 dark:border-gray-800 pl-4 ml-2 space-y-6">
            {history.map((session, idx) => (
              <div key={session.id || idx} className="relative group">
                {/* Bullet node indicator */}
                <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-gray-900 bg-sky-500 shadow-sm transition-all duration-300 group-hover:scale-125" />
                
                <div className="flex justify-between items-start gap-4">
                  <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">
                    {formatDateLabel(session.generatedAt)}
                  </span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-100 dark:border-sky-500/20">
                    Score: {session.productivityScore}%
                  </span>
                </div>

                <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed mt-2.5">
                  {session.summary}
                </p>

                {session.mainRecommendation && (
                  <div className="mt-2 text-[10px] font-semibold text-sky-600 dark:text-sky-400 flex items-start gap-1">
                    <span className="font-bold">Focus action:</span>
                    <span className="italic">"{session.mainRecommendation}"</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(CoachingTimeline);
