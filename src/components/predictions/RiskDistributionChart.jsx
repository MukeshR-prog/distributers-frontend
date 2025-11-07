"use client";

import React, { useMemo } from "react";

export default function RiskDistributionChart({ agent, scoreDistribution = {} }) {
  const { history, metrics } = agent;

  // Combine past daily snapshots with current metrics
  const dailyPoints = useMemo(() => {
    const pts = history ? [...history] : [];
    
    // Append today's metrics as the last point
    if (metrics) {
      const today = new Date();
      const lastPtDate = pts.length > 0 ? new Date(pts[pts.length - 1].date) : null;
      if (!lastPtDate || today.toDateString() !== lastPtDate.toDateString()) {
        pts.push({
          date: today,
          riskScore: metrics.riskScore
        });
      }
    }
    return pts;
  }, [history, metrics]);

  // Chart Constants
  const width = 500;
  const height = 220;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const lineData = useMemo(() => {
    if (dailyPoints.length < 2) return null;

    const getX = (index) => paddingLeft + index * (chartWidth / (dailyPoints.length - 1));
    const getY = (val) => paddingTop + (100 - val) * (chartHeight / 100);

    const coordinates = dailyPoints.map((pt, idx) => {
      const val = pt.riskScore || 0;
      return {
        x: getX(idx),
        y: getY(val),
        val: Math.round(val),
        date: new Date(pt.date).toLocaleDateString(undefined, {
          month: "numeric",
          day: "numeric"
        })
      };
    });

    const pathD = coordinates.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
    const areaD = `${pathD} L ${coordinates[coordinates.length - 1].x} ${height - paddingBottom} L ${coordinates[0].x} ${height - paddingBottom} Z`;

    return {
      coordinates,
      pathD,
      areaD
    };
  }, [dailyPoints, chartWidth, chartHeight]);

  // Team Distribution calculations
  const categoriesList = [
    { label: "Low Risk", key: "Low Risk", color: "bg-emerald-500", darkColor: "bg-emerald-450", text: "text-emerald-600 dark:text-emerald-400" },
    { label: "Medium Risk", key: "Medium Risk", color: "bg-blue-500", darkColor: "bg-blue-450", text: "text-blue-600 dark:text-blue-400" },
    { label: "High Risk", key: "High Risk", color: "bg-amber-500", darkColor: "bg-amber-450", text: "text-amber-600 dark:text-amber-400" },
    { label: "Critical Risk", key: "Critical Risk", color: "bg-rose-500", darkColor: "bg-rose-450", text: "text-rose-600 dark:text-rose-400" }
  ];

  const distributionMetrics = useMemo(() => {
    let max = 0;
    const items = categoriesList.map(cat => {
      const count = scoreDistribution[cat.key] || 0;
      if (count > max) max = count;
      return {
        ...cat,
        count
      };
    });
    return {
      items,
      max: max || 1
    };
  }, [scoreDistribution]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 1. Daily Risk Trend Line Chart */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1">Daily Risk History</h4>
          <p className="text-xs text-gray-550 dark:text-gray-400 mb-6">7-day progression of agent risk index.</p>
        </div>

        <div className="flex-grow flex items-center justify-center min-h-[160px]">
          {dailyPoints.length < 2 ? (
            <div className="text-center py-6 text-xs text-gray-450 dark:text-gray-500 font-semibold">
              Insufficient history to render line trend.
            </div>
          ) : (
            lineData && (
              <div className="w-full h-full relative group/chart">
                <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`}>
                  <defs>
                    <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.00" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Gridlines */}
                  {[0, 25, 50, 75, 100].map((gridVal) => {
                    const y = paddingTop + (100 - gridVal) * (chartHeight / 100);
                    return (
                      <g key={gridVal} className="opacity-30 dark:opacity-10">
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
                          className="text-[9px] font-bold fill-gray-450 dark:fill-gray-550"
                        >
                          {gridVal}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Area Fill */}
                  <path d={lineData.areaD} fill="url(#riskGrad)" />

                  {/* Trend Line */}
                  <path
                    d={lineData.pathD}
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Dots */}
                  {lineData.coordinates.map((coord, idx) => (
                    <g key={idx} className="group/dot">
                      <circle
                        cx={coord.x}
                        cy={coord.y}
                        r="6"
                        fill="#f43f5e"
                        className="opacity-0 group-hover/dot:opacity-20 transition-opacity"
                      />
                      <circle
                        cx={coord.x}
                        cy={coord.y}
                        r="3.5"
                        fill="#f43f5e"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        className="dark:stroke-gray-900 cursor-pointer"
                      />
                      <text
                        x={coord.x}
                        y={height - paddingBottom + 14}
                        textAnchor="middle"
                        className="text-[9px] font-bold fill-gray-400 dark:fill-gray-500"
                      >
                        {coord.date}
                      </text>

                      {/* Tooltip */}
                      <g className="opacity-0 group-hover/dot:opacity-100 transition-opacity duration-150">
                        <rect
                          x={coord.x - 20}
                          y={coord.y - 25}
                          width="40"
                          height="18"
                          rx="3"
                          fill="#1f2937"
                          className="dark:fill-gray-800"
                        />
                        <text
                          x={coord.x}
                          y={coord.y - 13}
                          textAnchor="middle"
                          fill="#ffffff"
                          className="text-[9px] font-black"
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

      {/* 2. Team Risk Distribution Bar Chart */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1">Team Risk Distribution</h4>
          <p className="text-xs text-gray-550 dark:text-gray-400 mb-6">Allocation of active agents across risk indices.</p>
        </div>

        <div className="space-y-4 flex-grow flex flex-col justify-center">
          {distributionMetrics.items.map((item) => {
            const barWidth = Math.max(5, (item.count / distributionMetrics.max) * 100);
            return (
              <div key={item.key} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-gray-700 dark:text-gray-300">{item.label}</span>
                  <span className="text-gray-900 dark:text-white">
                    {item.count} <span className="text-gray-400 dark:text-gray-550 font-semibold">agents</span>
                  </span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-850 h-2 rounded-full overflow-hidden">
                  <div
                    className={`${item.color} h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${barWidth}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
