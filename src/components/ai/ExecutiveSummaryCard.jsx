"use client";

import React from "react";
import RecommendationList from "./RecommendationList";

export default function ExecutiveSummaryCard({ data, loading, error }) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 space-y-4 animate-pulse">
        <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-1/4"></div>
        <div className="h-20 bg-gray-250 dark:bg-gray-850 rounded"></div>
        <div className="h-20 bg-gray-200 dark:bg-gray-800 rounded"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-rose-50/50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/30 text-rose-800 dark:text-rose-400 p-6 rounded-2xl text-center font-bold text-xs">
        {error || "Failed to load executive summary."}
      </div>
    );
  }

  const { confidence, summary, reasoning, recommendations, source, cachedMinutesAgo } = data;

  const getConfidenceLevel = (score) => {
    if (score >= 80) return { label: "High Confidence", style: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50" };
    if (score >= 50) return { label: "Medium Confidence", style: "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-450 border-amber-200 dark:border-amber-900/50" };
    return { label: "Low Confidence", style: "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-450 border-rose-200 dark:border-rose-900/50" };
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800 gap-4 mb-6">
        <div>
          <h3 className="text-lg font-black text-gray-900 dark:text-white tracking-tight">Executive Strategic Briefing</h3>
          <p className="text-xs text-gray-550 dark:text-gray-400">Weekly strategic distribution summary and risk assessments.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {source === "ai" ? (
            <span className="px-2.5 py-0.5 text-xxs font-black bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50 rounded-full">
              ✨ AI Generated
            </span>
          ) : (
            <span className="px-2.5 py-0.5 text-xxs font-black bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-full">
              ⚙️ Rule-Based Fallback
            </span>
          )}

          <span className={`px-2.5 py-0.5 text-xxs font-black border rounded-full ${getConfidenceLevel(confidence).style}`}>
            {getConfidenceLevel(confidence).label} ({confidence}% Score)
          </span>

          <span className="text-[10px] font-bold text-gray-400 dark:text-gray-550 bg-gray-50 dark:bg-gray-850 px-2.5 py-0.5 border border-gray-150 dark:border-gray-800 rounded-full">
            {cachedMinutesAgo > 0 ? `Cached ${cachedMinutesAgo}m ago` : "Generated just now"}
          </span>
        </div>
      </div>

      {/* Strategic Summary Content */}
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-indigo-50/50 to-purple-50/30 dark:from-indigo-950/10 dark:to-purple-950/5 p-5 rounded-xl border border-indigo-100/30 dark:border-indigo-900/30">
          <span className="text-xxs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block mb-2">Weekly Enterprise Overview</span>
          <p className="text-xs font-semibold text-gray-900 dark:text-white leading-relaxed whitespace-pre-wrap">
            {summary}
          </p>
        </div>

        <div className="bg-gray-50/50 dark:bg-gray-850/20 p-5 rounded-xl border border-gray-150/50 dark:border-gray-800/40">
          <span className="text-xxs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-widest block mb-2">Key Risk Assessment & Insights</span>
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
            {reasoning}
          </p>
        </div>

        {/* Strategic Recommendations */}
        <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
          <h4 className="text-sm font-bold text-gray-950 dark:text-white mb-4">Strategic Process Recommendations</h4>
          <RecommendationList recommendations={recommendations} />
        </div>
      </div>
    </div>
  );
}
