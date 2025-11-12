"use client";

import React from "react";

export default function AutomationRuleCard({ rule, onToggle, onEdit, onDelete }) {
  const triggerLabels = {
    SLA_RISK: "SLA Risk Breach Check",
    OVERDUE_TASKS: "Overdue Tasks Threshold Check",
    WORKLOAD_THRESHOLD: "Agent Capacity Limit Check",
    WEEKLY_REPORT: "Weekly Automated Briefing",
    MONTHLY_REPORT: "Monthly Operations Report"
  };

  const actionLabels = {
    GENERATE_AI_SUMMARY: "Generate Groq AI Operations Brief",
    CREATE_ALERT: "Broadcast High Alert Notification",
    GENERATE_REPORT: "Compile Automated PDF/Excel Report"
  };

  const statusColors = {
    Active: "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 border-blue-200 dark:border-blue-900/50",
    Running: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/50 animate-pulse",
    Paused: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700",
    Executed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50",
    Error: "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-450 border-rose-200 dark:border-rose-900/50"
  };

  const formatCondition = (cond) => {
    if (!cond || !cond.field) return "Always runs (Time Schedule)";
    const fieldLabel = cond.field === "slaRisk" ? "SLA Risk" : cond.field === "overdueTasks" ? "Overdue Tasks" : "Workload Tasks";
    return `IF ${fieldLabel} ${cond.operator || "=="} ${cond.value}`;
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full">
      {/* Upper Section */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="text-base font-bold text-gray-900 dark:text-white tracking-tight leading-snug">{rule.name}</h4>
            <span className="text-[10px] font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-widest block mt-0.5">
              {triggerLabels[rule.triggerType] || rule.triggerType}
            </span>
          </div>

          {/* Toggle Switch */}
          <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
            <input
              type="checkbox"
              checked={rule.isEnabled}
              onChange={() => onToggle(rule)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-gray-200 dark:bg-gray-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {/* Condition details */}
        <div className="bg-gray-50/70 dark:bg-gray-850/30 p-3 rounded-xl border border-gray-150/50 dark:border-gray-800/50 space-y-1.5">
          <div>
            <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase block tracking-wider">Trigger Rule Condition</span>
            <span className="text-xs font-bold text-gray-900 dark:text-gray-100">{formatCondition(rule.condition)}</span>
          </div>
          <div className="pt-1.5 border-t border-gray-200/50 dark:border-gray-800/50">
            <span className="text-[9px] font-bold text-gray-400 dark:text-gray-550 uppercase block tracking-wider">Operational Action</span>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-450 block truncate">{actionLabels[rule.action?.type] || rule.action?.type}</span>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-4">
        <div className="text-[10px] font-bold text-gray-400 dark:text-gray-550 space-y-0.5">
          <div>
            Last Executed: <span className="text-gray-750 dark:text-gray-350">{rule.lastRun ? new Date(rule.lastRun).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' }) : "Never"}</span>
          </div>
          {rule.nextRun && rule.isEnabled && (
            <div>
              Next Execution: <span className="text-blue-600 dark:text-blue-450">{new Date(rule.nextRun).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Status Badge */}
          <span className={`px-2.5 py-0.5 text-[10px] font-extrabold rounded-full border ${statusColors[rule.status] || statusColors.Active}`}>
            {rule.status}
          </span>

          <button
            onClick={() => onEdit(rule)}
            className="p-1.5 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-450 transition-colors cursor-pointer"
            title="Edit Rule"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>

          <button
            onClick={() => onDelete(rule)}
            className="p-1.5 text-gray-400 dark:text-gray-500 hover:text-rose-600 dark:hover:text-rose-450 transition-colors cursor-pointer"
            title="Delete Rule"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
