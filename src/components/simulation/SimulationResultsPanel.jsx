"use client";

import React from "react";

export default function SimulationResultsPanel({ results = {} }) {
  const {
    recommendationScore = 0,
    costImpact = 0,
    slaImpact = 0,
    productivityImpact = 0,
    riskReduction = 0
  } = results;

  // Format cost
  const isCostSaving = costImpact <= 0;
  const absCost = Math.abs(costImpact);
  const formattedCost = isCostSaving ? `-$${absCost.toLocaleString()}` : `+$${absCost.toLocaleString()}`;

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm text-left w-full relative overflow-hidden">
      <h3 className="text-sm font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400 mb-6 block">
        Simulation Operational Impact Analysis
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recommendation Score Card */}
        <div className="p-5 bg-gradient-to-br from-indigo-50/50 to-blue-50/30 dark:from-indigo-950/20 dark:to-blue-950/15 border border-indigo-150/40 dark:border-indigo-800/30 rounded-2xl flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400 block mb-1">
              Overall Recommendation Score
            </span>
            <span className="text-3xl font-black text-gray-900 dark:text-white">
              {recommendationScore}
              <span className="text-sm font-bold text-gray-400 dark:text-gray-500">/100</span>
            </span>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-2 leading-relaxed font-medium">
              Based on SLA gains, resource capacity levels, productivity boosts, and financial viability.
            </p>
          </div>
          {/* Progress bar */}
          <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2 mt-4 overflow-hidden">
            <div
              className="bg-indigo-650 dark:bg-indigo-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${recommendationScore}%` }}
            ></div>
          </div>
        </div>

        {/* Cost Impact Card */}
        <div className="p-5 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block mb-1">
              Financial Impact Delta
            </span>
            <span className={`text-3xl font-black ${isCostSaving ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-455"}`}>
              {formattedCost}
            </span>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-2 leading-relaxed font-medium">
              {isCostSaving 
                ? "This scenario generates operational cost savings through automation or workflow optimization."
                : "Additional operational budget required for new agent hires or team expansions."
              }
            </p>
          </div>
          <div className="mt-4 flex items-center">
            <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg border ${
              isCostSaving
                ? "text-emerald-600 bg-emerald-500/10 border-emerald-500/20"
                : "text-rose-600 bg-rose-500/10 border-rose-500/20"
            }`}>
              {isCostSaving ? "Savings Projected" : "Expense Increase"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
        {/* SLA Compliance card */}
        <div className="p-4 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block">SLA Compliance Impact</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className={`text-2xl font-black ${slaImpact >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-455"}`}>
              {slaImpact >= 0 ? `+${slaImpact}` : slaImpact}%
            </span>
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">delta</span>
          </div>
          <p className="text-[10px] text-gray-500 mt-1 leading-snug font-medium">
            Projected change in SLA compliance target.
          </p>
        </div>

        {/* Productivity card */}
        <div className="p-4 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block">Productivity Index Delta</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className={`text-2xl font-black ${productivityImpact >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-455"}`}>
              {productivityImpact >= 0 ? `+${productivityImpact}` : productivityImpact}
            </span>
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">points</span>
          </div>
          <p className="text-[10px] text-gray-500 mt-1 leading-snug font-medium">
            Projected shift in agent performance index.
          </p>
        </div>

        {/* Risk reduction card */}
        <div className="p-4 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block">Risk Score Reduction</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className={`text-2xl font-black ${riskReduction >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-455"}`}>
              {riskReduction >= 0 ? `-${riskReduction}` : `+${Math.abs(riskReduction)}`}
            </span>
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">points</span>
          </div>
          <p className="text-[10px] text-gray-500 mt-1 leading-snug font-medium">
            Estimated reduction in operations risk score.
          </p>
        </div>
      </div>
    </div>
  );
}
