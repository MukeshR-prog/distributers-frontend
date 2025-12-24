"use client";

import React from "react";

export default function PromotionChecklist({ completed = [], pending = [], targetRole = "Professional Agent", loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-80" />
    );
  }

  const total = completed.length + pending.length;
  const percent = total > 0 ? Math.round((completed.length / total) * 100) : 0;

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm h-full flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
              Checklist
            </span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1">
              Promotion Prerequisites
            </h3>
          </div>
          <span className="text-[9px] font-black uppercase px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400 border border-indigo-200/10">
            Target: {targetRole}
          </span>
        </div>

        {/* Completion percentage bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center text-xs font-bold mb-1.5">
            <span className="text-gray-400 dark:text-gray-500">Prerequisites Met</span>
            <span className="text-indigo-600 dark:text-indigo-400">{percent}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Requirements listings */}
        <div className="space-y-4 text-left">
          {/* Completed checklist items */}
          {completed.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-450 pl-1">
                Completed ({completed.length})
              </h4>
              <ul className="space-y-2">
                {completed.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-600 dark:text-gray-400 leading-snug">
                    <span className="text-emerald-500 text-sm shrink-0 mt-0.5 font-bold">✓</span>
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Pending checklist items */}
          {pending.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-450 dark:text-gray-500 pl-1">
                Pending ({pending.length})
              </h4>
              <ul className="space-y-2">
                {pending.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-500 dark:text-gray-500 leading-snug">
                    <span className="text-gray-300 dark:text-gray-700 text-lg shrink-0 -mt-1 font-bold">•</span>
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {total === 0 && (
            <p className="text-xs text-gray-400 italic">No checklist requirements formulated.</p>
          )}
        </div>
      </div>

      {/* Checklist motivational footer */}
      <div className="mt-6 pt-4 border-t border-gray-150/15 dark:border-gray-800/30">
        <p className="text-xs text-gray-450 dark:text-gray-500 italic">
          💡 Clear all outstanding checklist items to trigger automatic career advancement.
        </p>
      </div>
    </div>
  );
}
