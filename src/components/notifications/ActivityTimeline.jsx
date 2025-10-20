"use client";

import React, { useMemo } from "react";
import NotificationItem from "./NotificationItem";

/**
 * Group logs into Today, Yesterday, and Older
 */
const groupActivitiesByDay = (logs) => {
  const groups = {
    Today: [],
    Yesterday: [],
    Older: []
  };

  const todayStr = new Date().toDateString();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toDateString();

  logs.forEach((log) => {
    const dateStr = new Date(log.createdAt).toDateString();
    if (dateStr === todayStr) {
      groups.Today.push(log);
    } else if (dateStr === yesterdayStr) {
      groups.Yesterday.push(log);
    } else {
      groups.Older.push(log);
    }
  });

  return groups;
};

export default function ActivityTimeline({
  logs = [],
  loading = false,
}) {
  const grouped = useMemo(() => groupActivitiesByDay(logs), [logs]);

  const hasContent = logs.length > 0;

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto" />
        <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold">Loading system activity logs...</p>
      </div>
    );
  }

  if (!hasContent) {
    return (
      <div className="text-center py-16 px-4">
        <div className="w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-400 dark:text-gray-600 mx-auto mb-4">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h4 className="text-sm font-bold text-gray-900 dark:text-white">No activity logs recorded</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-sm mx-auto leading-normal font-semibold">
          Try expanding your date range parameters or type filters if any are currently applied.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 relative">
      {/* Vertical Connecting Line */}
      <div className="absolute left-[29px] top-6 bottom-6 w-0.5 bg-gray-200 dark:bg-gray-800/80 hidden md:block" />

      {/* Render sections if they contain entries */}
      {["Today", "Yesterday", "Older"].map((sectionKey) => {
        const items = grouped[sectionKey];
        if (items.length === 0) return null;

        return (
          <div key={sectionKey} className="space-y-4">
            {/* Group Title */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider md:min-w-[60px] md:text-right">
                {sectionKey}
              </span>
              <div className="h-px bg-gray-100 dark:bg-gray-800/60 flex-grow hidden md:block" />
            </div>

            {/* List */}
            <div className="space-y-4">
              {items.map((log) => (
                <div key={log._id || log.id} className="relative flex flex-col md:flex-row md:items-start gap-4">
                  {/* Circle Node Indicator */}
                  <div className="absolute left-[21px] top-4.5 w-4 h-4 rounded-full border-2 border-white dark:border-gray-950 bg-blue-500 dark:bg-blue-600 hidden md:block z-10 animate-pulse" />
                  
                  {/* Log Item Container */}
                  <div className="flex-grow md:ml-12">
                    <NotificationItem activity={log} isUnread={false} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
