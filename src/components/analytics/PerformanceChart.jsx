"use client";

import React, { useMemo } from "react";

/**
 * PerformanceChart Component
 * Renders dependency-free SVG charts:
 * 1. Completion Rate Bar Chart (Horizontal)
 * 2. Task Status Donut Chart (Segmented Ring with Center Summary)
 */
export default function PerformanceChart({
  topPerformers = [],
  completionMetrics = {},
  loading = false,
}) {
  // 1. Memoized Donut Chart calculations
  const donutData = useMemo(() => {
    const total = completionMetrics.total || 0;
    const statuses = [
      { key: "completed", label: "Completed", value: completionMetrics.completed || 0, color: "#16a34a", darkColor: "#4ade80" },
      { key: "inProgress", label: "In-Progress", value: completionMetrics.inProgress || 0, color: "#2563eb", darkColor: "#60a5fa" },
      { key: "pending", label: "Pending", value: completionMetrics.pending || 0, color: "#d97706", darkColor: "#fbbf24" },
      { key: "failed", label: "Failed", value: completionMetrics.failed || 0, color: "#dc2626", darkColor: "#f87171" },
    ];

    const radius = 60;
    const circumference = 2 * Math.PI * radius; // ~376.99
    
    let accumulatedPercent = 0;
    const segments = statuses.map((item) => {
      const percentage = total > 0 ? (item.value / total) * 100 : 0;
      const strokeLength = (percentage / 100) * circumference;
      const strokeOffset = -(accumulatedPercent / 100) * circumference;
      accumulatedPercent += percentage;

      return {
        ...item,
        percentage: Math.round(percentage * 10) / 10,
        strokeLength,
        strokeOffset,
      };
    });

    return {
      total,
      segments,
      radius,
      circumference,
    };
  }, [completionMetrics]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-pulse">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 h-96"></div>
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 h-96"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 1. Agent Completion Rates (Horizontal Bar Chart) */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1">Agent Completion Rates</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">Percentage of assigned tasks successfully completed.</p>
        </div>

        <div className="space-y-4.5 flex-grow overflow-y-auto max-h-[280px] pr-2">
          {topPerformers.length > 0 ? (
            topPerformers.map((agent) => (
              <div key={agent.agentId} className="space-y-1.5 group">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {agent.name}
                  </span>
                  <span className="text-gray-900 dark:text-white">{agent.completionRate}%</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-850 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 dark:bg-blue-500 h-2.5 rounded-full transition-all duration-500 shadow-sm"
                    style={{ width: `${agent.completionRate}%` }}
                  ></div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex items-center justify-center text-sm text-gray-400 dark:text-gray-500 font-medium py-12">
              No performance metrics recorded for this duration.
            </div>
          )}
        </div>
      </div>

      {/* 2. Task Status Distribution (Donut Chart) */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="w-full md:w-1/2 flex flex-col justify-between h-full">
          <div>
            <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1">Status Distribution</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">Breakdown of assigned tasks by their current status.</p>
          </div>

          <div className="space-y-2.5">
            {donutData.segments.map((segment) => (
              <div key={segment.key} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: segment.color }}
                  ></span>
                  <span className="font-bold text-gray-700 dark:text-gray-300">{segment.label}</span>
                </div>
                <div className="font-semibold text-gray-900 dark:text-white space-x-2">
                  <span>{segment.value}</span>
                  <span className="text-gray-400 dark:text-gray-550">({segment.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Donut SVG Rendering */}
        <div className="relative w-44 h-44 flex-shrink-0 flex items-center justify-center">
          <svg className="w-full h-full transform rotate-90" viewBox="0 0 140 140">
            {donutData.total === 0 ? (
              // Simple grey circle when there is no data
              <circle
                cx="70"
                cy="70"
                r={donutData.radius}
                fill="transparent"
                stroke="#e5e7eb"
                strokeWidth="16"
              />
            ) : (
              donutData.segments.map((segment) => (
                <circle
                  key={segment.key}
                  cx="70"
                  cy="70"
                  r={donutData.radius}
                  fill="transparent"
                  stroke={segment.color}
                  strokeWidth="16"
                  strokeDasharray={`${segment.strokeLength} ${donutData.circumference}`}
                  strokeDashoffset={segment.strokeOffset}
                  strokeLinecap="round"
                  className="transition-all duration-500 ease-out origin-center hover:opacity-90 cursor-pointer"
                />
              ))
            )}
          </svg>
          
          {/* Central Summary Labels Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
            <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
              {donutData.total}
            </span>
            <span className="text-xxs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-0.5">
              Total Tasks
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
