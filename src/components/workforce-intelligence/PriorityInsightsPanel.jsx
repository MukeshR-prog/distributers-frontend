"use client";

import React from "react";

export default function PriorityInsightsPanel({ 
  insights = {}, 
  criticalRecommendations = [], 
  onAccept, 
  onDismiss, 
  processingId 
}) {
  const {
    isolatedEmployeesCount = 0,
    knowledgeSilosCount = 0,
    bottlenecksCount = 0,
    retentionRisksCount = 0,
    emergingRisks = []
  } = insights;

  const handleAction = (id, action) => {
    if (action === "accept" && onAccept) onAccept(id);
    if (action === "dismiss" && onDismiss) onDismiss(id);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
      {/* Column 1: Critical Actions Recommendations */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-center mb-1">
          <div>
            <h3 className="text-base font-black uppercase tracking-wider text-rose-600 dark:text-rose-455">
              Critical Priorities
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Immediate operational decisions requiring executive review.
            </p>
          </div>
          <span className="px-3 py-1 bg-rose-500/10 text-rose-600 dark:text-rose-455 border border-rose-500/20 text-xs font-black rounded-xl">
            {criticalRecommendations.length} Actions
          </span>
        </div>

        <div className="space-y-4">
          {criticalRecommendations.length > 0 ? (
            criticalRecommendations.map((rec) => (
              <div 
                key={rec._id} 
                className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden group hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-300"
              >
                {/* Priority Glow Border */}
                <div className="absolute left-0 top-0 h-full w-1.5 bg-rose-500" />
                
                <div className="space-y-1.5 max-w-[520px]">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-[8px] font-black uppercase tracking-wider rounded bg-rose-500/10 text-rose-600 dark:text-rose-455 border border-rose-500/20">
                      {rec.recommendationType}
                    </span>
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                      Confidence: {rec.confidenceScore}%
                    </span>
                  </div>
                  <h4 className="text-xs font-extrabold text-gray-900 dark:text-white leading-normal">
                    {rec.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-normal">
                    {rec.description}
                  </p>
                </div>

                <div className="flex gap-2 w-full md:w-auto self-stretch md:self-auto justify-end">
                  <button
                    onClick={() => handleAction(rec._id, "dismiss")}
                    disabled={processingId === rec._id}
                    className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-850 dark:hover:bg-gray-800 text-gray-750 dark:text-gray-300 rounded-xl font-bold text-xs transition-all cursor-pointer"
                  >
                    Dismiss
                  </button>
                  <button
                    onClick={() => handleAction(rec._id, "accept")}
                    disabled={processingId === rec._id}
                    className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs shadow-sm transition-all cursor-pointer"
                  >
                    {processingId === rec._id ? "..." : "Accept"}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-gray-50/50 dark:bg-gray-950/20 border border-gray-150/10 dark:border-gray-800/40 rounded-3xl p-12 text-center text-xs font-bold text-gray-400 dark:text-gray-500">
              No critical or high-priority recommendation alerts active at this time.
            </div>
          )}
        </div>
      </div>

      {/* Column 2: Immediate Risks Auditing Panel */}
      <div className="space-y-6">
        <div>
          <h3 className="text-base font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400">
            Immediate Risks
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Detected organizational silos and queue vulnerabilities.
          </p>
        </div>

        <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-6 shadow-sm space-y-5">
          {/* Quick Metrics Indicators Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50/50 dark:bg-gray-950/40 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl">
              <span className="text-[9px] font-black uppercase tracking-wider text-gray-400 dark:text-gray-500 block mb-1">Isolated Nodes</span>
              <span className="text-lg font-black text-gray-900 dark:text-white leading-none">{isolatedEmployeesCount}</span>
            </div>
            
            <div className="p-4 bg-gray-50/50 dark:bg-gray-950/40 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl">
              <span className="text-[9px] font-black uppercase tracking-wider text-gray-400 dark:text-gray-500 block mb-1">Knowledge Silos</span>
              <span className="text-lg font-black text-amber-600 dark:text-amber-450 leading-none">{knowledgeSilosCount}</span>
            </div>

            <div className="p-4 bg-gray-50/50 dark:bg-gray-950/40 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl">
              <span className="text-[9px] font-black uppercase tracking-wider text-gray-400 dark:text-gray-500 block mb-1">Bottlenecks</span>
              <span className="text-lg font-black text-rose-600 dark:text-rose-455 leading-none">{bottlenecksCount}</span>
            </div>

            <div className="p-4 bg-gray-50/50 dark:bg-gray-950/40 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl">
              <span className="text-[9px] font-black uppercase tracking-wider text-gray-450 dark:text-gray-500 block mb-1">Retention Risks</span>
              <span className="text-lg font-black text-red-600 dark:text-red-500 leading-none">{retentionRisksCount}</span>
            </div>
          </div>

          {/* List of emerging risk details */}
          <div className="space-y-3.5 pt-2 border-t border-gray-150/10 dark:border-gray-800/30">
            <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block mb-2 text-left">Emerging Risk Details</span>
            
            {emergingRisks.length > 0 ? (
              emergingRisks.map((risk, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs">
                  <div className={`h-2.5 w-2.5 rounded-full mt-1.5 flex-shrink-0 ${
                    risk.severity === 'HIGH' ? 'bg-rose-500 animate-pulse' : 'bg-amber-500'
                  }`} />
                  <div>
                    <span className="font-bold text-gray-800 dark:text-gray-300 block">{risk.title}</span>
                    <span className="text-[10px] text-gray-400 dark:text-gray-550 block font-semibold">{risk.type} Alert</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-[11px] text-gray-400 dark:text-gray-500 italic py-4">No active organizational risks flagged at this time.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
