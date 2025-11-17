"use client";

import React from "react";

export default function LiveActivityFeed({ activities }) {
  const getActionDetails = (act) => {
    const timeString = act.createdAt ? new Date(act.createdAt).toLocaleTimeString() : "";
    const author = act.performedBy?.name || "System";

    switch (act.actionType) {
      case "AGENT_CREATED":
        return {
          icon: "👤",
          color: "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border-indigo-150/20",
          message: `${author} registered new agent: ${act.metadata?.agentName || "Unknown"}`
        };
      case "AGENT_DELETED":
        return {
          icon: "🗑️",
          color: "bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-450 border-rose-150/20",
          message: `${author} removed agent: ${act.metadata?.agentName || act.entityId}`
        };
      case "DISTRIBUTION_UPLOADED":
        return {
          icon: "📤",
          color: "bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border-blue-150/20",
          message: `${author} uploaded task batch file: ${act.metadata?.fileName || "distribution"}`
        };
      case "REPORT_GENERATED":
      case "REPORT_GENERATED_AUTOMATICALLY":
        return {
          icon: "📊",
          color: "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border-emerald-150/20",
          message: `Operational report compiled automatically: Type ${act.metadata?.reportType || "analytics"}`
        };
      case "STATUS_UPDATED":
        return {
          icon: "🔄",
          color: "bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-150/20",
          message: `${author} updated record status to '${act.metadata?.status || "completed"}'`
        };
      case "AUTOMATION_EXECUTED":
        return {
          icon: "🤖",
          color: "bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 border-purple-150/20",
          message: `Automation Rule '${act.metadata?.ruleName || "Automation"}' ran action: ${act.metadata?.actionType || act.metadata?.message || "Trigger"}`
        };
      case "REASSIGNED":
      case "REASSIGNED_BATCH":
        return {
          icon: "🔀",
          color: "bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400 border-teal-150/20",
          message: `Workload balance reassigned ${act.metadata?.count || 1} tasks to ${act.metadata?.newAgentName || "agent"}`
        };
      default:
        return {
          icon: "🔔",
          color: "bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-150/20",
          message: act.metadata?.message || `System event recorded: ${act.actionType}`
        };
    }
  };

  const list = activities || [];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col h-[350px]">
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-850 pb-3 mb-4">
        <div>
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
            Live Activity Feed
          </h3>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-0.5">
            Real-time scrolling system updates
          </p>
        </div>
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3.5 pr-2 custom-scrollbar">
        {list.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
            No recent activity recorded
          </div>
        ) : (
          list.map((act, i) => {
            const details = getActionDetails(act);
            return (
              <div key={act._id || i} className="flex items-start gap-3 text-xs leading-relaxed group">
                <div className={`h-7 w-7 rounded-xl border flex items-center justify-center flex-shrink-0 text-sm ${details.color}`}>
                  {details.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-850 dark:text-gray-200 font-medium break-words">
                    {details.message}
                  </p>
                  <span className="text-[10px] text-gray-450 dark:text-gray-500 font-bold mt-0.5 block">
                    {act.createdAt ? new Date(act.createdAt).toLocaleTimeString() : ""}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
