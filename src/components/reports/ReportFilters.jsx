"use client";

import React from "react";

/**
 * ReportFilters Component
 * Allows filtering report history by type, preset periods, or custom date ranges.
 */
export default function ReportFilters({
  filters = {
    reportType: "",
    period: "30d",
    fromDate: "",
    toDate: "",
  },
  onChange,
}) {
  const handlePeriodChange = (newPeriod) => {
    let fromDate = "";
    let toDate = "";

    if (newPeriod === "custom") {
      fromDate = filters.fromDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
      toDate = filters.toDate || new Date().toISOString().split("T")[0];
    } else if (newPeriod === "month") {
      const start = new Date();
      start.setDate(1);
      fromDate = start.toISOString().split("T")[0];
      toDate = new Date().toISOString().split("T")[0];
    }

    onChange({
      ...filters,
      period: newPeriod,
      fromDate,
      toDate,
    });
  };

  const handleDateChange = (key, val) => {
    onChange({
      ...filters,
      [key]: val,
    });
  };

  const handleTypeChange = (e) => {
    onChange({
      ...filters,
      reportType: e.target.value,
    });
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5 transition-all duration-200">
      
      {/* Filters Left Section: Type and Presets */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        {/* Report Type Select */}
        <div className="flex flex-col gap-1.5 min-w-[180px]">
          <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Report Type</label>
          <select
            value={filters.reportType}
            onChange={handleTypeChange}
            className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
          >
            <option value="">All Types</option>
            <option value="analytics">Analytics Summary</option>
            <option value="leaderboard">Performance Leaderboard</option>
            <option value="performance">Agent Performance Detail</option>
          </select>
        </div>

        {/* Date Presets Button Group */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Date Presets</span>
          <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-950 p-1.5 rounded-xl self-start">
            {[
              { id: "7d", label: "7 Days" },
              { id: "30d", label: "30 Days" },
              { id: "month", label: "This Month" },
              { id: "custom", label: "Custom" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePeriodChange(item.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer ${
                  filters.period === item.id
                    ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm border border-gray-200/30 dark:border-gray-700/30"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filters Right Section: Custom Date Picker Inputs */}
      {filters.period === "custom" && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto animate-in slide-in-from-top-1 duration-200">
          <div className="flex flex-col gap-1.5 w-full sm:w-auto">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">From</span>
            <input
              type="date"
              value={filters.fromDate}
              onChange={(e) => handleDateChange("fromDate", e.target.value)}
              className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200 w-full sm:w-36"
            />
          </div>

          <div className="flex flex-col gap-1.5 w-full sm:w-auto">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">To</span>
            <input
              type="date"
              value={filters.toDate}
              onChange={(e) => handleDateChange("toDate", e.target.value)}
              className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2 bg-gray-50/50 dark:bg-gray-955 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200 w-full sm:w-36"
            />
          </div>
        </div>
      )}
    </div>
  );
}
