"use client";

import React, { useState, useMemo } from "react";

export default function PerformanceTrendChart({ agent }) {
  const [activeMetric, setActiveMetric] = useState("performanceScore");
  const { history, metrics: currentMetrics } = agent;

  // Combine historical weekly snapshots with current metrics to represent the complete timeline
  const timelinePoints = useMemo(() => {
    const pts = history ? [...history] : [];
    // Only append current if it has assigned tasks and isn't already matching the last date
    if (currentMetrics && currentMetrics.totalAssigned > 0) {
      const today = new Date();
      const lastPtDate = pts.length > 0 ? new Date(pts[pts.length - 1].weekStartDate) : null;
      
      if (!lastPtDate || today.toDateString() !== lastPtDate.toDateString()) {
        pts.push({
          weekStartDate: today,
          metrics: currentMetrics
        });
      }
    }
    return pts;
  }, [history, currentMetrics]);

  // Metric definitions
  const metricsConfig = {
    performanceScore: {
      label: "Weekly Performance",
      color: "#3b82f6", // blue-500
      gradientId: "blueGrad",
      stroke: "stroke-blue-500",
      fill: "fill-blue-500",
      bgLight: "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400"
    },
    slaComplianceRate: {
      label: "SLA Trend",
      color: "#10b981", // emerald-500
      gradientId: "emeraldGrad",
      stroke: "stroke-emerald-500",
      fill: "fill-emerald-500",
      bgLight: "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400"
    },
    completionRate: {
      label: "Completion Trend",
      color: "#6366f1", // indigo-500
      gradientId: "indigoGrad",
      stroke: "stroke-indigo-500",
      fill: "fill-indigo-500",
      bgLight: "bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400"
    }
  };

  const currentConfig = metricsConfig[activeMetric];

  // SVG Chart Geometry
  const width = 600;
  const height = 240;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 25;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const chartData = useMemo(() => {
    if (timelinePoints.length < 2) return null;

    const getX = (index) => paddingLeft + index * (chartWidth / (timelinePoints.length - 1));
    const getY = (val) => paddingTop + (100 - val) * (chartHeight / 100);

    const coordinates = timelinePoints.map((pt, index) => {
      const val = pt.metrics[activeMetric] || 0;
      return {
        x: getX(index),
        y: getY(val),
        val: Math.round(val),
        date: new Date(pt.weekStartDate).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric"
        })
      };
    });

    const pathD = coordinates.map((coord, i) => `${i === 0 ? "M" : "L"} ${coord.x} ${coord.y}`).join(" ");
    const areaD = `${pathD} L ${coordinates[coordinates.length - 1].x} ${height - paddingBottom} L ${coordinates[0].x} ${height - paddingBottom} Z`;

    return {
      coordinates,
      pathD,
      areaD
    };
  }, [timelinePoints, activeMetric, chartWidth, chartHeight]);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm flex flex-col justify-between h-full">
      {/* Metric Selector Headers */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1">Performance Historical Trends</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400">Track agent operations across weekly intervals.</p>
        </div>

        <div className="flex bg-gray-100 dark:bg-gray-850 p-1 rounded-xl items-center self-start sm:self-auto">
          {Object.entries(metricsConfig).map(([key, config]) => (
            <button
              key={key}
              onClick={() => setActiveMetric(key)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                activeMetric === key
                  ? "bg-white dark:bg-gray-900 shadow-sm text-gray-950 dark:text-white"
                  : "text-gray-550 hover:text-gray-800 dark:hover:text-gray-250"
              }`}
            >
              {config.label}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Container */}
      <div className="flex-grow flex items-center justify-center min-h-[200px]">
        {timelinePoints.length < 2 ? (
          <div className="text-center py-10">
            <svg className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-sm font-semibold text-gray-400 dark:text-gray-500">Insufficient historical data to show trend lines.</p>
            <p className="text-xxs text-gray-450 dark:text-gray-550 mt-1">Requires at least 2 weekly performance snapshots.</p>
          </div>
        ) : (
          chartData && (
            <div className="w-full h-full relative group/chart">
              <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`}>
                {/* Gradients */}
                <defs>
                  <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.00" />
                  </linearGradient>
                  <linearGradient id="emeraldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.00" />
                  </linearGradient>
                  <linearGradient id="indigoGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.00" />
                  </linearGradient>
                </defs>

                {/* Y-Axis Horizontal Gridlines */}
                {[0, 25, 50, 75, 100].map((gridVal) => {
                  const y = paddingTop + (100 - gridVal) * (chartHeight / 100);
                  return (
                    <g key={gridVal} className="opacity-40 dark:opacity-20">
                      <line
                        x1={paddingLeft}
                        y1={y}
                        x2={width - paddingRight}
                        y2={y}
                        stroke="#9ca3af"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={paddingLeft - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="text-[10px] font-bold fill-gray-450 dark:fill-gray-500"
                      >
                        {gridVal}%
                      </text>
                    </g>
                  );
                })}

                {/* Area Gradient Fill */}
                <path d={chartData.areaD} fill={`url(#${currentConfig.gradientId})`} />

                {/* Line Path */}
                <path
                  d={chartData.pathD}
                  fill="none"
                  stroke={currentConfig.color}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Vertical Guidelines & Data Points */}
                {chartData.coordinates.map((coord, idx) => (
                  <g key={idx} className="group/dot">
                    {/* Hover vertical line guide */}
                    <line
                      x1={coord.x}
                      y1={paddingTop}
                      x2={coord.x}
                      y2={height - paddingBottom}
                      stroke="#9ca3af"
                      strokeWidth="1"
                      className="opacity-0 group-hover/dot:opacity-30 dark:group-hover/dot:opacity-10 transition-opacity"
                    />
                    
                    {/* Outer glow hover circle */}
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r="7"
                      fill={currentConfig.color}
                      className="opacity-0 group-hover/dot:opacity-20 transition-opacity"
                    />

                    {/* Main data point circle */}
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r="4"
                      fill={currentConfig.color}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      className="dark:stroke-gray-900 cursor-pointer"
                    />

                    {/* X-Axis date label */}
                    <text
                      x={coord.x}
                      y={height - paddingBottom + 16}
                      textAnchor="middle"
                      className="text-[9px] font-extrabold fill-gray-400 dark:fill-gray-500"
                    >
                      {coord.date}
                    </text>

                    {/* Value Tooltip Label overlay */}
                    <g className="opacity-0 group-hover/dot:opacity-100 transition-opacity duration-200">
                      <rect
                        x={coord.x - 22}
                        y={coord.y - 28}
                        width="44"
                        height="20"
                        rx="4"
                        fill="#1f2937"
                        className="dark:fill-gray-800 shadow-md"
                      />
                      <text
                        x={coord.x}
                        y={coord.y - 15}
                        textAnchor="middle"
                        fill="#ffffff"
                        className="text-[10px] font-black"
                      >
                        {coord.val}%
                      </text>
                    </g>
                  </g>
                ))}
              </svg>
            </div>
          )
        )}
      </div>
    </div>
  );
}
