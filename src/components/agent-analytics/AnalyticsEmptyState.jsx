"use client";

import React from "react";

/**
 * AnalyticsEmptyState Component.
 * Rendered when no task analytics are calculated.
 * Provides custom SVG illustration and tab navigation triggers.
 */
export default function AnalyticsEmptyState({ onGoToTasks }) {
  return (
    <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-8 sm:p-12 shadow-sm text-center max-w-xl mx-auto flex flex-col items-center justify-center space-y-6 my-8 animate-in fade-in duration-300">
      
      {/* Friendly Illustration Area */}
      <div className="h-28 w-28 bg-green-500/10 dark:bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/20 dark:border-green-500/30 text-green-600 dark:text-green-400 shadow-inner relative group">
        <svg className="h-12 w-12 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
        </svg>
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
        </span>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-extrabold text-gray-900 dark:text-white tracking-tight">
          No analytics available yet.
        </h3>
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-450 max-w-sm mx-auto leading-relaxed">
          Complete tasks to generate productivity insights. We evaluate completion speed, SLA compliance, and activity participation.
        </p>
      </div>

      <button
        onClick={onGoToTasks}
        className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-black shadow-md shadow-green-500/10 hover:shadow-lg hover:shadow-green-500/20 transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
      >
        Go To Tasks
      </button>
    </div>
  );
}
