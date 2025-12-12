"use client";

import React, { useState } from "react";

export default function ProductivityDashboard({ history = [], loading = false }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Compute maximum completions to scale the chart y-axis
  const maxCompletions = Math.max(...history.map(h => h.completed), 4);

  // Chart dimensions
  const width = 500;
  const height = 200;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Calculate coordinates for points
  const points = history.map((item, idx) => {
    const x = paddingLeft + (idx * (chartWidth / (history.length - 1 || 1)));
    const y = paddingTop + chartHeight - (item.completed / maxCompletions) * chartHeight;
    return { x, y, ...item };
  });

  // SVG Area path generator
  const areaPath = points.length > 0 
    ? `${points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`
    : "";

  // SVG Line path generator
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300">
      <div className="space-y-1 mb-6">
        <h3 className="text-sm font-extrabold text-gray-800 dark:text-gray-200 uppercase tracking-wider flex items-center gap-2">
          <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          Productivity History
        </h3>
        <p className="text-xs text-gray-550 dark:text-gray-400 font-semibold">
          Completed task trends over the last 7 days.
        </p>
      </div>

      {loading ? (
        <div className="h-48 bg-gray-50 dark:bg-gray-800 animate-pulse rounded-2xl flex items-center justify-center">
          <span className="text-xs text-gray-400">Loading metrics chart...</span>
        </div>
      ) : history.length > 0 ? (
        <div className="relative w-full">
          {/* SVG Render */}
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
            {/* Gridlines */}
            {Array.from({ length: 5 }).map((_, idx) => {
              const gridY = paddingTop + (idx * (chartHeight / 4));
              const valueLabel = Math.round(maxCompletions - (idx * (maxCompletions / 4)));
              return (
                <g key={idx} className="opacity-30 dark:opacity-10">
                  <line 
                    x1={paddingLeft} 
                    y1={gridY} 
                    x2={width - paddingRight} 
                    y2={gridY} 
                    stroke="currentColor" 
                    strokeWidth={1} 
                    strokeDasharray="4 4"
                    className="text-gray-400"
                  />
                  <text 
                    x={paddingLeft - 10} 
                    y={gridY + 4} 
                    textAnchor="end" 
                    fontSize="10" 
                    className="fill-gray-400 font-bold"
                  >
                    {valueLabel}
                  </text>
                </g>
              );
            })}

            {/* Area Path */}
            <path 
              d={areaPath} 
              fill="url(#area-gradient)" 
              className="opacity-40 dark:opacity-20"
            />

            {/* Line Path */}
            <path 
              d={linePath} 
              fill="none" 
              stroke="url(#line-gradient)" 
              strokeWidth={3} 
              strokeLinecap="round"
            />

            {/* interactive Dots */}
            {points.map((pt, idx) => (
              <g 
                key={idx} 
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Larger hover target area */}
                <circle 
                  cx={pt.x} 
                  cy={pt.y} 
                  r={15} 
                  fill="transparent" 
                />
                
                {/* Actual chart dot */}
                <circle 
                  cx={pt.x} 
                  cy={pt.y} 
                  r={hoveredIndex === idx ? 7 : 5} 
                  className="fill-white stroke-emerald-500 dark:stroke-emerald-400 transition-all duration-150" 
                  strokeWidth={3}
                />
              </g>
            ))}

            {/* X-axis labels */}
            {points.map((pt, idx) => (
              <text 
                key={idx} 
                x={pt.x} 
                y={height - 10} 
                textAnchor="middle" 
                fontSize="10" 
                className="fill-gray-400 dark:fill-gray-500 font-extrabold uppercase"
              >
                {pt.day}
              </text>
            ))}

            {/* Defs for gradients */}
            <defs>
              <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Interactive Tooltip Overlay */}
          {hoveredIndex !== null && points[hoveredIndex] && (
            <div 
              className="absolute bg-gray-900/95 dark:bg-gray-800/95 border border-gray-700/50 text-white rounded-xl p-2 px-3 text-[10px] font-bold shadow-lg pointer-events-none transition-all duration-100 flex flex-col gap-0.5"
              style={{
                left: `${(points[hoveredIndex].x / width) * 100}%`,
                top: `${(points[hoveredIndex].y / height) * 100 - 30}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <span className="text-gray-400 tracking-wide">{points[hoveredIndex].dateString}</span>
              <span className="text-emerald-405 font-black uppercase">
                {points[hoveredIndex].completed} Tasks Done
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
          <p className="text-xs text-gray-500 dark:text-gray-550 font-semibold">No recent completions recorded.</p>
        </div>
      )}

      {/* Footer stats summary */}
      {!loading && history.length > 0 && (
        <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-4 mt-4">
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 dark:text-gray-500">Weekly Total</span>
            <span className="text-lg font-black text-gray-900 dark:text-white">
              {history.reduce((acc, h) => acc + h.completed, 0)} completed
            </span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 dark:text-gray-500">Daily Average</span>
            <span className="text-lg font-black text-gray-900 dark:text-white">
              {(history.reduce((acc, h) => acc + h.completed, 0) / history.length).toFixed(1)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
