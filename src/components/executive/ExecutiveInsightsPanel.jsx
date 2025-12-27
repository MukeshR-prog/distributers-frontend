"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";

export default function ExecutiveInsightsPanel({ insights, loading }) {
  const router = useRouter();
  const pathname = usePathname();
  const data = insights || {
    weeklySummary: "System performance overview is loading...",
    keyRisks: [],
    strategicRecommendations: [],
    confidence: 100
  };

  if (loading && (!insights || !insights.weeklySummary)) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center shadow-sm animate-pulse space-y-4">
        <div className="h-6 w-1/3 bg-gray-200 dark:bg-gray-800 rounded mx-auto"></div>
        <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-800 rounded mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
        <div>
          <h4 className="text-sm font-bold text-gray-850 dark:text-gray-200 mb-1">
            AI Strategic Executive Briefing
          </h4>
          <p className="text-xxs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider">
            AI Operations Coaching Assistant Report
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-gray-450 dark:text-gray-500 uppercase">
            Confidence:
          </span>
          <span className="px-2.5 py-1 text-xs font-black bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-450 rounded-xl border border-blue-100 dark:border-blue-900/50">
            {data.confidence}%
          </span>
        </div>
      </div>

      {/* Summary section */}
      <div className="bg-gray-50/40 dark:bg-gray-950/20 border border-gray-150/40 dark:border-gray-800/80 p-4.5 rounded-xl space-y-2">
        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wide block">
          Weekly Executive Summary
        </span>
        <p className="text-xs font-semibold text-gray-850 dark:text-gray-150 leading-relaxed font-sans">
          {data.weeklySummary}
        </p>
      </div>

      {/* Risks and Strategic recommendations split grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Risks */}
        <div className="space-y-3.5">
          <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest block">
            Critical System Risks
          </span>
          <ul className="space-y-2.5">
            {data.keyRisks && data.keyRisks.length > 0 ? (
              data.keyRisks.map((risk, index) => (
                <li key={index} className="flex gap-2 text-xs font-semibold text-gray-800 dark:text-gray-200 leading-relaxed">
                  <span className="text-rose-500 flex-shrink-0 font-bold mt-0.5">•</span>
                  <span>{risk}</span>
                </li>
              ))
            ) : (
              <li className="text-xs font-semibold text-gray-400 dark:text-gray-500 flex gap-2">
                <span className="text-emerald-500">•</span>
                No major organizational risks flagged in current metrics.
              </li>
            )}
          </ul>
        </div>

        {/* Strategic Recommendations */}
        <div className="space-y-3.5">
          <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest block">
            Executive Directives & Decisions
          </span>
          <ul className="space-y-2.5">
            {data.strategicRecommendations && data.strategicRecommendations.length > 0 ? (
              data.strategicRecommendations.map((rec, index) => (
                <li key={index} className="flex gap-2 text-xs font-semibold text-gray-800 dark:text-gray-200 leading-relaxed">
                  <span className="text-blue-500 flex-shrink-0 font-bold mt-0.5">•</span>
                  <span>{rec}</span>
                </li>
              ))
            ) : (
              <li className="text-xs font-semibold text-gray-450 dark:text-gray-500">
                AI hasn't output strategic directives yet. Operations metrics remain standard.
              </li>
            )}
          </ul>
        </div>
      </div>
      {/* Launch simulator button */}
      <div className="pt-4 border-t border-gray-150/40 dark:border-gray-800/80 flex justify-end">
        <button
          onClick={() => router.replace(`${pathname}?tab=simulation`)}
          className="px-4 py-2 bg-indigo-650 hover:bg-indigo-700 text-white rounded-xl font-bold text-[10px] tracking-wider uppercase transition-all cursor-pointer shadow-sm hover:shadow"
        >
          Verify in Twin Simulator →
        </button>
      </div>
    </div>
  );
}
