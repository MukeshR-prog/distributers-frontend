"use client";

import React from "react";

export default function ExecutiveActionCenter({ actions }) {
  const actionList = actions || [];

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case "Critical":
        return {
          border: "border-rose-100 dark:border-rose-950/30",
          bg: "bg-rose-50/50 dark:bg-rose-950/10",
          badge: "bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400",
          iconColor: "text-rose-600 dark:text-rose-400",
          iconBg: "bg-rose-100 dark:bg-rose-950/40"
        };
      case "High":
        return {
          border: "border-amber-100 dark:border-amber-955/30",
          bg: "bg-amber-50/30 dark:bg-amber-955/5",
          badge: "bg-amber-100 dark:bg-amber-955/50 text-amber-700 dark:text-amber-450",
          iconColor: "text-amber-600 dark:text-amber-400",
          iconBg: "bg-amber-100 dark:bg-amber-955/40"
        };
      case "Medium":
        return {
          border: "border-blue-100 dark:border-blue-950/30",
          bg: "bg-blue-50/30 dark:bg-blue-950/5",
          badge: "bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400",
          iconColor: "text-blue-600 dark:text-blue-400",
          iconBg: "bg-blue-100 dark:bg-blue-950/40"
        };
      default:
        return {
          border: "border-gray-200 dark:border-gray-800",
          bg: "bg-gray-50/50 dark:bg-gray-850/20",
          badge: "bg-gray-150 dark:bg-gray-800 text-gray-750 dark:text-gray-300",
          iconColor: "text-gray-600 dark:text-gray-400",
          iconBg: "bg-gray-100 dark:bg-gray-800"
        };
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col">
      <div className="mb-5">
        <h4 className="text-sm font-bold text-gray-850 dark:text-gray-200 mb-1">
          Executive Decision & Action Center
        </h4>
        <p className="text-xxs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider">
          Prioritized operational interventions
        </p>
      </div>

      <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
        {actionList.length > 0 ? (
          actionList.map((act, index) => {
            const style = getPriorityStyle(act.priorityLevel);
            return (
              <div
                key={index}
                className={`p-4 border rounded-xl flex gap-3.5 items-start transition-all hover:-translate-y-0.5 ${style.border} ${style.bg}`}
              >
                {/* Priority Icon */}
                <div className={`p-2 rounded-lg flex-shrink-0 ${style.iconColor} ${style.iconBg}`}>
                  {act.priorityLevel === "Critical" ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  ) : act.priorityLevel === "High" ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  )}
                </div>

                {/* Content */}
                <div className="space-y-1.5 flex-grow">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{act.action}</span>
                    <span className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${style.badge}`}>
                      {act.priorityLevel}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-gray-950 dark:text-white leading-relaxed">{act.reason}</p>

                  {act.supportingMetrics && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {Object.entries(act.supportingMetrics).map(([k, v]) => (
                        <span key={k} className="text-[10px] font-bold text-gray-500 dark:text-gray-400 bg-white/40 dark:bg-black/10 border border-gray-150 dark:border-gray-800 px-2 py-0.5 rounded">
                          {k}: {v}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center p-6 bg-gray-50/50 dark:bg-gray-950/20 border border-gray-150 dark:border-gray-800 rounded-xl text-xs font-bold text-gray-400 dark:text-gray-600">
            All systems nominal. No immediate administrative actions flagged.
          </div>
        )}
      </div>
    </div>
  );
}
