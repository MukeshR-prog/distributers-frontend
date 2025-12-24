"use client";

import React from "react";

export default function CareerInsights({ strengths = [], improvementAreas = [], leadershipGoals = [], loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-80" />
    );
  }

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm h-full flex flex-col justify-between">
      <div>
        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
          Executive Coaching
        </span>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1 mb-6">
          Career Insights
        </h3>

        {/* Strengths & Weaknesses grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-left">
          {/* Strengths */}
          <div className="bg-emerald-500/[0.03] border border-emerald-500/10 rounded-2xl p-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-450 mb-2 flex items-center gap-1.5">
              💪 Strengths
            </h4>
            <ul className="text-xs text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
              {strengths.map((str, idx) => (
                <li key={idx} className="leading-snug font-semibold">{str}</li>
              ))}
              {strengths.length === 0 && (
                <li className="italic text-gray-405">Maintained consistent workflow</li>
              )}
            </ul>
          </div>

          {/* Areas for Improvement */}
          <div className="bg-rose-500/[0.03] border border-rose-500/10 rounded-2xl p-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-rose-600 dark:text-rose-455 mb-2 flex items-center gap-1.5">
              ⚠️ Focus Areas
            </h4>
            <ul className="text-xs text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
              {improvementAreas.map((area, idx) => (
                <li key={idx} className="leading-snug font-semibold">{area}</li>
              ))}
              {improvementAreas.length === 0 && (
                <li className="italic text-gray-405">No urgent improvement actions needed</li>
              )}
            </ul>
          </div>
        </div>

        {/* Leadership Goals */}
        {leadershipGoals.length > 0 && (
          <div className="text-left">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">
              Leadership Goals
            </h4>
            <ul className="space-y-2">
              {leadershipGoals.map((goal, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-700 dark:text-gray-300">
                  <span className="text-indigo-500 mt-0.5">🎖️</span>
                  <span className="font-semibold leading-snug">{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-150/15 dark:border-gray-800/30">
        <p className="text-xs text-gray-450 dark:text-gray-500 italic">
          💡 Protip: Work closely with the AI Copilot to refine leadership communication.
        </p>
      </div>
    </div>
  );
}
