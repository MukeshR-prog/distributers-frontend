"use client";

import React from "react";

/**
 * Standardized skeleton loader for analytics components.
 * Supports "score" and "card" variants.
 */
export default function AnalyticsSkeleton({ type = "card" }) {
  if (type === "score") {
    return (
      <div className="bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full animate-pulse min-h-[220px]">
        <div className="space-y-3">
          <div className="h-3 w-24 bg-gray-200 dark:bg-gray-800 rounded-full" />
          <div className="h-8 w-16 bg-gray-300 dark:bg-gray-700 rounded-lg" />
        </div>
        <div className="my-6">
          <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full" />
        </div>
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-150/40 dark:border-gray-800/40">
          <div className="space-y-2">
            <div className="h-2 w-16 bg-gray-200 dark:bg-gray-800 rounded-full" />
            <div className="h-3.5 w-24 bg-gray-300 dark:bg-gray-700 rounded-md" />
          </div>
          <div className="space-y-2">
            <div className="h-2 w-16 bg-gray-200 dark:bg-gray-800 rounded-full" />
            <div className="h-3.5 w-24 bg-gray-300 dark:bg-gray-700 rounded-md" />
          </div>
        </div>
      </div>
    );
  }

  // Generic Card loading state
  return (
    <div className="bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full animate-pulse min-h-[140px]">
      <div className="flex justify-between items-start">
        <div className="space-y-2.5">
          <div className="h-3 w-28 bg-gray-200 dark:bg-gray-800 rounded-full" />
          <div className="h-7 w-20 bg-gray-300 dark:bg-gray-700 rounded-lg" />
        </div>
        <div className="h-10 w-10 bg-gray-250 dark:bg-gray-750 rounded-2xl" />
      </div>
      <div className="mt-4">
        <div className="h-3.5 w-32 bg-gray-200 dark:bg-gray-800 rounded-full" />
      </div>
    </div>
  );
}
