"use client";

import React from "react";

/**
 * Helper to translate reportType database codes to readable text.
 */
const getReportTypeName = (type) => {
  switch (type) {
    case "analytics":
      return "Analytics Summary";
    case "leaderboard":
      return "Performance Leaderboard";
    case "performance":
      return "Agent Performance Detail";
    default:
      return type;
  }
};

/**
 * Helper to get status colors for report types.
 */
const getReportTypeBadgeClass = (type) => {
  switch (type) {
    case "analytics":
      return "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 border-blue-100 dark:border-blue-900/30";
    case "leaderboard":
      return "bg-purple-50 text-purple-700 dark:bg-purple-950/30 dark:text-purple-400 border-purple-100 dark:border-purple-900/30";
    case "performance":
      return "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-100 dark:border-amber-900/30";
    default:
      return "bg-gray-50 text-gray-700 dark:bg-gray-950/30 dark:text-gray-400 border-gray-100 dark:border-gray-900/30";
  }
};

export default function ReportCard({
  report,
  onDownloadJSON,
  onDownloadCSV,
}) {
  const { reportType, generatedAt, dateRange, generatedBy } = report;

  // Format date range for displaying
  const formatDateStr = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString();
  };

  const dateRangeDisplay = dateRange && (dateRange.from || dateRange.to)
    ? `${formatDateStr(dateRange.from)} - ${formatDateStr(dateRange.to)}`
    : "All Time";

  return (
    <div className="border border-gray-200/80 dark:border-gray-800 rounded-2xl p-5 bg-white dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full group">
      
      {/* Upper Content */}
      <div className="space-y-4">
        {/* Header Title & Badge */}
        <div className="flex items-center justify-between gap-3">
          <span className={`inline-flex px-2.5 py-0.5 text-xs font-bold rounded-full border ${getReportTypeBadgeClass(reportType)}`}>
            {getReportTypeName(reportType)}
          </span>
          <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500">
            {new Date(generatedAt).toLocaleDateString()}
          </span>
        </div>

        {/* Report Summary Info */}
        <div>
          <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
            {getReportTypeName(reportType)} Report
          </h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-1">
            Generated snapshot of distribution activities.
          </p>
        </div>

        {/* Detailed Metadata Grid */}
        <div className="border-t border-b border-gray-100 dark:border-gray-800 py-3.5 space-y-2.5">
          <div className="flex justify-between items-center text-xs font-medium">
            <span className="text-gray-400 dark:text-gray-500">Date Range</span>
            <span className="text-gray-800 dark:text-gray-250 font-bold truncate max-w-[180px]" title={dateRangeDisplay}>
              {dateRangeDisplay}
            </span>
          </div>
          
          <div className="flex justify-between items-center text-xs font-medium">
            <span className="text-gray-400 dark:text-gray-500">Created By</span>
            <span className="text-gray-850 dark:text-gray-250 font-bold truncate max-w-[150px]" title={generatedBy?.name || "System Administrator"}>
              {generatedBy?.name || "System"}
            </span>
          </div>

          <div className="flex justify-between items-center text-xs font-medium">
            <span className="text-gray-400 dark:text-gray-500">Timestamp</span>
            <span className="text-gray-850 dark:text-gray-250 font-bold">
              {new Date(generatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      </div>

      {/* Downloader Action Buttons */}
      <div className="grid grid-cols-2 gap-3.5 mt-5">
        <button
          onClick={() => onDownloadJSON(report)}
          className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-950/50 border border-transparent hover:border-blue-100 dark:hover:border-blue-900/30 rounded-xl transition-all duration-200 cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export JSON
        </button>
        <button
          onClick={() => onDownloadCSV(report)}
          className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 bg-green-50 dark:bg-green-950/30 hover:bg-green-100/50 dark:hover:bg-green-950/50 border border-transparent hover:border-green-100 dark:hover:border-green-900/30 rounded-xl transition-all duration-200 cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export CSV
        </button>
      </div>
    </div>
  );
}
