"use client";

import React, { useState } from "react";

export default function SystemHealthPanel({ systemHealth }) {
  const current = systemHealth?.current || {
    apiResponseTime: 0,
    activeUsers: 0,
    taskThroughput: 0,
    automationHealth: 100,
    aiServiceHealth: 100
  };

  const history = systemHealth?.history || [];
  const trendChanges = systemHealth?.trendChanges || {
    apiResponseTime: 0,
    activeUsers: 0,
    taskThroughput: 0,
    automationHealth: 0,
    aiServiceHealth: 0
  };

  const getTrendIndicator = (val, invert = false) => {
    if (val === 0) return <span className="text-[10px] text-gray-400 font-bold">Stable (0%)</span>;
    const isPositive = val > 0;
    const isGood = invert ? !isPositive : isPositive;
    const color = isGood ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400";
    return (
      <span className={`text-[10px] font-extrabold ${color}`}>
        {isPositive ? "↑" : "↓"} {Math.abs(val)}%
      </span>
    );
  };

  const generateSvgPath = (values, width, height, maxVal = 100) => {
    if (values.length < 2) return "";
    const padding = 10;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    // Auto scale maxVal if values exceed standard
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
    const padding = 10;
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

  // Extract history series
  const apiHistory = history.map(h => h.apiResponseTime);
  const throughputHistory = history.map(h => h.taskThroughput);
  const automationHistory = history.map(h => h.automationHealth);
  const aiHistory = history.map(h => h.aiServiceHealth);

  const width = 250;
  const height = 90;

  const widgets = [
    {
      title: "API Performance",
      currentValue: `${current.apiResponseTime} ms`,
      change: trendChanges.apiResponseTime,
      invertChange: true, // down is good
      historyData: apiHistory,
      maxVal: 150,
      color: "stroke-indigo-500",
      fillColor: "fill-indigo-500/10 dark:fill-indigo-500/5",
      badgeColor: "bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900/30"
    },
    {
      title: "Throughput (24h)",
      currentValue: `${current.taskThroughput} tasks`,
      change: trendChanges.taskThroughput,
      invertChange: false, // up is good
      historyData: throughputHistory,
      maxVal: 20,
      color: "stroke-blue-500",
      fillColor: "fill-blue-500/10 dark:fill-blue-500/5",
      badgeColor: "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/30"
    },
    {
      title: "Automation Success",
      currentValue: `${current.automationHealth}%`,
      change: trendChanges.automationHealth,
      invertChange: false,
      historyData: automationHistory,
      maxVal: 100,
      color: "stroke-emerald-500",
      fillColor: "fill-emerald-500/10 dark:fill-emerald-500/5",
      badgeColor: "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30"
    },
    {
      title: "AI Service Health",
      currentValue: `${current.aiServiceHealth}%`,
      change: trendChanges.aiServiceHealth,
      invertChange: false,
      historyData: aiHistory,
      maxVal: 100,
      color: "stroke-purple-500",
      fillColor: "fill-purple-500/10 dark:fill-purple-500/5",
      badgeColor: "bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-900/30"
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
            System Observability & Trends
          </h2>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-0.5">
            Rolling 24-hour performance indexes
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {widgets.map((w, idx) => (
          <div key={idx} className="border border-gray-100 dark:border-gray-800/80 bg-gray-50/20 dark:bg-gray-950/10 rounded-2xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
                  {w.title}
                </span>
                <span className="text-lg font-black text-gray-900 dark:text-white">
                  {w.currentValue}
                </span>
              </div>
              <div className="flex flex-col items-end">
                {getTrendIndicator(w.change, w.invertChange)}
                <span className="text-[8px] text-gray-450 dark:text-gray-500 uppercase tracking-wider font-semibold">vs 24h ago</span>
              </div>
            </div>

            <div className="relative h-20 w-full flex items-center justify-center border-t border-gray-100 dark:border-gray-850 pt-2">
              {w.historyData.length >= 2 ? (
                <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`}>
                  <path
                    d={drawAreaPath(w.historyData, width, height, w.maxVal)}
                    className={w.fillColor}
                  />
                  <path
                    d={generateSvgPath(w.historyData, width, height, w.maxVal)}
                    fill="none"
                    className={w.color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <span className="text-xxs text-gray-400 font-bold animate-pulse">Awaiting data points...</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
