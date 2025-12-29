"use client";

import React from "react";

export default function RecommendationTimeline({ timeline = [] }) {
  const getActionStyles = (status) => {
    return status === "ACCEPTED"
      ? "bg-emerald-500/10 text-emerald-650 dark:text-emerald-450 border-emerald-500/20"
      : "bg-gray-100 text-gray-500 dark:bg-gray-850 dark:text-gray-400 border-transparent";
  };

  const getTimelineDate = (date) => {
    if (!date) return "TBD";
    return new Date(date).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-6 shadow-sm text-left">
      <div className="mb-6">
        <h3 className="text-base font-black uppercase tracking-wider text-gray-850 dark:text-gray-200">
          Recommendation Action Log
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Audit timeline of accepted and dismissed executive decisions.
        </p>
      </div>

      <div className="relative border-l-2 border-gray-100 dark:border-gray-850 pl-6 ml-3 space-y-6">
        {timeline.length > 0 ? (
          timeline.map((item) => (
            <div key={item._id} className="relative group text-left">
              {/* Dot indicator */}
              <div className={`absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 bg-white dark:bg-gray-900 ${
                item.status === 'ACCEPTED' ? 'border-emerald-500' : 'border-gray-400'
              }`} />

              <div className="space-y-1.5">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    {getTimelineDate(item.updatedAt || item.generatedAt)}
                  </span>
                  
                  <span className={`inline-flex px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider border ${getActionStyles(item.status)}`}>
                    {item.status}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-gray-900 dark:text-white leading-normal">
                  {item.title}
                </h4>
                
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-normal">
                  {item.description}
                </p>

                {/* Target profile preview if loaded */}
                {item.targetId && item.targetId.name && (
                  <span className="text-[9px] font-bold text-gray-400 dark:text-gray-550 block mt-1">
                    Target: {item.targetId.name} ({item.targetId.department || "Operations"})
                  </span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-xs text-gray-400 dark:text-gray-500 italic py-6 pl-2">
            No historical decisions logs created yet. Actions taken on active recommendations will compile here.
          </div>
        )}
      </div>
    </div>
  );
}
