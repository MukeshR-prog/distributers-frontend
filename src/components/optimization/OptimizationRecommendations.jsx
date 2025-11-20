"use client";

import React, { useState } from "react";

export default function OptimizationRecommendations({ recommendations, onApply }) {
  const [appliedIds, setAppliedIds] = useState(new Set());

  const getPriorityBadge = (prio) => {
    const base = "text-[9px] font-black uppercase px-2 py-0.5 rounded border tracking-wider";
    switch (prio?.toLowerCase()) {
      case "critical":
        return `${base} bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-450 border-rose-500/20`;
      case "high":
        return `${base} bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border-amber-500/20`;
      case "medium":
        return `${base} bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border-blue-500/20`;
      default:
        return `${base} bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-500/10`;
    }
  };

  const handleApplyClick = (rec) => {
    onApply(rec);
    setAppliedIds(prev => new Set([...prev, rec.id]));
  };

  const list = recommendations || [];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
        <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          AI Optimization Advisor
        </h2>
        <p className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase tracking-widest mt-0.5">
          Proactive recommendations to maximize workforce efficiency and SLA rates
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {list.length === 0 ? (
          <div className="col-span-full h-32 flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest border border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
            All operational systems running optimally
          </div>
        ) : (
          list.map((rec) => {
            const isApplied = appliedIds.has(rec.id);
            return (
              <div
                key={rec.id}
                className="p-4 border border-gray-100 dark:border-gray-850 bg-gray-50/20 dark:bg-gray-950/10 rounded-xl flex flex-col justify-between gap-3.5 transition-all duration-300 hover:border-indigo-500/20 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {getPriorityBadge(rec.priority)}
                      <span className="text-[9px] font-bold text-indigo-650 dark:text-indigo-400 bg-indigo-55/60 dark:bg-indigo-950/30 px-2 py-0.5 rounded border border-indigo-500/10 uppercase">
                        {rec.recommendationType}
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">
                      Confidence: {rec.confidence}%
                    </span>
                  </div>

                  <h3 className="text-xs font-black text-gray-850 dark:text-gray-150 leading-relaxed">
                    {rec.recommendation}
                  </h3>

                  <div className="space-y-1 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 p-3 rounded-lg text-xxs font-semibold">
                    <p className="text-gray-500 leading-normal">
                      <span className="font-extrabold uppercase text-[9px] text-gray-400 block mb-0.5">Reason:</span>
                      {rec.reason}
                    </p>
                    <p className="text-gray-500 leading-normal pt-2 border-t border-gray-100 dark:border-gray-850/80">
                      <span className="font-extrabold uppercase text-[9px] text-gray-400 block mb-0.5">Expected Impact:</span>
                      {rec.expectedImpact}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleApplyClick(rec)}
                  disabled={isApplied}
                  className={`w-full text-center text-xxs font-extrabold py-2.5 rounded-xl transition-all uppercase tracking-wider shadow-sm cursor-pointer border ${
                    isApplied
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white border-transparent"
                  }`}
                >
                  {isApplied ? "Recommendation Applied ✓" : "Apply Recommendation"}
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
