"use client";

import React from "react";

export default function TableEmptyState({ icon, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800/60 rounded-2xl animate-in fade-in duration-300">
      {icon && (
        <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-800/40 text-gray-400 dark:text-gray-500 rounded-2xl flex items-center justify-center">
          {icon}
        </div>
      )}
      <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5">
        {title || "No data available"}
      </h3>
      {description && (
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium max-w-sm">
          {description}
        </p>
      )}
    </div>
  );
}
