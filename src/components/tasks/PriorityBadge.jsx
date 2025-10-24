"use client";

import React from "react";

export default function PriorityBadge({ priority = "medium" }) {
  const getStyles = (p) => {
    switch (String(p).toLowerCase()) {
      case "low":
        return "bg-emerald-50/70 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-250 dark:border-emerald-500/20";
      case "high":
        return "bg-amber-50/70 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-250 dark:border-amber-500/20";
      case "critical":
        return "bg-rose-50/70 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-250 dark:border-rose-500/20";
      case "medium":
      default:
        return "bg-blue-50/70 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-250 dark:border-blue-500/20";
    }
  };

  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${getStyles(priority)}`}>
      {priority}
    </span>
  );
}
