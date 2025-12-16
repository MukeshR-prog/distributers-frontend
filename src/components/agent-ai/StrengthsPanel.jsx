"use client";

import React, { memo } from "react";

function StrengthsPanel({ strengths = [], loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[160px]">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/3 mb-4" />
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-5/6" />
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-4/5" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest flex items-center gap-1.5 mb-4">
          <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Strengths
        </h3>
        
        {strengths.length === 0 ? (
          <p className="text-xs text-gray-400 dark:text-gray-500 italic font-semibold">No strengths identified yet.</p>
        ) : (
          <ul className="space-y-3">
            {strengths.map((strength, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5">
                  ✓
                </span>
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed">
                  {strength}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default memo(StrengthsPanel);
