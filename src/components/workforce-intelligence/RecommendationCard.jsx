"use client";

import React from "react";

export default function RecommendationCard({ recommendation, onAccept, onDismiss, processingId }) {
  const {
    _id,
    recommendationType,
    title,
    description,
    priority,
    confidenceScore,
    sourceSystems = [],
    targetId
  } = recommendation;

  const getPriorityStyles = (p) => {
    switch (p) {
      case "CRITICAL":
        return "text-rose-600 bg-rose-500/10 border-rose-500/20 dark:text-rose-400";
      case "HIGH":
        return "text-amber-600 bg-amber-500/10 border-amber-500/20 dark:text-amber-400";
      case "MEDIUM":
        return "text-indigo-650 bg-indigo-500/10 border-indigo-500/20 dark:text-indigo-400";
      default:
        return "text-teal-650 bg-teal-500/10 border-teal-500/20 dark:text-teal-400";
    }
  };

  const getTypeBadge = (t) => {
    switch (t) {
      case "PROMOTION":
        return "📈 Promotion";
      case "TRAINING":
        return "📚 Training";
      case "SUCCESSION":
        return "👑 Succession";
      case "WORKLOAD_SHIFT":
        return "⚖️ Workload Shift";
      case "MENTORSHIP":
        return "👥 Mentorship";
      case "RETENTION_RISK":
        return "🚨 Retention Risk";
      default:
        return "💡 General";
    }
  };

  const isProcessing = processingId === _id;

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-350 relative overflow-hidden group">
      {/* Visual top highlights */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-80" />

      <div className="space-y-4">
        {/* Meta Header */}
        <div className="flex justify-between items-start gap-3">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-md border border-gray-200 dark:border-gray-850 bg-gray-50/50 dark:bg-gray-950/40 text-gray-550 dark:text-gray-400">
              {getTypeBadge(recommendationType)}
            </span>
            <span className={`inline-flex px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-md border ${getPriorityStyles(priority)}`}>
              {priority}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[9px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest block">Confidence</span>
            <span className="text-xs font-black text-indigo-650 dark:text-indigo-400">{confidenceScore}%</span>
          </div>
        </div>

        {/* Title and details */}
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {title}
          </h4>
          <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed font-semibold">
            {description}
          </p>
        </div>

        {/* Target name if loaded */}
        {targetId && targetId.name && (
          <div className="p-3 bg-gray-50/40 dark:bg-gray-950/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center text-[10px] font-bold">
              {targetId.name.charAt(0)}
            </div>
            <div className="text-left flex flex-col">
              <span className="text-[10px] font-bold text-gray-850 dark:text-gray-300 leading-none">{targetId.name}</span>
              <span className="text-[8px] text-gray-450 dark:text-gray-500 mt-0.5 leading-none">{targetId.department || "General Operations"} • {targetId.team || "Default Team"}</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 space-y-4">
        {/* Source systems tracking list */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-gray-150/10 dark:border-gray-800/30 pt-4 text-left">
          <span className="text-[8px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block mr-1">Sources:</span>
          {sourceSystems.map((sys, idx) => (
            <span key={idx} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-850 text-gray-500 dark:text-gray-400 rounded-md text-[8px] font-bold border border-transparent dark:border-gray-800/40">
              {sys}
            </span>
          ))}
        </div>

        {/* Action button triggers */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onDismiss(_id)}
            disabled={isProcessing}
            className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-850 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:opacity-50 rounded-2xl font-bold text-xs transition-all cursor-pointer text-center"
          >
            Dismiss
          </button>
          <button
            onClick={() => onAccept(_id)}
            disabled={isProcessing}
            className="px-4 py-2.5 bg-blue-650 hover:bg-blue-700 disabled:opacity-50 text-white rounded-2xl font-bold text-xs shadow-sm hover:shadow-md transition-all cursor-pointer text-center"
          >
            {isProcessing ? "Processing..." : "Accept"}
          </button>
        </div>
      </div>
    </div>
  );
}
