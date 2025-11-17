"use client";

import React from "react";

export default function WarRoomActionCenter({ actions }) {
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

  const getSourceBadge = (src) => {
    return (
      <span className="text-[9px] font-bold text-indigo-650 dark:text-indigo-400 bg-indigo-55/60 dark:bg-indigo-950/30 px-2 py-0.5 rounded border border-indigo-500/10 uppercase">
        {src}
      </span>
    );
  };

  const list = actions || [];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col h-[400px]">
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-850 pb-3 mb-4 flex-shrink-0">
        <div>
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
            War Room Action Center
          </h3>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-0.5">
            Operational recommendations sorted by priority
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3.5 pr-2 custom-scrollbar">
        {list.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
            All system processes fully balanced
          </div>
        ) : (
          list.map((item, i) => (
            <div
              key={i}
              className="p-3.5 border border-gray-100 dark:border-gray-850 bg-gray-50/20 dark:bg-gray-950/10 rounded-xl flex flex-col gap-2 transition-all duration-300 hover:border-indigo-500/20"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {getPriorityBadge(item.priority)}
                  {getSourceBadge(item.source)}
                </div>
              </div>

              <p className="text-xs font-bold text-gray-850 dark:text-gray-150 leading-normal">
                {item.action}
              </p>

              {item.supportingMetric && (
                <div className="text-[10px] text-gray-400 dark:text-gray-500 font-medium flex items-center gap-1">
                  <span className="font-extrabold uppercase text-[9px] text-gray-450 dark:text-gray-450">Metrics:</span>
                  <span className="break-all">{item.supportingMetric}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
