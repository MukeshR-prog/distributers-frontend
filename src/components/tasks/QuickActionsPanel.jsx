"use client";

import React from "react";

export default function QuickActionsPanel({ 
  onFilterChange, 
  activeFilter = "all", // "all" | "critical" | "overdue"
  onResumeLastActive,
  hasLastActive = false
}) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm mb-8">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Left Side: Filter Shortcuts */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto">
          <span className="text-xs font-bold text-gray-450 dark:text-gray-500 uppercase tracking-wider">Quick Filters:</span>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={() => onFilterChange(activeFilter === "critical" ? "all" : "critical")}
              className={`flex-1 sm:flex-none px-4 py-2 text-xs font-bold rounded-xl border transition-all duration-200 cursor-pointer ${
                activeFilter === "critical"
                  ? "bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-500/10"
                  : "bg-white dark:bg-gray-950 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-850 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
              aria-label="Filter critical tasks"
            >
              View Critical
            </button>
            <button
              onClick={() => onFilterChange(activeFilter === "overdue" ? "all" : "overdue")}
              className={`flex-1 sm:flex-none px-4 py-2 text-xs font-bold rounded-xl border transition-all duration-200 cursor-pointer ${
                activeFilter === "overdue"
                  ? "bg-amber-600 text-white border-amber-600 shadow-md shadow-amber-500/10"
                  : "bg-white dark:bg-gray-950 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-850 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
              aria-label="Filter overdue tasks"
            >
              View Overdue
            </button>
            {activeFilter !== "all" && (
              <button
                onClick={() => onFilterChange("all")}
                className="px-3 py-2 text-xs font-bold text-gray-500 hover:text-gray-850 dark:text-gray-400 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Clear active filters"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Resume Last Task */}
        <div className="w-full md:w-auto flex justify-end">
          <button
            onClick={onResumeLastActive}
            disabled={!hasLastActive}
            className="w-full md:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-100 dark:disabled:bg-gray-850 disabled:text-gray-450 dark:disabled:text-gray-600 disabled:cursor-not-allowed text-white rounded-xl font-bold text-xs shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer border border-transparent"
            aria-label="Continue last active lead"
          >
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Continue Last Active Task
          </button>
        </div>

      </div>
    </div>
  );
}
