"use client";

import React from "react";

function DailyFocusPanel({ summaryData, loading }) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full animate-pulse text-left">
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/3 mb-3"></div>
        <div className="space-y-2 mt-4">
          <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-full"></div>
          <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-5/6"></div>
          <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-4/5"></div>
        </div>
      </div>
    );
  }

  const { summary = "No summary data calculated.", highlights = [], risks = [], focusObjectives = [] } = summaryData || {};

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full flex flex-col text-left">
      <div className="pb-3 border-b border-gray-150 dark:border-gray-850">
        <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Daily Operational Focus
        </h4>
        <p className="text-[10px] text-gray-500 font-bold">
          Daily operational summaries and goal highlights
        </p>
      </div>

      <div className="mt-4 flex-grow space-y-4">
        {/* Core Summary Paragraph */}
        <div className="p-3 bg-indigo-500/[0.02] dark:bg-indigo-500/[0.01] border border-indigo-500/10 rounded-2xl">
          <p className="text-xs font-semibold leading-relaxed text-gray-700 dark:text-gray-300">
            {summary}
          </p>
        </div>

        {/* Highlights & Warning Risks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Highlights */}
          <div className="space-y-2">
            <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-450 block pl-0.5">
              🏆 Highlights & Successes
            </span>
            <div className="space-y-1.5">
              {highlights.length === 0 ? (
                <span className="text-[10px] text-gray-400 font-semibold pl-0.5 block">No daily highlights logged.</span>
              ) : (
                highlights.map((item, idx) => (
                  <div key={idx} className="flex gap-2 items-start text-xs font-bold text-gray-600 dark:text-gray-400 pl-0.5">
                    <span className="text-emerald-500">✓</span>
                    <span>{item}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Risks */}
          <div className="space-y-2">
            <span className="text-[9px] font-black uppercase tracking-widest text-rose-600 dark:text-rose-450 block pl-0.5">
              ⚠️ Queue Warnings & Risks
            </span>
            <div className="space-y-1.5">
              {risks.length === 0 ? (
                <span className="text-[10px] text-gray-400 font-semibold pl-0.5 block">No immediate risks detected.</span>
              ) : (
                risks.map((item, idx) => (
                  <div key={idx} className="flex gap-2 items-start text-xs font-bold text-gray-600 dark:text-gray-400 pl-0.5">
                    <span className="text-rose-500">⚠</span>
                    <span>{item}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Focus Objectives */}
        <div className="pt-3 border-t border-gray-100 dark:border-gray-850">
          <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 block pl-0.5 mb-2">
            🎯 Target Objectives
          </span>
          <div className="flex flex-col gap-1.5">
            {focusObjectives.length === 0 ? (
              <span className="text-[10px] text-gray-400 font-semibold pl-0.5 block">No target focus items listed.</span>
            ) : (
              focusObjectives.map((obj, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-950/30 border border-gray-200/40 dark:border-gray-850 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0"></span>
                  <span>{obj}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DailyFocusPanel;
