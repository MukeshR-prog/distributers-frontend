"use client";

import React from "react";

export default function DueDateIndicator({ dueDate }) {
  if (!dueDate) {
    return <span className="text-gray-400 dark:text-gray-650 font-semibold text-xs italic">No due date</span>;
  }

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const due = new Date(dueDate);
  const dueMidnight = new Date(dueDate);
  dueMidnight.setHours(0, 0, 0, 0);

  const diffTime = dueMidnight.getTime() - now.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (diffDays < 0) {
    const absDays = Math.abs(diffDays);
    return (
      <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-450 font-bold text-xs">
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span>Overdue by {absDays} {absDays === 1 ? "day" : "days"}</span>
      </div>
    );
  }

  if (diffDays === 0) {
    return (
      <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-450 font-bold text-xs">
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Due Today</span>
      </div>
    );
  }

  if (diffDays === 1) {
    return (
      <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-450 font-semibold text-xs">
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Due Tomorrow</span>
      </div>
    );
  }

  return (
    <span className="text-gray-600 dark:text-gray-400 font-medium text-xs">
      {formatDate(due)}
    </span>
  );
}
