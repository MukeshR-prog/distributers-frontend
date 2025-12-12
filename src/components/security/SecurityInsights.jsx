"use client";

import React from "react";

export default function SecurityInsights({ alerts = [], recommendations = [], onScanNow, scanning = false }) {
  
  const getSeverityBadgeClass = (severity) => {
    switch (severity) {
      case "critical":
        return "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 border-rose-100 dark:border-rose-900/30 animate-pulse";
      case "high":
        return "bg-orange-50 text-orange-700 dark:bg-orange-950/20 dark:text-orange-400 border-orange-100 dark:border-orange-900/30";
      case "medium":
        return "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-450 border-amber-100 dark:border-amber-900/30";
      default:
        return "bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400 border-blue-100 dark:border-blue-900/30";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">
            Threat Diagnostics & Compliance Rules
          </h4>
          <p className="text-xs text-gray-550 dark:text-gray-400 font-semibold">
            Real-time scanner logs, risk indicator flags, and system suggestions.
          </p>
        </div>

        <button
          onClick={onScanNow}
          disabled={scanning}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-xs rounded-xl shadow-sm cursor-pointer flex items-center gap-1.5 transition-all duration-200"
        >
          {scanning ? (
            <>
              <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4}></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Auditing...
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18.5" />
              </svg>
              Trigger Threat Scan
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Alerts */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping" />
            <h5 className="font-bold text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
              Active Security Risk Indicators ({alerts.length})
            </h5>
          </div>

          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
            {alerts.length > 0 ? (
              alerts.map((alert, idx) => (
                <div
                  key={`${alert.id || alert.title}-${idx}`}
                  className="p-4 bg-gray-50/50 dark:bg-gray-950/40 border border-gray-150 dark:border-gray-800/80 rounded-xl flex items-start gap-3 hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
                >
                  <div className="mt-0.5">
                    <span className={`inline-flex px-2 py-0.5 text-[9px] font-black uppercase rounded border ${getSeverityBadgeClass(alert.severity)}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h6 className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                      {alert.title}
                    </h6>
                    <span className="block text-[9px] text-gray-400 dark:text-gray-500 font-semibold mt-0.5">
                      Class: {alert.type}
                    </span>
                    <p className="text-xs text-gray-550 dark:text-gray-400 font-semibold mt-2 leading-relaxed">
                      {alert.description}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 text-gray-400 italic text-xs font-semibold">
                🟢 No active risk indicators detected. Score is optimal.
              </div>
            )}
          </div>
        </div>

        {/* Security Recommendations */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h5 className="font-bold text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
              AI Security Advisories ({recommendations.length})
            </h5>
          </div>

          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
            {recommendations.length > 0 ? (
              recommendations.map((rec, idx) => (
                <div
                  key={`${rec.id || rec.title}-${idx}`}
                  className="p-4 bg-gray-50/50 dark:bg-gray-950/40 border border-gray-150 dark:border-gray-800/80 rounded-xl flex items-start gap-3 hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
                >
                  <div className="mt-0.5 p-1.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-lg">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h6 className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                      {rec.title}
                    </h6>
                    <span className="block text-[9px] text-gray-400 dark:text-gray-500 font-semibold mt-0.5">
                      Scope Target: {rec.targetUser}
                    </span>
                    <p className="text-xs text-gray-555 dark:text-gray-400 font-semibold mt-2 leading-relaxed">
                      {rec.description}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 text-gray-400 italic text-xs font-semibold">
                ✓ System is fully optimized. No pending compliance advisories.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
