"use client";

import React from "react";

export default function KPICard({ title, value, icon, subtitle, trend, loading = false }) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 animate-pulse shadow-sm">
        <div className="flex items-center justify-between">
          <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded"></div>
          <div className="h-8 w-8 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
        </div>
        <div className="mt-4 h-8 w-16 bg-gray-200 dark:bg-gray-800 rounded"></div>
        <div className="mt-2 h-3 w-32 bg-gray-200 dark:bg-gray-800 rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400 tracking-wide">{title}</span>
        {icon && (
          <div className="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600 dark:group-hover:bg-blue-950/60 dark:group-hover:text-blue-400 text-gray-400 dark:text-gray-500 transition-colors duration-300">
            {icon}
          </div>
        )}
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          {value}
        </span>
        {trend && (
          <span className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${
            trend.type === "positive" 
              ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border border-green-100 dark:border-green-900/30" 
              : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border border-red-100 dark:border-red-900/30"
          }`}>
            {trend.value}
          </span>
        )}
      </div>
      {subtitle && (
        <p className="mt-2 text-xs text-gray-400 dark:text-gray-500 font-medium">
          {subtitle}
        </p>
      )}
    </div>
  );
}
