"use client";

import React, { useState } from "react";

export default function WorkloadForecastChart({ forecasts }) {
  const [viewMode, setViewMode] = useState("7d"); // "7d" | "30d"

  const f7d = forecasts?.forecast7d || [];
  const f30d = forecasts?.forecast30d || [];

  const activeForecast = viewMode === "7d" ? f7d : f30d;

  const generateSvgPath = (values, width, height, maxVal = 100) => {
    if (values.length < 2) return "";
    const padding = 15;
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
    const padding = 15;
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

  const taskVolumes = activeForecast.map(f => f.taskVolume);
  const expectedSLAs = activeForecast.map(f => f.expectedSLA);

  const width = 340;
  const height = 150;

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
            Workload & SLA Demand Forecasting
          </h2>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-0.5">
            Statistical forecasting based on historical averages
          </p>
        </div>

        <div className="flex bg-gray-50 dark:bg-gray-950/20 border border-gray-200 dark:border-gray-850 p-1.5 rounded-xl self-start">
          <button
            onClick={() => setViewMode("7d")}
            className={`px-3 py-1 text-xxs font-extrabold rounded-lg transition-all uppercase tracking-wider cursor-pointer ${
              viewMode === "7d"
                ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-100 dark:border-gray-700"
                : "text-gray-400 hover:text-gray-500"
            }`}
          >
            7 Day Forecast
          </button>
          <button
            onClick={() => setViewMode("30d")}
            className={`px-3 py-1 text-xxs font-extrabold rounded-lg transition-all uppercase tracking-wider cursor-pointer ${
              viewMode === "30d"
                ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-100 dark:border-gray-700"
                : "text-gray-400 hover:text-gray-500"
            }`}
          >
            30 Day Forecast
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Volume Forecast */}
        <div className="space-y-3">
          <span className="text-[10px] text-gray-450 dark:text-gray-500 font-black uppercase tracking-wider block">
            Projected Task Volumes
          </span>
          <div className="relative bg-gray-50/40 dark:bg-gray-950/10 border border-gray-150/40 dark:border-gray-850 rounded-xl p-3 flex justify-center h-40">
            {taskVolumes.length >= 2 ? (
              <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`}>
                <line x1="15" y1="15" x2="325" y2="15" className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="15" y1="75" x2="325" y2="75" className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="15" y1="135" x2="325" y2="135" className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" />

                <path
                  d={drawAreaPath(taskVolumes, width, height, 50)}
                  className="fill-blue-500/10 dark:fill-blue-500/5"
                />
                <path
                  d={generateSvgPath(taskVolumes, width, height, 50)}
                  fill="none"
                  className="stroke-blue-500"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <div className="h-full flex items-center justify-center text-xxs text-gray-400 font-bold uppercase">
                Generating projections...
              </div>
            )}
            <div className="absolute top-4 left-4 text-[9px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-950/30 px-2 py-0.5 rounded border border-blue-100 dark:border-blue-900/30">
              Peak: {taskVolumes.length > 0 ? Math.max(...taskVolumes) : 0} tasks
            </div>
          </div>
        </div>

        {/* SLA Compliance Forecast */}
        <div className="space-y-3">
          <span className="text-[10px] text-gray-450 dark:text-gray-550 font-black uppercase tracking-wider block">
            Expected SLA Compliance Trend
          </span>
          <div className="relative bg-gray-50/40 dark:bg-gray-950/10 border border-gray-150/40 dark:border-gray-850 rounded-xl p-3 flex justify-center h-40">
            {expectedSLAs.length >= 2 ? (
              <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`}>
                <line x1="15" y1="15" x2="325" y2="15" className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="15" y1="75" x2="325" y2="75" className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="15" y1="135" x2="325" y2="135" className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" />

                <path
                  d={drawAreaPath(expectedSLAs, width, height, 100)}
                  className="fill-indigo-500/10 dark:fill-indigo-500/5"
                />
                <path
                  d={generateSvgPath(expectedSLAs, width, height, 100)}
                  fill="none"
                  className="stroke-indigo-500"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <div className="h-full flex items-center justify-center text-xxs text-gray-400 font-bold uppercase">
                Generating projections...
              </div>
            )}
            <div className="absolute top-4 left-4 text-[9px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-55/65 dark:bg-indigo-950/30 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-900/30">
              Expected Avg: {expectedSLAs.length > 0 ? Math.round(expectedSLAs.reduce((a,b)=>a+b,0)/expectedSLAs.length) : 100}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
