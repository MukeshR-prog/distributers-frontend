"use client";

import React, { useState } from "react";

export default function RecommendationList({ recommendations = [] }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (idx) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  const priorityStyles = {
    High: "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-450 border-rose-100 dark:border-rose-900/50",
    Medium: "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-450 border-amber-100 dark:border-amber-900/50",
    Low: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-450 border-emerald-100 dark:border-emerald-900/50"
  };

  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400 font-semibold text-xs bg-gray-50 dark:bg-gray-850 rounded-xl border border-gray-150 dark:border-gray-800">
        No active operational recommendations.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {recommendations.map((rec, idx) => {
        const isExpanded = expandedIndex === idx;
        const currentStyle = priorityStyles[rec.priority] || priorityStyles.Low;

        return (
          <div
            key={idx}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden transition-all duration-200 hover:shadow-sm"
          >
            <div
              onClick={() => toggleExpand(idx)}
              className="p-4 flex items-start justify-between gap-4 cursor-pointer hover:bg-gray-50/50 dark:hover:bg-gray-850/30 transition-colors"
            >
              <div className="space-y-1.5 flex-grow">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[10px] font-black border px-2 py-0.5 rounded-full ${currentStyle}`}>
                    {rec.priority} Priority
                  </span>
                  <span className="text-xxs font-bold text-gray-400 dark:text-gray-500">
                    Recommendation #{idx + 1}
                  </span>
                </div>
                <h5 className="text-sm font-bold text-gray-900 dark:text-white leading-relaxed">
                  {rec.recommendation}
                </h5>
                <p className="text-xs text-gray-605 dark:text-gray-400 font-semibold leading-relaxed">
                  <span className="font-bold text-gray-550 dark:text-gray-400">Reason: </span>
                  {rec.reason}
                </p>
              </div>

              <button className="text-gray-400 dark:text-gray-500 hover:text-gray-650 dark:hover:text-gray-300 p-1 flex-shrink-0">
                <svg
                  className={`w-5 h-5 transform transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* Expandable Supporting Metrics Section */}
            {isExpanded && rec.supportingMetrics && Object.keys(rec.supportingMetrics).length > 0 && (
              <div className="bg-gray-50/70 dark:bg-gray-850/40 border-t border-gray-150 dark:border-gray-800 p-4">
                <h6 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">
                  Supporting Metrics & Evidence
                </h6>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {Object.entries(rec.supportingMetrics).map(([key, val]) => (
                    <div
                      key={key}
                      className="bg-white dark:bg-gray-905 border border-gray-150 dark:border-gray-800 rounded-lg p-2.5 shadow-sm"
                    >
                      <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-tight block truncate">
                        {key}
                      </span>
                      <span className="text-sm font-black text-gray-850 dark:text-gray-100">
                        {typeof val === "object" ? JSON.stringify(val) : String(val)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
