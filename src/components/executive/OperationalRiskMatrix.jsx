"use client";

import React from "react";

export default function OperationalRiskMatrix({ risks }) {
  const riskList = risks || [
    { category: "SLA", level: "Low", score: 0 },
    { category: "Workload", level: "Low", score: 0 },
    { category: "Performance", level: "Low", score: 0 },
    { category: "Automation", level: "Low", score: 0 }
  ];

  const levels = ["Low", "Medium", "High", "Critical"];

  const levelColors = {
    Low: {
      bg: "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50",
      dot: "bg-emerald-500",
      activeBg: "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
    },
    Medium: {
      bg: "bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900/50",
      dot: "bg-blue-500",
      activeBg: "bg-blue-500 text-white shadow-lg shadow-blue-500/25"
    },
    High: {
      bg: "bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/50",
      dot: "bg-amber-500",
      activeBg: "bg-amber-500 text-white shadow-lg shadow-amber-500/25"
    },
    Critical: {
      bg: "bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-450 border-rose-200 dark:border-rose-900/50",
      dot: "bg-rose-500",
      activeBg: "bg-rose-500 text-white shadow-lg shadow-rose-500/25"
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h4 className="text-sm font-bold text-gray-850 dark:text-gray-200 mb-1">
          Operational Risk Heatmap
        </h4>
        <p className="text-xxs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mb-6">
          Critical operations threat evaluation
        </p>
      </div>

      {/* Grid Matrix */}
      <div className="space-y-5 flex-grow flex flex-col justify-center">
        {riskList.map((risk, index) => {
          const activeLevel = risk.level;
          const score = Math.round(risk.score);

          return (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-gray-800 dark:text-gray-200">{risk.category} Dimension</span>
                <span className="text-gray-450 dark:text-gray-500 font-semibold">Risk Index: {score}%</span>
              </div>

              {/* Heatmap Row */}
              <div className="grid grid-cols-4 gap-2">
                {levels.map((lvl) => {
                  const isActive = activeLevel === lvl;
                  const config = levelColors[lvl];

                  return (
                    <div
                      key={lvl}
                      className={`text-center py-2.5 rounded-xl border text-[10px] font-bold tracking-wide transition-all duration-300 ${
                        isActive
                          ? `${config.activeBg} border-transparent scale-[1.03]`
                          : "bg-gray-50/40 dark:bg-gray-950/20 border-gray-150 dark:border-gray-800 text-gray-400 dark:text-gray-600"
                      }`}
                    >
                      {lvl}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-[10px] font-bold text-gray-450 dark:text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500"></span> Low Risk &lt; 25%
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500"></span> Critical Risk &gt; 75%
        </span>
      </div>
    </div>
  );
}
