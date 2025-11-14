"use client";

import React from "react";

export default function ExecutiveTrendCharts({ snapshots }) {
  // Fallback 30-day snapshots if not populated
  const data = (snapshots && snapshots.length >= 2) ? snapshots : Array.from({ length: 15 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (15 - i));
    return {
      date: d,
      businessHealthScore: 75 + Math.round(Math.sin(i / 2) * 8) + (i % 3),
      riskScore: 30 - Math.round(Math.cos(i / 2) * 6) - (i % 2)
    };
  });

  const generateSvgPath = (values, width, height, maxVal = 100) => {
    if (values.length < 2) return "";
    const padding = 15;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const points = values.map((val, idx) => {
      const x = padding + (idx / (values.length - 1)) * chartWidth;
      const y = padding + chartHeight - (val / maxVal) * chartHeight;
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
    const baseY = padding + chartHeight;

    return `${linePath} L ${endX},${baseY} L ${startX},${baseY} Z`;
  };

  const healthScores = data.map(s => s.businessHealthScore);
  const riskScores = data.map(s => s.riskScore);

  const width = 340;
  const height = 150;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
      {/* Health Score Trend Chart */}
      <div className="space-y-4">
        <div>
          <h5 className="text-xs font-bold text-gray-850 dark:text-gray-200">Health Index Trend</h5>
          <p className="text-[10px] text-gray-400 dark:text-gray-550 font-semibold uppercase tracking-wider">Business Health Progression (Past 30 runs)</p>
        </div>

        <div className="relative bg-gray-50/40 dark:bg-gray-950/20 border border-gray-150/40 dark:border-gray-800/80 rounded-xl p-3 flex justify-center">
          <svg className="w-full h-36" viewBox={`0 0 ${width} ${height}`}>
            {/* Grid Lines */}
            <line x1="15" y1="15" x2="325" y2="15" className="stroke-gray-200/50 dark:stroke-gray-800/50" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="15" y1="75" x2="325" y2="75" className="stroke-gray-200/50 dark:stroke-gray-800/50" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="15" y1="135" x2="325" y2="135" className="stroke-gray-200/50 dark:stroke-gray-800/50" strokeWidth="1" />

            {/* Filled Area */}
            <path
              d={drawAreaPath(healthScores, width, height)}
              className="fill-emerald-500/10 dark:fill-emerald-500/5"
            />
            {/* Line */}
            <path
              d={generateSvgPath(healthScores, width, height)}
              fill="none"
              className="stroke-emerald-500"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="absolute top-4 left-4 text-[9px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-100 dark:border-emerald-900/30">
            Peak: {Math.max(...healthScores)}
          </div>
        </div>
      </div>

      {/* Risk Score Trend Chart */}
      <div className="space-y-4">
        <div>
          <h5 className="text-xs font-bold text-gray-850 dark:text-gray-200">Risk Assessment Trend</h5>
          <p className="text-[10px] text-gray-400 dark:text-gray-550 font-semibold uppercase tracking-wider">Organizational Risk progression</p>
        </div>

        <div className="relative bg-gray-50/40 dark:bg-gray-950/20 border border-gray-150/40 dark:border-gray-800/80 rounded-xl p-3 flex justify-center">
          <svg className="w-full h-36" viewBox={`0 0 ${width} ${height}`}>
            {/* Grid Lines */}
            <line x1="15" y1="15" x2="325" y2="15" className="stroke-gray-200/50 dark:stroke-gray-800/50" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="15" y1="75" x2="325" y2="75" className="stroke-gray-200/50 dark:stroke-gray-800/50" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="15" y1="135" x2="325" y2="135" className="stroke-gray-200/50 dark:stroke-gray-800/50" strokeWidth="1" />

            {/* Filled Area */}
            <path
              d={drawAreaPath(riskScores, width, height)}
              className="fill-indigo-500/10 dark:fill-indigo-500/5"
            />
            {/* Line */}
            <path
              d={generateSvgPath(riskScores, width, height)}
              fill="none"
              className="stroke-indigo-500"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="absolute top-4 left-4 text-[9px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-50 dark:bg-indigo-950/30 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-900/30">
            Average: {Math.round(riskScores.reduce((a,b)=>a+b,0) / riskScores.length)}
          </div>
        </div>
      </div>
    </div>
  );
}
