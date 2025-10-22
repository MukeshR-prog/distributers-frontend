"use client";

import React, { useState, useMemo } from "react";

export default function AuditDetailsDrawer({ isOpen, onClose, log }) {
  const [activeTab, setActiveTab] = useState("diff"); // "diff" or "raw"
  const [showUnchanged, setShowUnchanged] = useState(false);

  // Compute key-value differences for changed fields
  const diffs = useMemo(() => {
    if (!log) return [];
    const prev = log.previousState || {};
    const next = log.newState || {};
    
    const allKeys = Array.from(
      new Set([...Object.keys(prev), ...Object.keys(next)])
    ).filter(
      (k) =>
        k !== "__v" &&
        k !== "password" &&
        k !== "_id" &&
        k !== "createdAt" &&
        k !== "updatedAt"
    );

    return allKeys.map((key) => {
      const prevVal = prev[key];
      const newVal = next[key];

      const strPrev = JSON.stringify(prevVal);
      const strNew = JSON.stringify(newVal);

      let status = "unchanged";
      if (!(key in prev)) {
        status = "added";
      } else if (!(key in next)) {
        status = "removed";
      } else if (strPrev !== strNew) {
        status = "modified";
      }

      return {
        key,
        prevVal,
        newVal,
        status,
      };
    });
  }, [log]);

  const visibleDiffs = useMemo(() => {
    if (showUnchanged) return diffs;
    return diffs.filter((d) => d.status !== "unchanged");
  }, [diffs, showUnchanged]);

  if (!isOpen || !log) return null;

  // Format date
  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const getActionColor = (action) => {
    switch (action) {
      case "AGENT_CREATED":
      case "DISTRIBUTION_UPLOADED":
        return "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20";
      case "AGENT_DELETED":
        return "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-500/20";
      default:
        return "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-500/20";
    }
  };

  const renderValue = (val) => {
    if (val === null || val === undefined) return <span className="text-gray-400 font-semibold italic text-xs">null</span>;
    if (typeof val === "object") {
      return (
        <pre className="text-[11px] leading-relaxed font-mono bg-gray-55 dark:bg-gray-950 p-2 rounded-lg border border-gray-100 dark:border-gray-800 text-gray-700 dark:text-gray-300 max-h-[150px] overflow-auto">
          {JSON.stringify(val, null, 2)}
        </pre>
      );
    }
    return <span className="font-mono text-xs break-all text-gray-750 dark:text-gray-300">{String(val)}</span>;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        {/* Overlay backdrop */}
        <div 
          className="absolute inset-0 bg-gray-950/40 dark:bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-out" 
          onClick={onClose}
        />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          {/* Panel */}
          <div className="pointer-events-auto w-screen max-w-3xl transform bg-white dark:bg-gray-900 shadow-2xl transition-all duration-300 ease-in-out border-l border-gray-200 dark:border-gray-800">
            <div className="flex h-full flex-col overflow-y-scroll">
              
              {/* Header */}
              <div className="border-b border-gray-100 dark:border-gray-800 p-6 bg-gray-50/50 dark:bg-gray-900/50 sticky top-0 backdrop-blur-md z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getActionColor(log.actionType)}`}>
                        {log.actionType.replace("_", " ")}
                      </span>
                      <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                        Entity: {log.entityType}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white" id="slide-over-title">
                      Audit Log Details
                    </h2>
                  </div>
                  <div className="ml-3 flex h-7 items-center">
                    <button
                      type="button"
                      className="rounded-xl p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-850 transition-all duration-200"
                      onClick={onClose}
                    >
                      <span className="sr-only">Close panel</span>
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="relative flex-1 p-6 space-y-6">
                {/* Meta details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 dark:bg-gray-950/40 p-5 rounded-2xl border border-gray-100 dark:border-gray-850">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-450" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider w-24">Actor:</span>
                      <span className="text-sm font-bold text-gray-800 dark:text-gray-250">
                        {log.performedBy?.name || "System"} ({log.performedBy?.role || "unknown"})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-455" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider w-24">Email:</span>
                      <span className="text-sm text-gray-600 dark:text-gray-300 font-semibold">
                        {log.performedBy?.email || "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-455" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11.5V10m.048-1.11H8m.05-.09A13.97 13.97 0 003 16.291m3-1.3l.054-.09a13.963 13.963 0 003.25-3.57M18 9v2m0-2a2 2 0 11-4 0v2m4-2a2 2 0 11-4 0m4 0v2M12 21a9.003 9.003 0 008.313-12.45L14.375 17" />
                      </svg>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider w-24">Entity ID:</span>
                      <span className="text-xs font-mono bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 px-2 py-1 rounded text-gray-600 dark:text-gray-300 truncate">
                        {log.entityId}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-455" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider w-24">Time:</span>
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        {formatDate(log.createdAt)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-455" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider w-24">IP:</span>
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        {log.ipAddress}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-gray-455 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">User Agent:</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 leading-normal line-clamp-2 max-w-[280px]">
                          {log.userAgent}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* State Section */}
                <div className="space-y-4">
                  {/* Tab header */}
                  <div className="flex items-center justify-between border-b border-gray-150 dark:border-gray-800 pb-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setActiveTab("diff")}
                        className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                          activeTab === "diff"
                            ? "bg-blue-600 text-white shadow-sm"
                            : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                        }`}
                      >
                        Visual Changes
                      </button>
                      <button
                        onClick={() => setActiveTab("raw")}
                        className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                          activeTab === "raw"
                            ? "bg-blue-600 text-white shadow-sm"
                            : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                        }`}
                      >
                        Raw JSON View
                      </button>
                    </div>

                    {activeTab === "diff" && (
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={showUnchanged}
                          onChange={(e) => setShowUnchanged(e.target.checked)}
                          className="rounded text-blue-600 focus:ring-blue-500 h-3.5 w-3.5 border-gray-300"
                        />
                        <span className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
                          Show Unchanged
                        </span>
                      </label>
                    )}
                  </div>

                  {/* Tab content */}
                  {activeTab === "diff" ? (
                    <div className="space-y-3">
                      {visibleDiffs.length === 0 ? (
                        <div className="text-center py-12 bg-gray-50/50 dark:bg-gray-950/30 rounded-2xl border border-gray-150 dark:border-gray-850">
                          <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold">
                            {diffs.length === 0 
                              ? "No attributes to track changes for." 
                              : "No modifications found. All attributes match."}
                          </p>
                        </div>
                      ) : (
                        <div className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden bg-white dark:bg-gray-900 shadow-sm">
                          <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                              <thead className="bg-gray-50/50 dark:bg-gray-800/20">
                                <tr>
                                  <th className="px-5 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-1/4">Field</th>
                                  <th className="px-5 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-3/8">Previous</th>
                                  <th className="px-5 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-3/8">New Value</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100 dark:divide-gray-800/40">
                                {visibleDiffs.map((diff) => {
                                  let rowClass = "hover:bg-gray-50/50 dark:hover:bg-gray-800/20";
                                  if (diff.status === "added") rowClass += " bg-emerald-50/10 dark:bg-emerald-950/5";
                                  if (diff.status === "removed") rowClass += " bg-rose-50/10 dark:bg-rose-950/5";
                                  if (diff.status === "modified") rowClass += " bg-amber-50/10 dark:bg-amber-950/5";

                                  return (
                                    <tr key={diff.key} className={rowClass}>
                                      <td className="px-5 py-3.5 text-xs font-bold text-gray-900 dark:text-gray-150 flex items-center gap-2">
                                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                          diff.status === "added" ? "bg-emerald-500" :
                                          diff.status === "removed" ? "bg-rose-500" :
                                          diff.status === "modified" ? "bg-amber-500" : "bg-gray-300 dark:bg-gray-600"
                                        }`} />
                                        <span className="font-mono truncate max-w-[140px]" title={diff.key}>{diff.key}</span>
                                      </td>
                                      <td className="px-5 py-3.5">
                                        {diff.status === "added" ? (
                                          <span className="text-gray-400 dark:text-gray-550 italic text-xs font-semibold">Does not exist</span>
                                        ) : (
                                          renderValue(diff.prevVal)
                                        )}
                                      </td>
                                      <td className="px-5 py-3.5">
                                        {diff.status === "removed" ? (
                                          <span className="text-gray-400 dark:text-gray-550 italic text-xs font-semibold">Deleted</span>
                                        ) : (
                                          renderValue(diff.newVal)
                                        )}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider">Previous State</h4>
                        {log.previousState ? (
                          <pre className="p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-auto bg-gray-55 dark:bg-gray-950 border border-gray-150 dark:border-gray-800 text-gray-850 dark:text-gray-300 max-h-[450px]">
                            {JSON.stringify(log.previousState, null, 2)}
                          </pre>
                        ) : (
                          <div className="p-8 rounded-xl bg-gray-50 dark:bg-gray-950 text-gray-400 dark:text-gray-600 text-center text-sm font-semibold border border-gray-200 dark:border-gray-805">
                            No Prior Snapshot (Creation Action)
                          </div>
                        )}
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-emerald-500 dark:text-emerald-400 uppercase tracking-wider">New State</h4>
                        {log.newState ? (
                          <pre className="p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-auto bg-gray-55 dark:bg-gray-950 border border-gray-150 dark:border-gray-800 text-gray-850 dark:text-gray-300 max-h-[450px]">
                            {JSON.stringify(log.newState, null, 2)}
                          </pre>
                        ) : (
                          <div className="p-8 rounded-xl bg-gray-50 dark:bg-gray-950 text-gray-400 dark:text-gray-600 text-center text-sm font-semibold border border-gray-200 dark:border-gray-805">
                            No New Snapshot (Deletion Action)
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Footer */}
              <div className="border-t border-gray-100 dark:border-gray-800 p-4 bg-gray-50 dark:bg-gray-950/30 flex justify-end sticky bottom-0 backdrop-blur-md">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-850 px-5 py-2.5 text-sm font-bold text-gray-700 dark:text-gray-200 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 cursor-pointer"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
