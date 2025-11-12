"use client";

import React from "react";

export default function ScheduledReportsTable({ rules = [], loading }) {
  const reportRules = rules.filter(
    (r) =>
      r.triggerType === "WEEKLY_REPORT" ||
      r.triggerType === "MONTHLY_REPORT" ||
      r.action?.type === "GENERATE_REPORT"
  );

  const getScheduleLabel = (triggerType) => {
    if (triggerType === "WEEKLY_REPORT") return "Every Friday at 6:00 PM";
    if (triggerType === "MONTHLY_REPORT") return "1st of the month at 9:00 AM";
    return "Event-Driven Trigger";
  };

  const statusColors = {
    Active: "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 border-blue-200 dark:border-blue-900/50",
    Running: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/50 animate-pulse",
    Paused: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700",
    Executed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50",
    Error: "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-450 border-rose-200 dark:border-rose-900/50"
  };

  if (loading && reportRules.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center shadow-sm animate-pulse space-y-4">
        <div className="h-6 w-1/3 bg-gray-200 dark:bg-gray-800 rounded mx-auto"></div>
        <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-800 rounded mx-auto"></div>
      </div>
    );
  }

  if (reportRules.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center shadow-sm">
        <p className="text-sm font-semibold text-gray-400 dark:text-gray-550">
          No scheduled report rules configured.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
          <thead className="bg-gray-50 dark:bg-gray-950/40">
            <tr>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Rule Name
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Report Format
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Schedule Frequency
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Last Run
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Next Scheduled Run
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {reportRules.map((rule) => (
              <tr key={rule._id} className="hover:bg-gray-50/50 dark:hover:bg-gray-950/20 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-xs font-bold text-gray-950 dark:text-white">
                    {rule.name}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-700 dark:text-gray-300 font-semibold capitalize">
                  {rule.action?.params?.reportType || "analytics"} Report
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-700 dark:text-gray-300 font-semibold">
                  {getScheduleLabel(rule.triggerType)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-600 dark:text-gray-400 font-semibold">
                  {rule.lastRun
                    ? new Date(rule.lastRun).toLocaleString(undefined, {
                        dateStyle: "short",
                        timeStyle: "short"
                      })
                    : "Never"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-xs text-blue-600 dark:text-blue-450 font-bold">
                  {rule.nextRun && rule.isEnabled
                    ? new Date(rule.nextRun).toLocaleString(undefined, {
                        dateStyle: "short",
                        timeStyle: "short"
                      })
                    : "—"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-0.5 text-[10px] font-extrabold rounded-full border ${statusColors[rule.status] || statusColors.Active}`}>
                    {rule.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
