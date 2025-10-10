"use client";

import React from "react";

/**
 * ActiveFilterChips Component
 * Renders list of applied filter tags with a removal "x" trigger.
 */
export default function ActiveFilterChips({
  filters = {},
  onRemove,
  onClearAll,
  agents = []
}) {
  // Check if there are any active filters
  const activeKeys = Object.keys(filters).filter(
    (key) => filters[key] !== undefined && filters[key] !== null && filters[key] !== ""
  );

  if (activeKeys.length === 0) return null;

  // Helper to format the chip label nicely
  const getFilterLabel = (key, value) => {
    switch (key) {
      case "status":
        return `Status: ${value.charAt(0).toUpperCase() + value.slice(1)}`;
      case "agentId":
        const agent = agents.find((a) => a._id === value);
        return `Agent: ${agent ? agent.name : value}`;
      case "from":
        return `From: ${value}`;
      case "to":
        return `To: ${value}`;
      case "search":
        return `Search: "${value}"`;
      default:
        return `${key}: ${value}`;
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 py-1 animate-in fade-in duration-200">
      <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mr-1">
        Active Filters:
      </span>
      {activeKeys.map((key) => (
        <div
          key={key}
          className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-blue-50/80 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30 rounded-full transition-all duration-200 hover:bg-blue-100/60 dark:hover:bg-blue-950/70"
        >
          <span>{getFilterLabel(key, filters[key])}</span>
          <button
            onClick={() => onRemove(key)}
            className="hover:bg-blue-200/50 dark:hover:bg-blue-900/50 rounded-full p-0.5 text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer focus:outline-none"
            aria-label={`Remove filter ${key}`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
      <button
        onClick={onClearAll}
        className="text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:underline px-2 py-1 rounded transition-colors focus:outline-none cursor-pointer"
      >
        Clear All
      </button>
    </div>
  );
}
