"use client";

import React from "react";

export default function LiveAlertsPanel({ alerts, onEscalate }) {
  const getSeverityStyle = (severity) => {
    switch (severity) {
      case "critical":
        return "bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-450 border-rose-500/20";
      case "high":
        return "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border-amber-500/20";
      default:
        return "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border-blue-500/20";
    }
  };

  const list = alerts || [];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col h-[350px]">
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-850 pb-3 mb-4">
        <div>
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
            Correlated Alert Groups
          </h3>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-0.5">
            Grouped warnings and alarms
          </p>
        </div>
        <span className="text-[10px] font-black text-indigo-650 dark:text-indigo-400 bg-indigo-55/60 dark:bg-indigo-950/30 px-2 py-0.5 rounded border border-indigo-500/10">
          ACTIVE: {list.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {list.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
            All systems running within normal limits
          </div>
        ) : (
          list.map((alert, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl border flex flex-col gap-2.5 transition-all duration-300 ${getSeverityStyle(alert.severity)}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[8px] font-extrabold uppercase tracking-widest px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10 mb-1.5 inline-block">
                    {alert.severity} • {alert.affectedTeam}
                  </span>
                  <h4 className="text-xs font-black tracking-tight break-words">
                    {alert.rootCause}
                  </h4>
                </div>
                
                {onEscalate && (alert.severity === "critical" || alert.severity === "high") ? (
                  <span className="text-[9px] font-bold text-rose-600 dark:text-rose-400 bg-rose-500/10 dark:bg-rose-500/20 px-2 py-1 rounded border border-rose-500/20 uppercase tracking-wider flex-shrink-0">
                    Auto Escalated
                  </span>
                ) : (
                  onEscalate && (
                    <button
                      onClick={() => onEscalate(alert)}
                      className="text-[9px] font-extrabold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 px-2.5 py-1 rounded border border-indigo-500/20 transition-all uppercase tracking-wider flex-shrink-0"
                    >
                      Escalate
                    </button>
                  )
                )}
              </div>

              <div className="border-t border-current/10 pt-2 space-y-1">
                <span className="text-[9px] font-bold uppercase tracking-wider block opacity-70">
                  Correlated Indicators ({alert.correlatedAlerts?.length || 0}):
                </span>
                <ul className="list-disc pl-3 text-[10px] font-medium space-y-0.5 opacity-90">
                  {alert.correlatedAlerts?.map((c, idx) => (
                    <li key={idx} className="break-words">{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
