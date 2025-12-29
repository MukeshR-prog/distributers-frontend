"use client";

import React from "react";

export default function RecommendedLearning({ recommendations = [], onEnroll }) {
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "HIGH":
        return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20";
      case "MEDIUM":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      default:
        return "bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 border-indigo-500/20";
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-500/20 rounded-3xl p-5 shadow-sm text-left">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="text-xl">🎯</span>
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 block">
            AI Recommended Learning Gaps
          </span>
          <p className="text-[10px] text-gray-550 dark:text-gray-450 font-bold mt-0.5">
            Personalized recommendations targeting missing skills, career growth milestones, and succession readiness.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {recommendations.map((rec, idx) => (
          <div
            key={idx}
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-white/60 dark:bg-gray-900/60 border border-white/20 dark:border-gray-800/30 rounded-2xl p-4 gap-4"
          >
            <div className="text-left flex-grow">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-xs font-bold text-gray-850 dark:text-white">
                  {rec.course?.title || "Recommended Course"}
                </span>
                <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded border ${getPriorityBadge(rec.priority)}`}>
                  {rec.priority} Gap
                </span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-450 leading-relaxed font-semibold">
                {rec.reason}
              </p>
            </div>
            
            <button
              onClick={() => onEnroll(rec.course?._id)}
              className="shrink-0 text-xs text-white bg-indigo-650 hover:bg-indigo-700 font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer whitespace-nowrap self-start sm:self-center"
            >
              Enroll & Focus
            </button>
          </div>
        ))}

        {recommendations.length === 0 && (
          <div className="text-center py-6 text-xs text-gray-400 dark:text-gray-500 font-bold">
            No active skill gaps detected! You are fully on track with all organization milestones.
          </div>
        )}
      </div>
    </div>
  );
}
