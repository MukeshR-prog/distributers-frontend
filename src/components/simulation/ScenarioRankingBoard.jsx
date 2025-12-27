"use client";

import React from "react";

export default function ScenarioRankingBoard({ scenarios = [], loading = false }) {
  const sortedScenarios = [...scenarios].sort((a, b) => b.recommendationScore - a.recommendationScore);

  const getRankBadgeColor = (index) => {
    switch (index) {
      case 0:
        return "bg-amber-500/10 text-amber-600 border-amber-500/20"; // Gold
      case 1:
        return "bg-slate-400/15 text-slate-550 border-slate-400/20"; // Silver
      case 2:
        return "bg-amber-700/10 text-amber-800 border-amber-800/20"; // Bronze
      default:
        return "bg-gray-100 dark:bg-gray-800 text-gray-500 border-gray-250 dark:border-gray-700";
    }
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm">
      <div className="border-b border-gray-150/10 dark:border-gray-800/30 pb-4 mb-6">
        <h3 className="text-sm font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400">
          Operational Scenario Leaderboard
        </h3>
        <p className="text-xs text-gray-555 dark:text-gray-400 mt-1 leading-snug font-semibold">
          Comparative ranking board evaluating scenario plans based on suitability scores and projected returns.
        </p>
      </div>

      <div className="space-y-3">
        {loading ? (
          Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-14 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-xl animate-pulse" />
          ))
        ) : sortedScenarios.length === 0 ? (
          <div className="py-8 text-center text-gray-400 dark:text-gray-500 uppercase tracking-widest font-black text-xs">
            No scenario runs logged for comparison
          </div>
        ) : (
          sortedScenarios.map((sc, index) => {
            const costSaving = sc.costImpact <= 0;
            const costText = costSaving ? `-$${Math.abs(sc.costImpact).toLocaleString()}` : `+$${Math.abs(sc.costImpact).toLocaleString()}`;
            return (
              <div
                key={sc._id || index}
                className="p-4 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-xl flex items-center justify-between gap-4 hover:border-indigo-500/20 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-all duration-200"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs border ${getRankBadgeColor(index)}`}>
                    #{index + 1}
                  </div>

                  <div className="min-w-0">
                    <span className="text-xs font-bold text-gray-900 dark:text-white block truncate">
                      {sc.scenarioName}
                    </span>
                    <span className="text-[10px] font-black text-indigo-650 dark:text-indigo-400 uppercase tracking-wide block mt-0.5">
                      Type: {sc.scenarioType} {sc.classification !== "Standard" && `• ${sc.classification}`}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-6 flex-shrink-0 text-right">
                  <div>
                    <span className="text-[9px] font-black text-gray-450 dark:text-gray-500 uppercase block">Proj Health</span>
                    <span className="text-xs font-black text-gray-800 dark:text-gray-200">{sc.predictedMetrics?.operationalHealth}%</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-black text-gray-450 dark:text-gray-500 uppercase block">Cost Delta</span>
                    <span className={`text-xs font-black ${costSaving ? "text-emerald-600 dark:text-emerald-455" : "text-rose-600 dark:text-rose-455"}`}>
                      {costText}
                    </span>
                  </div>
                  <div className="pl-2 border-l border-gray-150/10 dark:border-gray-800/40">
                    <span className="text-[9px] font-black text-gray-450 dark:text-gray-500 uppercase block">Suitability</span>
                    <span className="text-sm font-black text-indigo-650 dark:text-indigo-400">{sc.recommendationScore}</span>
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
