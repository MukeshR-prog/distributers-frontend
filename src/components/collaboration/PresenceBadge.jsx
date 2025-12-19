"use client";

import React, { memo } from "react";

function PresenceBadge({ status = "offline", size = "md" }) {
  const getColors = (s) => {
    const state = (s || "offline").toLowerCase();
    switch (state) {
      case "online":
        return {
          bg: "bg-emerald-500",
          ping: "bg-emerald-400",
          border: "border-emerald-100 dark:border-emerald-950",
          text: "Online"
        };
      case "away":
        return {
          bg: "bg-amber-500",
          ping: "",
          border: "border-amber-100 dark:border-amber-950",
          text: "Away"
        };
      case "busy":
        return {
          bg: "bg-rose-500",
          ping: "",
          border: "border-rose-100 dark:border-rose-955",
          text: "Busy"
        };
      default:
        return {
          bg: "bg-gray-400",
          ping: "",
          border: "border-gray-100 dark:border-gray-900",
          text: "Offline"
        };
    }
  };

  const colors = getColors(status);
  const sizeClasses = size === "sm" ? "w-2.5 h-2.5" : size === "lg" ? "w-4 h-4" : "w-3 h-3";

  return (
    <div className="relative inline-flex shrink-0" title={colors.text}>
      <span className={`rounded-full border-2 ${colors.bg} ${sizeClasses} ${colors.border}`}>
        {colors.ping && (
          <span className={`absolute inline-flex h-full w-full rounded-full animate-ping opacity-75 ${colors.ping}`} />
        )}
      </span>
    </div>
  );
}

export default memo(PresenceBadge);
