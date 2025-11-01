"use client";

import React from "react";
import PriorityBadge from "./PriorityBadge";
import DueDateIndicator from "./DueDateIndicator";

export default function TaskQueueCard({ record, onStatusChange }) {
  const getEscalationStyle = (level) => {
    switch (level) {
      case "LEVEL_3":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      case "LEVEL_2":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "LEVEL_1":
      default:
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case "pending":
        return "border-l-4 border-l-yellow-500";
      case "in-progress":
        return "border-l-4 border-l-blue-500";
      case "completed":
        return "border-l-4 border-l-green-500";
      case "failed":
      case "cancelled":
      default:
        return "border-l-4 border-l-rose-500";
    }
  };

  const isCompleted = record.status === "completed" || record.status === "cancelled";

  return (
    <div className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col gap-4 relative overflow-hidden ${getStatusBg(record.status)}`}>
      
      {/* Header Row: Priority & Escalation Badges */}
      <div className="flex justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <PriorityBadge priority={record.priority} />
          {record.escalationLevel && (
            <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border tracking-wider animate-pulse ${getEscalationStyle(record.escalationLevel)}`}>
              Escalation {record.escalationLevel.replace("_", " ")}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
          {record.distributionName || "Allocation"}
        </span>
      </div>

      {/* Main Client Info */}
      <div className="space-y-1">
        <h4 className="text-sm font-black text-gray-900 dark:text-white">
          {record.firstName || "Unnamed Customer"}
        </h4>
        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-semibold">
          <svg className="w-3.5 h-3.5 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span>{record.phone}</span>
        </div>
        {record.notes && (
          <p className="text-xs text-gray-600 dark:text-gray-450 leading-relaxed font-medium bg-gray-50 dark:bg-gray-950 p-2.5 rounded-xl border border-gray-100 dark:border-gray-800/40 max-h-20 overflow-y-auto mt-2">
            {record.notes}
          </p>
        )}
      </div>

      {/* Due Date Indicator */}
      <div className="flex items-center justify-between gap-2 border-t border-gray-100 dark:border-gray-800/80 pt-4 mt-1">
        <div className="space-y-0.5">
          <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase">Deadline</span>
          <div>
            <DueDateIndicator dueDate={record.dueDate} />
          </div>
        </div>

        {/* Status Action Selector */}
        <div className="flex flex-col items-end gap-1.5">
          <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase">Status</span>
          <label htmlFor={`status-select-${record._id}`} className="sr-only">Change record status</label>
          <select
            id={`status-select-${record._id}`}
            value={record.status}
            aria-label="Change task status"
            onChange={(e) => onStatusChange(record._id || record.id, e.target.value)}
            className="text-xs font-bold border border-gray-200 dark:border-gray-800 rounded-xl px-2.5 py-1.5 bg-gray-50 dark:bg-gray-950 hover:bg-gray-100 dark:hover:bg-gray-850 focus:outline-none focus:ring-2 focus:ring-green-500/20 text-gray-800 dark:text-gray-200 transition-all cursor-pointer focus:border-green-500"
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>
    </div>
  );
}
