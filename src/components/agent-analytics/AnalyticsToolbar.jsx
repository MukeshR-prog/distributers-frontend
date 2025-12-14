"use client";

import React, { useMemo } from "react";

/**
 * AnalyticsToolbar Component.
 * Implements a card block displaying indicators titles,
 * format time logs, and clear/trigger refresh handlers.
 */
export default function AnalyticsToolbar({
  onRefresh,
  loading = false,
  lastUpdated = null
}) {
  const formattedTime = useMemo(() => {
    if (!lastUpdated) return "Never";
    const date = new Date(lastUpdated);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }, [lastUpdated]);

  return (
    <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 w-full">
      <div className="space-y-1">
        <h2 className="text-base font-extrabold text-gray-900 dark:text-white tracking-tight">
          Performance Indicators
        </h2>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 dark:text-gray-500">
          <span>Last updated:</span>
          <span className="text-gray-600 dark:text-gray-350">{formattedTime}</span>
        </div>
      </div>

      <div className="flex items-center self-end sm:self-auto">
        <button
          onClick={onRefresh}
          disabled={loading}
          className="px-4 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all shadow-md shadow-green-500/10 cursor-pointer disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0"
        >
          {loading ? (
            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          )}
          Refresh Metrics
        </button>
      </div>
    </div>
  );
}
