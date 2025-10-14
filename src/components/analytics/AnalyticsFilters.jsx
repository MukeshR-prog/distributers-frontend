"use client";

import React from "react";

/**
 * AnalyticsFilters Component
 * Allows selecting dynamic duration range presets or specific custom dates.
 */
export default function AnalyticsFilters({
  period = "30d",
  fromDate = "",
  toDate = "",
  onChange,
}) {
  const handlePeriodChange = (newPeriod) => {
    if (newPeriod === "custom") {
      onChange({
        period: newPeriod,
        fromDate: fromDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        toDate: toDate || new Date().toISOString().split("T")[0]
      });
    } else {
      onChange({
        period: newPeriod,
        fromDate: "",
        toDate: ""
      });
    }
  };

  const handleDateChange = (key, val) => {
    onChange({
      period,
      fromDate: key === "fromDate" ? val : fromDate,
      toDate: key === "toDate" ? val : toDate
    });
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      {/* Preset Pills */}
      <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-950 p-1 rounded-xl self-start">
        {[
          { id: "7d", label: "Last 7 Days" },
          { id: "30d", label: "Last 30 Days" },
          { id: "custom", label: "Custom Range" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handlePeriodChange(item.id)}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer ${
              period === item.id
                ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Custom Date Picker Inputs */}
      {period === "custom" && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full lg:w-auto animate-in slide-in-from-top-1 duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">From</span>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => handleDateChange("fromDate", e.target.value)}
              className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2 bg-gray-50/50 dark:bg-gray-955 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200 w-full sm:w-36"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">To</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => handleDateChange("toDate", e.target.value)}
              className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2 bg-gray-50/50 dark:bg-gray-955 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200 w-full sm:w-36"
            />
          </div>
        </div>
      )}
    </div>
  );
}
