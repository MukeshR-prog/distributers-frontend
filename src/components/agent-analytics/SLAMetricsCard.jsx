"use client";

import React from "react";

export default function SLAMetricsCard({ compliance = 100, onTime = 0, late = 0, loading = false }) {
  const getStatusLight = (val) => {
    if (val >= 90) return { bg: "bg-emerald-500", text: "Healthy SLA Status" };
    if (val >= 75) return { bg: "bg-amber-500", text: "Warning SLA Status" };
    return { bg: "bg-rose-500", text: "Critical SLA Action Required" };
  };

  const statusLight = getStatusLight(compliance);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-350 relative overflow-hidden flex flex-col justify-between h-full group">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 -mt-8 -mr-8 w-28 h-28 bg-emerald-500/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">SLA Compliance</span>
          <span className="text-3xl font-black text-gray-900 dark:text-white transition-all">
            {loading ? "..." : `${compliance}%`}
          </span>
        </div>
        
        {/* Status Light indicator */}
        {!loading && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 dark:bg-gray-950 rounded-xl border border-gray-150 dark:border-gray-850">
            <span className={`w-2.5 h-2.5 rounded-full ${statusLight.bg} animate-pulse`} />
            <span className="text-[9px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              {statusLight.text}
            </span>
          </div>
        )}
      </div>

      {/* SLA compliance bar */}
      <div className="my-6">
        <div className="w-full bg-gray-100 dark:bg-gray-850 h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-emerald-500 dark:bg-emerald-450 h-full rounded-full transition-all duration-500" 
            style={{ width: loading ? "0%" : `${compliance}%` }} 
          />
        </div>
      </div>

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-850 pt-4">
        <div>
          <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">On-Time Tasks</span>
          <span className="text-xs font-black text-emerald-600 dark:text-emerald-455 block mt-0.5">
            {loading ? "..." : `${onTime} completed`}
          </span>
        </div>
        <div>
          <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Late Tasks</span>
          <span className={`text-xs font-black block mt-0.5 ${late > 0 ? "text-rose-600 dark:text-rose-450" : "text-gray-400 dark:text-gray-650"}`}>
            {loading ? "..." : `${late} exceeded`}
          </span>
        </div>
      </div>
    </div>
  );
}
