"use client";

import React from "react";

export default function PromotionReadinessCard({ score = 0, level = "Emerging Talent", estimatedDate, loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-80" />
    );
  }

  // Radial progress calculations
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getLevelColor = (lvl) => {
    switch (lvl) {
      case "High Potential":
        return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
      case "Promotion Ready":
        return "text-blue-500 bg-blue-500/10 border-blue-500/20";
      case "Developing":
        return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      default:
        return "text-gray-500 bg-gray-500/10 border-gray-500/20";
    }
  };

  const getGaugeColor = (lvl) => {
    switch (lvl) {
      case "High Potential":
        return "stroke-emerald-500";
      case "Promotion Ready":
        return "stroke-blue-500";
      case "Developing":
        return "stroke-amber-500";
      default:
        return "stroke-indigo-500";
    }
  };

  const formattedDate = estimatedDate 
    ? new Date(estimatedDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : "TBD";

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full relative overflow-hidden group">
      {/* Background radial highlight */}
      <div className="absolute right-0 top-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 rounded-full blur-2xl transform translate-x-8 -translate-y-8 pointer-events-none" />

      <div>
        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
          Progression Score
        </span>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1 mb-6">
          Promotion Readiness
        </h3>

        {/* Circular gauge */}
        <div className="flex flex-col items-center justify-center my-4 relative">
          <svg className="w-36 h-36 transform -rotate-90">
            <circle
              cx="72"
              cy="72"
              r={radius}
              className="stroke-gray-100 dark:stroke-gray-800"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="72"
              cy="72"
              r={radius}
              className={`transition-all duration-1000 ease-out ${getGaugeColor(level)}`}
              strokeWidth="10"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              {score}%
            </span>
            <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-0.5">
              Readiness
            </span>
          </div>
        </div>

        {/* Status indicator info */}
        <div className="text-center mt-4">
          <span className={`inline-block text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${getLevelColor(level)}`}>
            {level}
          </span>
        </div>
      </div>

      {/* Forecast date footer */}
      <div className="mt-8 pt-4 border-t border-gray-150/15 dark:border-gray-800/30 flex items-center justify-between text-xs">
        <span className="text-gray-400 dark:text-gray-500 font-bold">Estimated Promotion Date:</span>
        <span className="text-gray-800 dark:text-gray-200 font-extrabold">{formattedDate}</span>
      </div>
    </div>
  );
}
