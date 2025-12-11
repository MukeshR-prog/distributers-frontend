"use client";

import React from "react";

export default function ResolutionMetricsCard({ average = 0, fastest = 0, slowest = 0, loading = false }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-350 relative overflow-hidden flex flex-col justify-between h-full group">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 -mt-8 -mr-8 w-28 h-28 bg-purple-500/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Average Resolution Speed</span>
          <span className="text-3xl font-black text-gray-900 dark:text-white transition-all">
            {loading ? "..." : `${average}h`}
          </span>
        </div>
        
        {/* Speed icon */}
        {!loading && (
          <div className="p-2.5 bg-purple-55 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 rounded-2xl border border-purple-100 dark:border-purple-900/20">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        )}
      </div>

      {/* Resolution progress benchmark description */}
      <div className="my-6">
        <p className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold leading-relaxed">
          Resolution speed tracks the average elapsed time between task distribution and completion confirmation.
        </p>
      </div>

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-850 pt-4">
        <div>
          <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Fastest Turnaround</span>
          <span className="text-xs font-black text-emerald-600 dark:text-emerald-455 block mt-0.5">
            {loading ? "..." : `${fastest} hours`}
          </span>
        </div>
        <div>
          <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Slowest Turnaround</span>
          <span className="text-xs font-black text-orange-650 dark:text-orange-450 block mt-0.5">
            {loading ? "..." : `${slowest} hours`}
          </span>
        </div>
      </div>
    </div>
  );
}
