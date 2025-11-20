"use client";

import React, { useState } from "react";

export default function OptimizationTrendPanel({ snapshotsList }) {
  const [rangeMode, setRangeMode] = useState("30d"); // "30d" | "90d"

  const fullHistory = snapshotsList || [];
  const limitCount = rangeMode === "30d" ? 30 : 90;
  const history = fullHistory.slice(-limitCount);

  const generateSvgPath = (values, width, height, maxVal = 100) => {
    if (values.length < 2) return "";
    const padding = 12;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const maxActual = Math.max(...values, 10);
    const resolvedMax = maxVal > maxActual ? maxVal : maxActual * 1.1;

    const points = values.map((val, idx) => {
      const x = padding + (idx / (values.length - 1)) * chartWidth;
      const y = padding + chartHeight - (val / resolvedMax) * chartHeight;
      return `${x},${y}`;
    });

    return `M ${points.join(" L ")}`;
  };

  const drawAreaPath = (values, width, height, maxVal = 100) => {
    if (values.length < 2) return "";
    const padding = 12;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const linePath = generateSvgPath(values, width, height, maxVal);
    const startX = padding;
    const endX = padding + chartWidth;

    const maxActual = Math.max(...values, 10);
    const resolvedMax = maxVal > maxActual ? maxVal : maxActual * 1.1;
    const baseY = padding + chartHeight;

    return `${linePath} L ${endX},${baseY} L ${startX},${baseY} Z`;
  };

  const efficiencyScores = history.map(h => h.efficiency);
  const capacityScores = history.map(h => h.capacity);
  const utilizationScores = history.map(h => h.utilization);

  const width = 300;
  const height = 110;

  const charts = [
    {
      title: "Workforce Efficiency Trend",
      values: efficiencyScores,
      color: "stroke-indigo-500",
      fillColor: "fill-indigo-500/10 dark:fill-indigo-500/5",
      label: "Efficiency progression"
    },
    {
      title: "Capacity Score Trend",
      values: capacityScores,
      color: "stroke-blue-500",
      fillColor: "fill-blue-500/10 dark:fill-blue-500/5",
      label: "Capacity headroom progression"
    },
    {
      title: "Utilization Rate Trend",
      values: utilizationScores,
      color: "stroke-amber-500",
      fillColor: "fill-amber-500/10 dark:fill-amber-500/5",
      label: "Active loading progression"
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
            Optimization Trend Analytics
          </h2>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-0.5">
            Long-term workforce analytics progression charts
          </p>
        </div>

        <div className="flex bg-gray-50 dark:bg-gray-950/20 border border-gray-200 dark:border-gray-850 p-1.5 rounded-xl self-start">
          <button
            onClick={() => setRangeMode("30d")}
            className={`px-3 py-1 text-xxs font-extrabold rounded-lg transition-all uppercase tracking-wider cursor-pointer ${
              rangeMode === "30d"
                ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-100 dark:border-gray-700"
                : "text-gray-400 hover:text-gray-500"
            }`}
          >
            30 Days Trend
          </button>
          <button
            onClick={() => setRangeMode("90d")}
            className={`px-3 py-1 text-xxs font-extrabold rounded-lg transition-all uppercase tracking-wider cursor-pointer ${
              rangeMode === "90d"
                ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-100 dark:border-gray-700"
                : "text-gray-400 hover:text-gray-500"
            }`}
          >
            90 Days Trend
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {charts.map((c, idx) => (
          <div key={idx} className="border border-gray-100 dark:border-gray-850 bg-gray-50/10 dark:bg-gray-950/5 rounded-2xl p-4 space-y-3">
            <div>
              <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
                {c.title}
              </span>
              <span className="text-[9px] font-medium text-gray-400 dark:text-gray-550 block">
                {c.label} ({rangeMode === "30d" ? "Past 30d" : "Past 90d"})
              </span>
            </div>

            <div className="relative h-28 w-full flex items-center justify-center pt-2">
              {c.values.length >= 2 ? (
                <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`}>
                  <line x1="12" y1="12" x2="288" y2="12" className="stroke-gray-100 dark:stroke-gray-800/80" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="12" y1="55" x2="288" y2="55" className="stroke-gray-100 dark:stroke-gray-800/80" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="12" y1="98" x2="288" y2="98" className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" />

                  <path
                    d={drawAreaPath(c.values, width, height, 100)}
                    className={c.fillColor}
                  />
                  <path
                    d={generateSvgPath(c.values, width, height, 100)}
                    fill="none"
                    className={c.color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <span className="text-xxs text-gray-405 font-bold uppercase animate-pulse">Computing trends...</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
