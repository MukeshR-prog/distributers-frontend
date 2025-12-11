"use client";

import React, { useState, useMemo } from "react";

export default function PerformanceTrendChart({ weeklyData = [], monthlyData = [], loading = false }) {
  const [mode, setMode] = useState("weekly"); // "weekly" | "monthly"
  const [hoveredIdx, setHoveredIdx] = useState(null);

  // SVG dimensions
  const width = 600;
  const height = 240;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Process data based on mode
  const chartData = useMemo(() => {
    if (mode === "weekly") {
      const maxVal = Math.max(...weeklyData.map(w => Math.max(w.completed, w.pending)), 4);
      const points = weeklyData.map((item, idx) => {
        const x = paddingLeft + (idx * (chartWidth / (weeklyData.length - 1 || 1)));
        const yComp = paddingTop + chartHeight - (item.completed / maxVal) * chartHeight;
        const yPend = paddingTop + chartHeight - (item.pending / maxVal) * chartHeight;
        return { x, yComp, yPend, label: item.date, ...item };
      });
      return { points, maxVal, type: "weekly" };
    } else {
      const maxVal = 100;
      const points = monthlyData.map((item, idx) => {
        const x = paddingLeft + (idx * (chartWidth / (monthlyData.length - 1 || 1)));
        const yVal = paddingTop + chartHeight - (item.completionRate / maxVal) * chartHeight;
        return { x, yVal, label: item.week, ...item };
      });
      return { points, maxVal, type: "monthly" };
    }
  }, [mode, weeklyData, monthlyData, chartWidth, chartHeight]);

  const renderPaths = () => {
    const { points, type } = chartData;
    if (points.length === 0) return null;

    if (type === "weekly") {
      // Completed line & area
      const completedLine = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.yComp}`).join(" ");
      const completedArea = `${completedLine} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`;

      // Pending line & area
      const pendingLine = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.yPend}`).join(" ");
      const pendingArea = `${pendingLine} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`;

      return (
        <g>
          {/* Areas */}
          <path d={completedArea} fill="url(#comp-area-gradient)" className="opacity-35 dark:opacity-20" />
          <path d={pendingArea} fill="url(#pend-area-gradient)" className="opacity-30 dark:opacity-15" />

          {/* Lines */}
          <path d={completedLine} fill="none" stroke="#10B981" strokeWidth={3} strokeLinecap="round" />
          <path d={pendingLine} fill="none" stroke="#F59E0B" strokeWidth={3} strokeLinecap="round" />

          {/* Hover dots & overlays */}
          {points.map((pt, idx) => (
            <g key={idx} onMouseEnter={() => setHoveredIdx(idx)} onMouseLeave={() => setHoveredIdx(null)} className="cursor-pointer">
              <circle cx={pt.x} cy={pt.yComp} r={15} fill="transparent" />
              <circle cx={pt.x} cy={pt.yComp} r={hoveredIdx === idx ? 7 : 4.5} className="fill-white stroke-emerald-500 transition-all" strokeWidth={3} />
              <circle cx={pt.x} cy={pt.yPend} r={hoveredIdx === idx ? 7 : 4.5} className="fill-white stroke-amber-500 transition-all" strokeWidth={3} />
            </g>
          ))}
        </g>
      );
    } else {
      // Monthly line & area
      const monthlyLine = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.yVal}`).join(" ");
      const monthlyArea = `${monthlyLine} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`;

      return (
        <g>
          <path d={monthlyArea} fill="url(#month-area-gradient)" className="opacity-35 dark:opacity-20" />
          <path d={monthlyLine} fill="none" stroke="#3B82F6" strokeWidth={3} strokeLinecap="round" />

          {/* Hover dots */}
          {points.map((pt, idx) => (
            <g key={idx} onMouseEnter={() => setHoveredIdx(idx)} onMouseLeave={() => setHoveredIdx(null)} className="cursor-pointer">
              <circle cx={pt.x} cy={pt.yVal} r={15} fill="transparent" />
              <circle cx={pt.x} cy={pt.yVal} r={hoveredIdx === idx ? 7 : 4.5} className="fill-white stroke-blue-500 transition-all" strokeWidth={3} />
            </g>
          ))}
        </g>
      );
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col h-full transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="space-y-1">
          <h3 className="text-sm font-extrabold text-gray-800 dark:text-gray-200 uppercase tracking-wider flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Performance Trend Analytics
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
            Track daily queue volumes and weekly completion percentages.
          </p>
        </div>

        {/* Weekly / Monthly Toggle Buttons */}
        <div className="flex p-0.5 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-850 rounded-xl self-start sm:self-auto shadow-sm">
          <button
            onClick={() => { setMode("weekly"); setHoveredIdx(null); }}
            className={`px-3.5 py-1.5 text-[10px] font-black uppercase rounded-lg tracking-wider transition-all cursor-pointer ${
              mode === "weekly"
                ? "bg-white dark:bg-gray-850 text-gray-900 dark:text-white border border-gray-150 dark:border-gray-800/80 shadow-sm"
                : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            Weekly Trend
          </button>
          <button
            onClick={() => { setMode("monthly"); setHoveredIdx(null); }}
            className={`px-3.5 py-1.5 text-[10px] font-black uppercase rounded-lg tracking-wider transition-all cursor-pointer ${
              mode === "monthly"
                ? "bg-white dark:bg-gray-850 text-gray-900 dark:text-white border border-gray-150 dark:border-gray-800/80 shadow-sm"
                : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            Monthly Trend
          </button>
        </div>
      </div>

      {loading ? (
        <div className="h-56 bg-gray-50 dark:bg-gray-950 rounded-2xl animate-pulse flex items-center justify-center">
          <span className="text-xs text-gray-400 font-semibold">Generating trend data chart...</span>
        </div>
      ) : (
        <div className="relative w-full">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
            {/* Gridlines */}
            {Array.from({ length: 5 }).map((_, idx) => {
              const gridY = paddingTop + (idx * (chartHeight / 4));
              const gridVal = mode === "weekly"
                ? Math.round(chartData.maxVal - (idx * (chartData.maxVal / 4)))
                : 100 - (idx * 25);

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
                    {gridVal}{mode === "monthly" ? "%" : ""}
                  </text>
                </g>
              );
            })}

            {/* Paths (Lines/Areas) */}
            {renderPaths()}

            {/* X-Axis labels */}
            {chartData.points.map((pt, idx) => (
              <text 
                key={idx} 
                x={pt.x} 
                y={height - 10} 
                textAnchor="middle" 
                fontSize="10" 
                className="fill-gray-400 dark:fill-gray-500 font-extrabold uppercase"
              >
                {pt.label}
              </text>
            ))}

            {/* Gradient Definitions */}
            <defs>
              <linearGradient id="comp-area-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="pend-area-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="month-area-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Tooltip Overlay */}
          {hoveredIdx !== null && chartData.points[hoveredIdx] && (
            <div 
              className="absolute bg-gray-900/95 dark:bg-gray-800/95 border border-gray-700/50 text-white rounded-xl p-2.5 px-3.5 text-[10px] font-bold shadow-lg pointer-events-none transition-all duration-100 flex flex-col gap-1 z-20"
              style={{
                left: `${(chartData.points[hoveredIdx].x / width) * 100}%`,
                top: `${((mode === "weekly" ? chartData.points[hoveredIdx].yComp : chartData.points[hoveredIdx].yVal) / height) * 100 - 30}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <span className="text-gray-400 tracking-wide">
                {mode === "weekly" ? `Completions: ${chartData.points[hoveredIdx].date}` : `${chartData.points[hoveredIdx].week}`}
              </span>
              {mode === "weekly" ? (
                <>
                  <span className="text-emerald-405 font-black uppercase">
                    🟢 Completed: {chartData.points[hoveredIdx].completed} tasks
                  </span>
                  <span className="text-amber-400 font-black uppercase">
                    🟡 Active/Pending: {chartData.points[hoveredIdx].pending} tasks
                  </span>
                </>
              ) : (
                <span className="text-blue-400 font-black uppercase">
                  🔵 Yield: {chartData.points[hoveredIdx].completionRate}% Completion
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Legend marker */}
      {!loading && (
        <div className="flex items-center gap-4 border-t border-gray-100 dark:border-gray-850 pt-4 mt-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          {mode === "weekly" ? (
            <>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Completed Tasks
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                Active Queue Size
              </div>
            </>
          ) : (
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              Completion Rate %
            </div>
          )}
        </div>
      )}
    </div>
  );
}
