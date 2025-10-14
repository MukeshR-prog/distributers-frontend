"use client";

import React from "react";

/**
 * PerformanceCard Component
 * Displays a single analytics metric KPI block with support for loading states and icons.
 */
export default function PerformanceCard({
  title,
  value,
  icon,
  trend,
  trendType = "neutral", // "up" | "down" | "neutral"
  loading = false,
}) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-between">
        <div className="space-y-3 flex-grow">
          <div className="h-4 w-28 bg-gray-200 dark:bg-gray-850 rounded-lg"></div>
          <div className="h-8 w-20 bg-gray-300 dark:bg-gray-800 rounded-xl"></div>
          <div className="h-3 w-36 bg-gray-200 dark:bg-gray-850 rounded-lg"></div>
        </div>
        <div className="h-12 w-12 bg-gray-200 dark:bg-gray-800 rounded-2xl flex-shrink-0"></div>
      </div>
    );
  }

  // Define trend color scheme
  const trendClass =
    trendType === "up"
      ? "text-green-600 dark:text-green-450 bg-green-50 dark:bg-green-950/20 border-green-100 dark:border-green-900/30"
      : trendType === "down"
      ? "text-red-600 dark:text-red-450 bg-red-50 dark:bg-red-950/20 border-red-100 dark:border-red-900/30"
      : "text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-850/40 border-gray-100 dark:border-gray-800/40";

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between hover:shadow-md transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-700 group">
      <div className="space-y-2.5">
        <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">
          {title}
        </span>
        <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {value}
        </h3>
        {trend && (
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xxs font-bold border ${trendClass}`}>
            {trend}
          </span>
        )}
      </div>
      {icon && (
        <div className="h-12 w-12 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-450 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 flex-shrink-0">
          {icon}
        </div>
      )}
    </div>
  );
}
