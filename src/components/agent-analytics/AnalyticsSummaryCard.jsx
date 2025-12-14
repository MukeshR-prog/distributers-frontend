"use client";

import React from "react";
import AnalyticsSkeleton from "./AnalyticsSkeleton";

/**
 * Reusable KPI widget component for displaying analytics summaries.
 * Integrates skeleton loader, trend badges, icons, and hover animations.
 */
export default function AnalyticsSummaryCard({
  title,
  value,
  subtitle,
  icon,
  loading = false,
  trend = null, // "improved" | "declined" | "stable" | null
  trendLabel = "" // e.g. "vs yesterday"
}) {
  if (loading) {
    return <AnalyticsSkeleton type="card" />;
  }

  const getTrendBadge = () => {
    if (!trend) return null;
    switch (trend) {
      case "improved":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 border border-emerald-500/20">
            ▲ Improved{trendLabel && ` ${trendLabel}`}
          </span>
        );
      case "declined":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-500/10 text-rose-600 dark:text-rose-450 border border-rose-500/20">
            ▼ Declined{trendLabel && ` ${trendLabel}`}
          </span>
        );
      case "stable":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black bg-gray-500/10 text-gray-550 dark:text-gray-400 border border-gray-500/20">
            ▬ Stable{trendLabel && ` ${trendLabel}`}
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-350 flex flex-col justify-between h-full relative overflow-hidden group">
      {/* Glow effect on card hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-green-500/0 to-green-500/5 dark:to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-350 pointer-events-none" />

      <div className="flex justify-between items-start z-10">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">
            {title}
          </span>
          <span className="text-2xl font-black text-gray-900 dark:text-white block tracking-tight mt-1">
            {value}
          </span>
        </div>
        {icon && (
          <div className="h-10 w-10 bg-gray-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-850 rounded-2xl flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:scale-110 transition-transform duration-350 shadow-inner">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 z-10">
        {trend ? (
          getTrendBadge()
        ) : (
          <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500">
            No previous data
          </span>
        )}
        {subtitle && (
          <span className="text-xs text-gray-500 dark:text-gray-455 font-semibold block">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
