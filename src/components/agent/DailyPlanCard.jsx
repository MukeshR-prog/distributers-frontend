"use client";

import React from "react";
import PriorityBadge from "../tasks/PriorityBadge";
import DueDateIndicator from "../tasks/DueDateIndicator";

export default function DailyPlanCard({ tasks = [], onStatusChange, loading = false }) {
  const getSlaBadgeClass = (slaStatus) => {
    switch (slaStatus) {
      case "overdue":
        return "bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-455 border-rose-100 dark:border-rose-900/30";
      case "approaching_deadline":
        return "bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-450 border-amber-100 dark:border-amber-900/30";
      default:
        return "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col h-full transition-all duration-300">
      <div className="flex items-center justify-between mb-5">
        <div className="space-y-1">
          <h3 className="text-sm font-extrabold text-gray-800 dark:text-gray-200 uppercase tracking-wider flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
            </svg>
            Today's Focus Plan
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
            Your top urgent assignments prioritized by SLA and criticality.
          </p>
        </div>
        <span className="px-2.5 py-1 text-[10px] font-extrabold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400 border border-indigo-150 dark:border-indigo-900/30 rounded-xl">
          {tasks.length} Target Tasks
        </span>
      </div>

      <div className="flex-1 space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-16 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-2xl" />
          ))
        ) : tasks.length > 0 ? (
          tasks.map((task) => (
            <div
              key={task._id}
              className="p-4 bg-gray-50/50 dark:bg-gray-950/30 border border-gray-150 dark:border-gray-800/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-gray-300 dark:hover:border-gray-700 transition-colors duration-200"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-black text-gray-900 dark:text-white">
                    {task.firstName}
                  </span>
                  <PriorityBadge priority={task.priority} />
                  <span className={`px-2 py-0.5 text-[9px] font-black rounded-md border uppercase tracking-wider ${getSlaBadgeClass(task.slaStatus)}`}>
                    {task.slaStatus ? task.slaStatus.replace("_", " ") : "on track"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-500 dark:text-gray-400 font-semibold">
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {task.phone}
                  </span>
                  {task.dueDate && (
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <DueDateIndicator dueDate={task.dueDate} />
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <select
                  value={task.status}
                  onChange={(e) => onStatusChange(task.distributionId || task.id, e.target.value)}
                  className="text-xs font-bold border border-gray-200 dark:border-gray-800 rounded-xl px-2.5 py-1.5 bg-white dark:bg-gray-900 text-gray-850 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 cursor-pointer"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
            <svg className="w-10 h-10 text-gray-400 dark:text-gray-550 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs font-extrabold text-gray-700 dark:text-gray-300">
              Clear Queue!
            </p>
            <p className="text-[10px] text-gray-500 dark:text-gray-550 font-semibold mt-1">
              You have no active pending tasks on your checklist today.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
