"use client";

import React from "react";

export default function TeamConnectivityMatrix({ data = {}, loading = false }) {
  const { departments = [], matrix = [] } = data;

  // Resolve weight from source to target
  const getWeight = (src, tgt) => {
    const record = matrix.find(m => m.source === src && m.target === tgt);
    return record ? record.weight : 0;
  };

  // Color intensity styling based on collaboration weight
  const getHeatmapColor = (weight) => {
    if (weight === 0) return "bg-gray-100/50 dark:bg-gray-800/20 text-gray-400";
    if (weight < 20) return "bg-indigo-500/10 dark:bg-indigo-500/5 text-indigo-400";
    if (weight < 40) return "bg-indigo-500/20 dark:bg-indigo-500/10 text-indigo-500";
    if (weight < 65) return "bg-indigo-500/40 dark:bg-indigo-500/25 text-indigo-650 dark:text-indigo-300";
    if (weight < 85) return "bg-indigo-600/75 dark:bg-indigo-500/55 text-white";
    return "bg-indigo-700 dark:bg-indigo-600 text-white";
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="border-b border-gray-150/10 dark:border-gray-800/30 pb-4 mb-6">
          <h3 className="text-sm font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400">
            Team-to-Team Connectivity Matrix
          </h3>
          <p className="text-xs text-gray-555 dark:text-gray-400 mt-1 leading-snug font-semibold">
            Heatmap auditing communications, co-mentorships, and knowledge flows between departments.
          </p>
        </div>

        {loading ? (
          <div className="h-64 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl animate-pulse flex items-center justify-center font-black text-gray-400 text-xs uppercase tracking-widest">
            Loading connectivity scores...
          </div>
        ) : departments.length === 0 ? (
          <div className="py-12 text-center text-gray-400 dark:text-gray-500 uppercase tracking-widest font-black text-xs">
            No connectivity matrix data found
          </div>
        ) : (
          <div className="space-y-6">
            {/* Heatmap Matrix Table container */}
            <div className="overflow-x-auto">
              <div className="min-w-[600px] p-2">
                <table className="w-full table-fixed border-separate border-spacing-2">
                  <thead>
                    <tr>
                      {/* Left header column blank placeholder */}
                      <th className="w-28 text-left text-[9px] font-black uppercase text-gray-400 tracking-wider">
                        Source / Target
                      </th>
                      {departments.map((d) => (
                        <th key={d} className="text-center text-[8px] font-black uppercase text-gray-400 tracking-wider truncate px-1" title={d}>
                          {d.split(" ")[0]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {departments.map((d1) => (
                      <tr key={d1}>
                        <td className="text-left text-[9px] font-black text-gray-500 dark:text-gray-400 truncate pr-2 uppercase" title={d1}>
                          {d1}
                        </td>
                        {departments.map((d2) => {
                          const w = getWeight(d1, d2);
                          return (
                            <td key={d2} className="text-center">
                              <div
                                className={`h-11 rounded-xl flex items-center justify-center font-black text-xs shadow-sm transition-all hover:scale-105 select-none relative group cursor-help ${getHeatmapColor(w)}`}
                              >
                                {w}%
                                {/* Hover tooltip details */}
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-2.5 bg-gray-950 text-white dark:bg-white dark:text-gray-950 text-[10px] font-bold rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20 text-center leading-normal">
                                  {d1} ➔ {d2}
                                  <span className="block text-[11px] font-black text-indigo-400 dark:text-indigo-650 mt-1">
                                    {w}% Connection Strength
                                  </span>
                                </div>
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Legend color scale indicator */}
            <div className="pt-4 border-t border-gray-150/10 dark:border-gray-800/30 flex items-center justify-center gap-3">
              <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">Low Synergy</span>
              <div className="flex gap-1">
                <div className="w-4 h-4 rounded bg-indigo-500/10 dark:bg-indigo-500/5" />
                <div className="w-4 h-4 rounded bg-indigo-500/20 dark:bg-indigo-500/10" />
                <div className="w-4 h-4 rounded bg-indigo-500/40 dark:bg-indigo-500/25" />
                <div className="w-4 h-4 rounded bg-indigo-600/75 dark:bg-indigo-500/55" />
                <div className="w-4 h-4 rounded bg-indigo-700 dark:bg-indigo-600" />
              </div>
              <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">High Synergy</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
