"use client";

import React, { useState } from "react";

export default function AutomationHistoryList({ history = [], loading }) {
  const [expandedId, setExpandedId] = useState(null);

  const getActionBadgeColor = (action) => {
    switch (action) {
      case "CREATE_ALERT":
        return "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20";
      case "GENERATE_AI_SUMMARY":
        return "bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-500/20";
      case "GENERATE_REPORT":
        return "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-500/20";
      default:
        return "bg-gray-50 dark:bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-250 dark:border-gray-500/20";
    }
  };

  const getStatusBadgeColor = (status) => {
    return status === "Success"
      ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20"
      : "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-500/20";
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (loading && history.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center shadow-sm animate-pulse space-y-4">
        <div className="h-6 w-1/3 bg-gray-200 dark:bg-gray-800 rounded mx-auto"></div>
        <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-800 rounded mx-auto"></div>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center shadow-sm">
        <p className="text-sm font-semibold text-gray-400 dark:text-gray-550">
          No execution logs recorded yet.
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
                Rule Name / Executed By
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Execution Time
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Action Triggered
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Duration (ms)
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Details
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {history.map((log) => {
              const hasDetails = log.executionResult || log.errorMessage;
              const isExpanded = expandedId === log._id;

              return (
                <React.Fragment key={log._id}>
                  <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-950/20 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-xs font-bold text-gray-950 dark:text-white">
                        {log.ruleId?.name || "Simulation Sandbox"}
                      </div>
                      <div className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold mt-0.5">
                        {log.ruleId ? "System Engine" : "Manual Test Run"}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-750 dark:text-gray-300 font-semibold">
                      {new Date(log.executedAt).toLocaleString(undefined, {
                        dateStyle: "short",
                        timeStyle: "medium"
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getActionBadgeColor(log.actionType)}`}>
                        {log.actionType.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-600 dark:text-gray-400 font-mono font-semibold">
                      {log.executionDuration} ms
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadgeColor(log.executionStatus)}`}>
                        {log.executionStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {hasDetails ? (
                        <button
                          onClick={() => toggleExpand(log._id)}
                          className="text-xs font-bold text-blue-600 dark:text-blue-450 hover:underline focus:outline-none flex items-center gap-1 cursor-pointer"
                        >
                          {isExpanded ? "Hide" : "View"}
                          <svg
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      ) : (
                        <span className="text-xs text-gray-400 dark:text-gray-600 font-semibold">—</span>
                      )}
                    </td>
                  </tr>

                  {hasDetails && isExpanded && (
                    <tr className="bg-gray-50/40 dark:bg-gray-950/20">
                      <td colSpan="6" className="px-6 py-4 border-t border-gray-100 dark:border-gray-800">
                        <div className="space-y-2.5">
                          {log.errorMessage && (
                            <div className="bg-rose-50/50 dark:bg-rose-950/15 border border-rose-100 dark:border-rose-900/30 p-3.5 rounded-xl">
                              <span className="text-[10px] font-bold text-rose-500 uppercase block mb-1">Error Details</span>
                              <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 font-mono break-all">
                                {log.errorMessage}
                              </p>
                            </div>
                          )}

                          {log.executionResult && (
                            <div className="bg-gray-100/50 dark:bg-gray-850/50 border border-gray-200 dark:border-gray-800/80 p-3.5 rounded-xl">
                              <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase block mb-1">Execution Payload / Result</span>
                              <pre className="text-xs text-gray-850 dark:text-gray-200 font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-60">
                                {JSON.stringify(log.executionResult, null, 2)}
                              </pre>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
