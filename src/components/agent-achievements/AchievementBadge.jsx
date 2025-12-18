"use client";

import React, { memo } from "react";

function AchievementBadge({ icon = "award", isUnlocked = false, size = "md" }) {
  const getIconSvg = () => {
    switch (icon.toLowerCase()) {
      case "flame":
        return (
          <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.657 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14.5l1.015-3.5a3 3 0 00-2.136 5.121z" />
          </svg>
        );
      case "trophy":
        return (
          <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0h4m-8 0H4a2 2 0 00-2 2v3a2 2 0 002 2h4m8-11H20a2 2 0 012 2v3a2 2 0 01-2 2h-4m-11 0h14" />
          </svg>
        );
      case "shield":
        return (
          <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        );
      case "star":
        return (
          <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.246.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.907a1 1 0 00.95-.69l1.519-4.674z" />
          </svg>
        );
      case "award":
      default:
        return (
          <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        );
    }
  };

  const getBadgeColors = () => {
    if (!isUnlocked) {
      return "bg-gray-100 dark:bg-gray-900 border-gray-300 dark:border-gray-800 text-gray-400 dark:text-gray-600";
    }
    switch (icon.toLowerCase()) {
      case "flame":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25 shadow-amber-500/5";
      case "trophy":
        return "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/25 shadow-yellow-500/5";
      case "shield":
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25 shadow-blue-500/5";
      case "star":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25 shadow-emerald-500/5";
      case "award":
      default:
        return "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25 shadow-violet-500/5";
    }
  };

  const sizeClasses = size === "lg" ? "w-16 h-16 p-3.5 border-4" : size === "sm" ? "w-8 h-8 p-1.5 border" : "w-12 h-12 p-2.5 border-2";

  return (
    <div className={`relative rounded-2xl flex items-center justify-center transition-all duration-300 ${sizeClasses} ${getBadgeColors()}`}>
      {getIconSvg()}
      {!isUnlocked && (
        <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 bg-gray-200 dark:bg-gray-800 rounded-full border border-white dark:border-gray-900 flex items-center justify-center text-[8px] font-black text-gray-500">
          🔒
        </span>
      )}
    </div>
  );
}

export default memo(AchievementBadge);
