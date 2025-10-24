"use client";

import React from "react";

export default function SLAStatusCard({ title, value, status, loading = false }) {
  const getStyles = (s) => {
    switch (s) {
      case "approaching_deadline":
        return {
          bg: "bg-amber-50/50 dark:bg-amber-950/10",
          border: "border-amber-100 dark:border-amber-900/20",
          text: "text-amber-700 dark:text-amber-400",
          iconBg: "bg-amber-100 dark:bg-amber-900/30",
          icon: (
            <svg className="w-5 h-5 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
        };
      case "overdue":
        return {
          bg: "bg-rose-50/50 dark:bg-rose-950/10",
          border: "border-rose-100 dark:border-rose-900/20",
          text: "text-rose-700 dark:text-rose-400",
          iconBg: "bg-rose-100 dark:bg-rose-900/30",
          icon: (
            <svg className="w-5 h-5 text-rose-600 dark:text-rose-450" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          ),
        };
      case "on_track":
      default:
        return {
          bg: "bg-emerald-50/50 dark:bg-emerald-950/10",
          border: "border-emerald-100 dark:border-emerald-900/20",
          text: "text-emerald-700 dark:text-emerald-400",
          iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
          icon: (
            <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
        };
    }
  };

  const style = getStyles(status);

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-250 dark:border-gray-800 rounded-2xl p-6 shadow-sm animate-pulse h-32 flex items-center">
        <div className="space-y-3 w-full">
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded-lg w-1/3"></div>
          <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded-lg w-1/4"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between hover:shadow-md hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200 ${style.bg} ${style.border}`}>
      <div className="space-y-1">
        <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">{title}</span>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">{value}</span>
        </div>
      </div>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${style.iconBg}`}>
        {style.icon}
      </div>
    </div>
  );
}
