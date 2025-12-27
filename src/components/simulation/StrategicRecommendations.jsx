"use client";

import React from "react";

export default function StrategicRecommendations({ scenarios = [], loading = false }) {
  const getClassificationStyles = (classification) => {
    switch (classification) {
      case "Recommended":
        return "text-indigo-650 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20";
      case "Best Case":
        return "text-emerald-600 bg-emerald-500/10 border-emerald-500/20";
      case "Worst Case":
        return "text-rose-600 bg-rose-500/10 border-rose-500/20";
      default:
        return "text-gray-500 bg-gray-500/10 border-gray-500/20";
    }
  };

  const getAssumptionsSummary = (assumptions = {}) => {
    const changes = [];
    if (assumptions.addedAgents > 0) changes.push(`+${assumptions.addedAgents} Agents`);
    if (assumptions.removedAgents > 0) changes.push(`-${assumptions.removedAgents} Agents`);
    if (assumptions.automationIncreasePct > 0) changes.push(`+${assumptions.automationIncreasePct}% Automation`);
    if (assumptions.reassignedTasksCount > 0) changes.push(`Reallocate ${assumptions.reassignedTasksCount} tasks`);
    return changes.join(" | ") || "Maintain status quo";
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm">
      <div className="border-b border-gray-150/10 dark:border-gray-800/30 pb-4 mb-6">
        <h3 className="text-sm font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400">
          Strategic Operational Recommendations
        </h3>
        <p className="text-xs text-gray-550 dark:text-gray-400 mt-1 leading-snug font-semibold">
          AI Twin simulated target profiles generated from system capacity benchmarks and risk audits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-64 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl animate-pulse" />
          ))
        ) : scenarios.length === 0 ? (
          <div className="md:col-span-3 py-10 text-center text-gray-400 dark:text-gray-500 uppercase tracking-widest font-black text-xs">
            No strategic plans loaded
          </div>
        ) : (
          scenarios.map((sc) => {
            const costSaving = sc.costImpact <= 0;
            const costText = costSaving ? `-$${Math.abs(sc.costImpact).toLocaleString()}` : `+$${Math.abs(sc.costImpact).toLocaleString()}`;
            return (
              <div
                key={sc._id}
                className="bg-gray-50/50 dark:bg-gray-955/10 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl p-5 hover:border-indigo-500/20 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 rounded-lg border text-[9px] font-extrabold uppercase tracking-wider ${getClassificationStyles(sc.classification)}`}>
                      {sc.classification}
                    </span>
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-550">
                      Score: <span className="text-indigo-600 dark:text-indigo-400 font-bold">{sc.recommendationScore}</span>
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-black text-gray-900 dark:text-white leading-tight">
                      {sc.scenarioName}
                    </h4>
                    <p className="text-[10px] text-gray-450 dark:text-gray-500 font-bold mt-1 uppercase tracking-wider">
                      {getAssumptionsSummary(sc.assumptions)}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-150/10 dark:border-gray-800/30">
                    <div>
                      <span className="text-[9px] font-black text-gray-450 dark:text-gray-500 uppercase block">Projected Health</span>
                      <span className="text-sm font-black text-gray-800 dark:text-gray-200">{sc.predictedMetrics?.operationalHealth}%</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-gray-450 dark:text-gray-500 uppercase block">Cost Impact</span>
                      <span className={`text-sm font-black ${costSaving ? "text-emerald-600 dark:text-emerald-455" : "text-rose-600 dark:text-rose-455"}`}>
                        {costText}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-gray-150/10 dark:border-gray-800/30 space-y-2">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-450 font-bold uppercase">SLA Target Change</span>
                    <span className={`font-black ${sc.slaImpact >= 0 ? "text-emerald-600 dark:text-emerald-455" : "text-rose-600 dark:text-rose-455"}`}>
                      {sc.slaImpact >= 0 ? `+${sc.slaImpact}` : sc.slaImpact}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-450 font-bold uppercase">Productivity Delta</span>
                    <span className={`font-black ${sc.productivityImpact >= 0 ? "text-emerald-600 dark:text-emerald-455" : "text-rose-600 dark:text-rose-455"}`}>
                      {sc.productivityImpact >= 0 ? `+${sc.productivityImpact}` : sc.productivityImpact} pts
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-450 font-bold uppercase">Risk Reduction</span>
                    <span className="font-black text-emerald-600 dark:text-emerald-455">
                      -{sc.riskReduction} pts
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
