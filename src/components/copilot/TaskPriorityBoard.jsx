"use client";

import React from "react";

function TaskPriorityBoard({ plannerData, onNavigateTab, onStatusUpdate, loading }) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full animate-pulse text-left">
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/3 mb-4"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-40 bg-gray-150 dark:bg-gray-800 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const { overdue = [], dueToday = [], highRisk = [] } = plannerData || {};

  const getPriorityColor = (prio) => {
    switch (prio) {
      case "critical":
        return "bg-rose-50 dark:bg-rose-955/20 text-rose-700 dark:text-rose-400 border border-rose-100 dark:border-rose-900/30";
      case "high":
        return "bg-amber-50 dark:bg-amber-955/20 text-amber-700 dark:text-amber-400 border border-amber-100 dark:border-amber-900/30";
      default:
        return "bg-gray-50 dark:bg-gray-850 text-gray-600 dark:text-gray-400 border border-gray-150 dark:border-gray-800";
    }
  };

  const renderColumn = (title, icon, list, borderClass, titleClass) => {
    return (
      <div className="flex flex-col h-full bg-gray-50/20 dark:bg-gray-950/10 border border-gray-150 dark:border-gray-850 rounded-2xl p-4 min-h-[220px]">
        {/* Column Header */}
        <div className={`flex items-center justify-between pb-2 mb-3 border-b ${borderClass}`}>
          <span className={`text-xs font-black uppercase tracking-wider flex items-center gap-1.5 ${titleClass}`}>
            <span>{icon}</span> {title}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-gray-150 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200/50">
            {list.length}
          </span>
        </div>

        {/* Task Cards */}
        <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[260px] pr-1 scrollbar-thin">
          {list.length === 0 ? (
            <div className="text-center py-8 text-[10px] font-extrabold text-gray-400 dark:text-gray-650 border border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
              Column is clear
            </div>
          ) : (
            list.map((task) => (
              <div
                key={task._id}
                className="p-3 bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-xl hover:shadow-xs transition-shadow text-[11px]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-extrabold text-gray-800 dark:text-gray-200 leading-tight">
                    {task.firstName} {task.lastName || ""}
                  </span>
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
                
                {task.phone && (
                  <p className="text-[9px] text-gray-400 dark:text-gray-500 font-bold mt-1.5">
                    📞 {task.phone}
                  </p>
                )}

                {task.notes && (
                  <p className="text-[10px] text-gray-500 dark:text-gray-450 leading-relaxed font-semibold mt-1.5 line-clamp-2">
                    {task.notes}
                  </p>
                )}

                {/* Operations triggers */}
                <div className="flex gap-1.5 mt-2.5 pt-2 border-t border-gray-100 dark:border-gray-850">
                  <button
                    onClick={() => onNavigateTab("tasks", task.firstName)}
                    className="px-2 py-0.5 rounded bg-gray-50 dark:bg-gray-850 hover:bg-gray-100 border border-gray-250 dark:border-gray-800 text-[9px] font-black uppercase text-gray-600 dark:text-gray-400 cursor-pointer"
                  >
                    Details
                  </button>
                  {task.status !== "in-progress" && (
                    <button
                      onClick={() => onStatusUpdate(task._id, "in-progress")}
                      className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100 border border-blue-200/10 text-[9px] font-black uppercase text-blue-600 dark:text-blue-400 cursor-pointer"
                    >
                      Start
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full flex flex-col text-left">
      {/* Header */}
      <div className="pb-3 border-b border-gray-150 dark:border-gray-850">
        <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Operational Risk Priority Board
        </h4>
        <p className="text-[10px] text-gray-550 font-bold">
          High risk, due today, and overdue distribution tasks
        </p>
      </div>

      {/* Grid columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 flex-grow">
        {renderColumn("Overdue Tasks", "🚨", overdue, "border-rose-100/50 dark:border-rose-900/10", "text-rose-600 dark:text-rose-450")}
        {renderColumn("Due Today", "📅", dueToday, "border-amber-100/50 dark:border-amber-900/10", "text-amber-600 dark:text-amber-450")}
        {renderColumn("High Risk", "⚡", highRisk, "border-indigo-100/50 dark:border-indigo-900/10", "text-indigo-600 dark:text-indigo-400")}
      </div>
    </div>
  );
}

export default TaskPriorityBoard;
