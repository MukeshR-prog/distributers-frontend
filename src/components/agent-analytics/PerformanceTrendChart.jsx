"use client";

import React, { useState, useMemo, useRef } from "react";
import TrendSwitcher from "./TrendSwitcher";

export default function PerformanceTrendChart({ weeklyData = [], monthlyData = [], loading = false }) {
  const [mode, setMode] = useState("weekly"); // "weekly" | "monthly"
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [hoveredType, setHoveredType] = useState(null); // "current" | "previous"
  const svgRef = useRef(null);

  // SVG dimensions
  const width = 600;
  const height = 240;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 25;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Process data for rendering curves
  const processedData = useMemo(() => {
    if (loading) return null;

    if (mode === "weekly") {
      // Expecting 14 items (oldest to newest)
      // Current Week: last 7 items
      // Previous Week: first 7 items
      const current = weeklyData.slice(-7);
      const previous = weeklyData.slice(0, Math.max(0, weeklyData.length - 7));

      // Calculate max completed count for scaling
      const allCompleted = weeklyData.map(w => w.completed || 0);
      const maxCompleted = Math.max(...allCompleted, 4);

      const mapPoints = (dataset) => {
        return dataset.map((item, idx) => {
          const x = paddingLeft + (idx * (chartWidth / 6));
          const yScore = paddingTop + chartHeight - (item.score / 100) * chartHeight;
          const yCompleted = paddingTop + chartHeight - ((item.completed || 0) / maxCompleted) * chartHeight;
          return { x, yScore, yCompleted, ...item };
        });
      };

      return {
        currentPoints: mapPoints(current),
        previousPoints: mapPoints(previous),
        maxCompleted,
        type: "weekly"
      };
    } else {
      // Expecting 8 items
      // Current Month: last 4 items (weeks 5-8 or similar)
      // Previous Month: first 4 items (weeks 1-4)
      const current = monthlyData.slice(-4);
      const previous = monthlyData.slice(0, Math.max(0, monthlyData.length - 4));

      const mapPoints = (dataset) => {
        return dataset.map((item, idx) => {
          const x = paddingLeft + (idx * (chartWidth / 3));
          const yScore = paddingTop + chartHeight - (item.score / 100) * chartHeight;
          return { x, yScore, ...item };
        });
      };

      return {
        currentPoints: mapPoints(current),
        previousPoints: mapPoints(previous),
        type: "monthly"
      };
    }
  }, [mode, weeklyData, monthlyData, loading, chartWidth, chartHeight]);

  // Export functions
  const handleExportSVG = () => {
    if (!svgRef.current) return;
    try {
      const svgString = new XMLSerializer().serializeToString(svgRef.current);
      const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `performance-trend-${mode}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to export SVG:", err);
    }
  };

  const handleExportPNG = () => {
    if (!svgRef.current) return;
    try {
      const svgString = new XMLSerializer().serializeToString(svgRef.current);
      const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        // Maintain high resolution for export
        canvas.width = width * 2;
        canvas.height = height * 2;
        const ctx = canvas.getContext("2d");
        ctx.scale(2, 2);

        // Fill background color suitable for dark/light themes
        ctx.fillStyle = document.documentElement.classList.contains("dark") ? "#111827" : "#FFFFFF";
        ctx.fillRect(0, 0, width, height);

        ctx.drawImage(img, 0, 0, width, height);

        const pngUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = `performance-trend-${mode}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      };
      img.src = url;
    } catch (err) {
      console.error("Failed to export PNG:", err);
    }
  };

  const renderCurves = () => {
    if (!processedData) return null;
    const { currentPoints, previousPoints, type, maxCompleted } = processedData;

    // Helper to generate path d string
    const getPathD = (points, yKey) => {
      if (points.length === 0) return "";
      return points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p[yKey]}`).join(" ");
    };

    const getAreaD = (points, yKey) => {
      if (points.length === 0) return "";
      const pathLine = getPathD(points, yKey);
      return `${pathLine} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`;
    };

    if (type === "weekly") {
      // 1. Current Week Paths (Solid Lines)
      const currentScoreD = getPathD(currentPoints, "yScore");
      const currentScoreArea = getAreaD(currentPoints, "yScore");

      const currentCompD = getPathD(currentPoints, "yCompleted");
      const currentCompArea = getAreaD(currentPoints, "yCompleted");

      // 2. Previous Week Paths (Dashed Lines)
      const prevScoreD = getPathD(previousPoints, "yScore");
      const prevCompD = getPathD(previousPoints, "yCompleted");

      return (
        <g>
          {/* Areas */}
          <path d={currentScoreArea} fill="url(#score-area-gradient)" className="opacity-20 dark:opacity-10" />
          <path d={currentCompArea} fill="url(#comp-area-gradient)" className="opacity-15 dark:opacity-10" />

          {/* Previous Period Curves (Dashed) */}
          <path d={prevScoreD} fill="none" stroke="#3B82F6" strokeWidth={2} strokeDasharray="4 4" className="opacity-50" />
          <path d={prevCompD} fill="none" stroke="#10B981" strokeWidth={2} strokeDasharray="4 4" className="opacity-50" />

          {/* Current Period Curves (Solid) */}
          <path d={currentScoreD} fill="none" stroke="#3B82F6" strokeWidth={3} strokeLinecap="round" />
          <path d={currentCompD} fill="none" stroke="#10B981" strokeWidth={3} strokeLinecap="round" />

          {/* Interactive circles and hover targets */}
          {currentPoints.map((pt, idx) => (
            <g
              key={`curr-${idx}`}
              onMouseEnter={() => { setHoveredIdx(idx); setHoveredType("current"); }}
              onMouseLeave={() => { setHoveredIdx(null); setHoveredType(null); }}
              className="cursor-pointer"
            >
              <circle cx={pt.x} cy={pt.yScore} r={15} fill="transparent" />
              <circle
                cx={pt.x}
                cy={pt.yScore}
                r={hoveredIdx === idx && hoveredType === "current" ? 6 : 4}
                className="fill-white stroke-blue-500 transition-all"
                strokeWidth={2.5}
              />
              <circle
                cx={pt.x}
                cy={pt.yCompleted}
                r={hoveredIdx === idx && hoveredType === "current" ? 6 : 4}
                className="fill-white stroke-emerald-500 transition-all"
                strokeWidth={2.5}
              />
            </g>
          ))}

          {previousPoints.map((pt, idx) => (
            <g
              key={`prev-${idx}`}
              onMouseEnter={() => { setHoveredIdx(idx); setHoveredType("previous"); }}
              onMouseLeave={() => { setHoveredIdx(null); setHoveredType(null); }}
              className="cursor-pointer"
            >
              <circle cx={pt.x} cy={pt.yScore} r={12} fill="transparent" />
              <circle
                cx={pt.x}
                cy={pt.yScore}
                r={hoveredIdx === idx && hoveredType === "previous" ? 5 : 3}
                className="fill-white stroke-blue-400 dark:stroke-blue-600 transition-all"
                strokeWidth={1.5}
                strokeDasharray="2 2"
              />
              <circle
                cx={pt.x}
                cy={pt.yCompleted}
                r={hoveredIdx === idx && hoveredType === "previous" ? 5 : 3}
                className="fill-white stroke-emerald-400 dark:stroke-emerald-600 transition-all"
                strokeWidth={1.5}
                strokeDasharray="2 2"
              />
            </g>
          ))}
        </g>
      );
    } else {
      // Monthly Curves
      const currentScoreD = getPathD(currentPoints, "yScore");
      const currentScoreArea = getAreaD(currentPoints, "yScore");

      const prevScoreD = getPathD(previousPoints, "yScore");

      return (
        <g>
          {/* Areas */}
          <path d={currentScoreArea} fill="url(#score-area-gradient)" className="opacity-20 dark:opacity-10" />

          {/* Previous Period Curves (Dashed) */}
          <path d={prevScoreD} fill="none" stroke="#3B82F6" strokeWidth={2} strokeDasharray="4 4" className="opacity-50" />

          {/* Current Period Curves (Solid) */}
          <path d={currentScoreD} fill="none" stroke="#3B82F6" strokeWidth={3} strokeLinecap="round" />

          {/* Circles */}
          {currentPoints.map((pt, idx) => (
            <g
              key={`curr-${idx}`}
              onMouseEnter={() => { setHoveredIdx(idx); setHoveredType("current"); }}
              onMouseLeave={() => { setHoveredIdx(null); setHoveredType(null); }}
              className="cursor-pointer"
            >
              <circle cx={pt.x} cy={pt.yScore} r={15} fill="transparent" />
              <circle
                cx={pt.x}
                cy={pt.yScore}
                r={hoveredIdx === idx && hoveredType === "current" ? 6 : 4}
                className="fill-white stroke-blue-500 transition-all"
                strokeWidth={2.5}
              />
            </g>
          ))}

          {previousPoints.map((pt, idx) => (
            <g
              key={`prev-${idx}`}
              onMouseEnter={() => { setHoveredIdx(idx); setHoveredType("previous"); }}
              onMouseLeave={() => { setHoveredIdx(null); setHoveredType(null); }}
              className="cursor-pointer"
            >
              <circle cx={pt.x} cy={pt.yScore} r={12} fill="transparent" />
              <circle
                cx={pt.x}
                cy={pt.yScore}
                r={hoveredIdx === idx && hoveredType === "previous" ? 5 : 3}
                className="fill-white stroke-blue-400 dark:stroke-blue-600 transition-all"
                strokeWidth={1.5}
                strokeDasharray="2 2"
              />
            </g>
          ))}
        </g>
      );
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-880 rounded-3xl p-6 shadow-sm flex flex-col h-full transition-all duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="space-y-1 text-left">
          <h3 className="text-sm font-extrabold text-gray-800 dark:text-gray-200 uppercase tracking-wider flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Performance Trend Analytics
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
            Overlaying current performance (solid) against previous period (dashed) benchmark.
          </p>
        </div>

        <TrendSwitcher mode={mode} onModeChange={setMode} />
      </div>

      {loading ? (
        <div className="h-52 bg-gray-50 dark:bg-gray-955 rounded-2xl animate-pulse flex items-center justify-center">
          <span className="text-xs text-gray-400 font-semibold">Analyzing historical trends...</span>
        </div>
      ) : (
        <div className="relative w-full flex-grow">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto overflow-visible select-none text-gray-200 dark:text-gray-800"
          >
            {/* Gridlines */}
            {Array.from({ length: 5 }).map((_, idx) => {
              const gridY = paddingTop + (idx * (chartHeight / 4));
              const gridVal = 100 - (idx * 25);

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
                  />
                  <text
                    x={paddingLeft - 10}
                    y={gridY + 4}
                    textAnchor="end"
                    fontSize="9"
                    className="fill-gray-400 dark:fill-gray-500 font-bold"
                  >
                    {gridVal}%
                  </text>
                </g>
              );
            })}

            {/* Render Curves */}
            {renderCurves()}

            {/* X-Axis labels (Current Period labels) */}
            {processedData?.currentPoints.map((pt, idx) => {
              let label = pt.date || pt.week || "";
              if (mode === "weekly" && label.includes("-")) {
                // Shorten YYYY-MM-DD to MM-DD
                label = label.split("-").slice(1).join("-");
              }
              return (
                <text
                  key={idx}
                  x={pt.x}
                  y={height - 8}
                  textAnchor="middle"
                  fontSize="9"
                  className="fill-gray-400 dark:fill-gray-500 font-extrabold uppercase"
                >
                  {label}
                </text>
              );
            })}

            {/* Gradient Definitions */}
            <defs>
              <linearGradient id="score-area-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="comp-area-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Interactive Tooltip Overlay */}
          {hoveredIdx !== null && processedData && (
            <div
              className="absolute bg-gray-900/95 dark:bg-gray-800/95 border border-gray-700/50 text-white rounded-xl p-2.5 px-3.5 text-[9px] font-bold shadow-lg pointer-events-none transition-all duration-100 flex flex-col gap-1 z-20"
              style={{
                left: `${(processedData[`${hoveredType}Points`][hoveredIdx].x / width) * 100}%`,
                top: `${(processedData[`${hoveredType}Points`][hoveredIdx].yScore / height) * 100 - 35}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <span className="text-gray-400 uppercase tracking-wider">
                {hoveredType === "current" ? "Current Period" : "Previous Period"}: {
                  processedData[`${hoveredType}Points`][hoveredIdx].date || processedData[`${hoveredType}Points`][hoveredIdx].week
                }
              </span>
              <span className="text-blue-400 font-black uppercase">
                🔵 Productivity: {processedData[`${hoveredType}Points`][hoveredIdx].score}%
              </span>
              {mode === "weekly" && (
                <span className="text-emerald-400 font-black uppercase">
                  🟢 Completed: {processedData[`${hoveredType}Points`][hoveredIdx].completed || 0} tasks
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Chart Footer with Legends and Export Actions */}
      {!loading && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gray-100 dark:border-gray-850 pt-4 mt-4">
          {/* Legends */}
          <div className="flex flex-wrap items-center gap-4 text-[9px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-blue-500" />
              Score (Current)
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 border-t border-dashed border-blue-400" />
              Score (Previous)
            </div>
            {mode === "weekly" && (
              <>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-emerald-500" />
                  Completed (Current)
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 border-t border-dashed border-emerald-400" />
                  Completed (Previous)
                </div>
              </>
            )}
          </div>

          {/* Export Actions */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={handleExportSVG}
              className="px-3 py-1.5 text-[8px] font-black uppercase bg-gray-50 dark:bg-gray-955 border border-gray-200 dark:border-gray-850 text-gray-500 dark:text-gray-400 rounded-lg hover:text-gray-800 dark:hover:text-white transition-all cursor-pointer shadow-sm"
            >
              Export SVG
            </button>
            <button
              onClick={handleExportPNG}
              className="px-3 py-1.5 text-[8px] font-black uppercase bg-gray-50 dark:bg-gray-955 border border-gray-200 dark:border-gray-850 text-gray-500 dark:text-gray-400 rounded-lg hover:text-gray-800 dark:hover:text-white transition-all cursor-pointer shadow-sm"
            >
              Export PNG
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
