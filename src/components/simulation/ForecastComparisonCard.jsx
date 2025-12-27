"use client";

import React from "react";

export default function ForecastComparisonCard({ baseline = {}, simulated = {} }) {
  const metrics = [
    { label: "Operational Health", key: "operationalHealth", suffix: "%", lowerIsBetter: false },
    { label: "SLA Compliance", key: "slaCompliance", suffix: "%", lowerIsBetter: false },
    { label: "Workforce Capacity", key: "workforceCapacity", suffix: "%", lowerIsBetter: false },
    { label: "Productivity Index", key: "productivity", suffix: "", lowerIsBetter: false },
    { label: "Average Risk Score", key: "riskScore", suffix: "", lowerIsBetter: true }
  ];

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm text-left w-full relative overflow-hidden">
      <h3 className="text-sm font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400 mb-4 block">
        Forecast Projections vs Current Baseline
      </h3>
      
      <div className="space-y-4">
        {metrics.map((m) => {
          const baseVal = baseline[m.key] || 0;
          const simVal = simulated[m.key] || 0;
          const delta = simVal - baseVal;
          const isBetter = m.lowerIsBetter ? delta < 0 : delta > 0;
          const isNoChange = delta === 0;

          return (
            <div key={m.label} className="p-4 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block">{m.label}</span>
                <div className="flex items-baseline gap-4 mt-1">
                  <div className="text-xs font-semibold text-gray-500">
                    Baseline: <span className="font-bold text-gray-700 dark:text-gray-300">{baseVal}{m.suffix}</span>
                  </div>
                  <div className="text-sm font-black text-gray-900 dark:text-white">
                    Forecast: <span className="underline decoration-indigo-500/30">{simVal}{m.suffix}</span>
                  </div>
                </div>
              </div>

              {!isNoChange && (
                <div className={`px-2.5 py-1 text-xs font-black uppercase tracking-wider rounded-lg border ${
                  isBetter 
                    ? 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20' 
                    : 'text-rose-600 bg-rose-500/10 border-rose-500/20'
                }`}>
                  {delta > 0 ? `+${delta}` : delta} {isBetter ? '▲' : '▼'}
                </div>
              )}
              {isNoChange && (
                <div className="px-2.5 py-1 text-xs font-black uppercase tracking-wider rounded-lg border text-gray-500 bg-gray-500/10 border-gray-500/20">
                  -
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
