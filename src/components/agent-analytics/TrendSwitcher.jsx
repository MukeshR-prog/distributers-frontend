"use client";

import React from "react";

export default function TrendSwitcher({ mode = "weekly", onModeChange = () => {} }) {
  return (
    <div className="flex p-0.5 bg-gray-50 dark:bg-gray-955 border border-gray-200 dark:border-gray-850 rounded-xl shadow-sm self-start md:self-auto">
      <button
        onClick={() => onModeChange("weekly")}
        className={`px-3.5 py-1.5 text-[10px] font-black uppercase rounded-lg tracking-wider transition-all cursor-pointer ${
          mode === "weekly"
            ? "bg-white dark:bg-gray-850 text-gray-900 dark:text-white border border-gray-150 dark:border-gray-800/80 shadow-sm"
            : "text-gray-500 hover:text-gray-705 dark:hover:text-gray-300"
        }`}
      >
        Weekly Trend
      </button>
      <button
        onClick={() => onModeChange("monthly")}
        className={`px-3.5 py-1.5 text-[10px] font-black uppercase rounded-lg tracking-wider transition-all cursor-pointer ${
          mode === "monthly"
            ? "bg-white dark:bg-gray-850 text-gray-900 dark:text-white border border-gray-150 dark:border-gray-800/80 shadow-sm"
            : "text-gray-500 hover:text-gray-705 dark:hover:text-gray-300"
        }`}
      >
        Monthly Trend
      </button>
    </div>
  );
}
