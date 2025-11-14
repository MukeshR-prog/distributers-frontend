"use client";

import React from "react";

export default function BusinessHealthScore({ health }) {
  const score = health?.score !== undefined ? health.score : 100;
  const category = health?.category || "Excellent";
  const trend = health?.trend || "Stable";

  // Gauge colors based on category
  const categoryConfig = {
    Excellent: {
      color: "text-emerald-500",
      stroke: "stroke-emerald-500",
      bg: "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30",
      desc: "System operations are performing at optimal peak capacity with strong SLA compliance and minimal risk indices."
    },
    Good: {
      color: "text-blue-500",
      stroke: "stroke-blue-500",
      bg: "bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-900/30",
      desc: "Healthy operations overall. Minor queue delays exist but SLA targets are well maintained."
    },
    "Needs Attention": {
      color: "text-amber-500",
      stroke: "stroke-amber-500",
      bg: "bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/30",
      desc: "Warning indicators are active. Impending SLA violations and agent capacity limits require review."
    },
    Critical: {
      color: "text-rose-500",
      stroke: "stroke-rose-500",
      bg: "bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400 border-rose-100 dark:border-rose-900/30",
      desc: "Urgent administrative action required. SLA breach volumes have spiked or multiple agents are heavily overloaded."
    }
  };

  const config = categoryConfig[category] || categoryConfig.Good;

  // Circular progress calculations
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  // Speedometer style uses a semi-circle or full circle. Let's do a clean full circle for smooth radial look.
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center h-full justify-between">
      <div className="w-full text-left">
        <h4 className="text-sm font-bold text-gray-850 dark:text-gray-200 mb-1">
          Business Health Score
        </h4>
        <p className="text-xxs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider">
          Consolidated Health Indicator
        </p>
      </div>

      {/* Visual Radial Dial */}
      <div className="relative flex items-center justify-center my-6">
        <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 140 140">
          {/* Background circle */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            className="stroke-gray-100 dark:stroke-gray-800"
            strokeWidth="10"
            fill="transparent"
          />
          {/* Active progress arc */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            className={`transition-all duration-500 ease-out ${config.stroke}`}
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        {/* Central Text Score */}
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter">
            {score}
          </span>
          <span className="text-[10px] font-extrabold uppercase text-gray-400 dark:text-gray-500 tracking-widest mt-0.5">
            Health Index
          </span>
        </div>
      </div>

      {/* Category and Trend summary */}
      <div className="w-full space-y-3.5 mt-2">
        <div className="flex items-center justify-center gap-3">
          <span className={`px-3 py-1 text-xs font-black rounded-xl border uppercase tracking-wider ${config.bg}`}>
            {category}
          </span>

          <span className="text-xs font-bold text-gray-650 dark:text-gray-300 flex items-center gap-1 bg-gray-50 dark:bg-gray-850 border border-gray-150 dark:border-gray-800 px-3 py-1 rounded-xl">
            Trend: 
            <span className={trend === "Up" ? "text-emerald-500" : trend === "Down" ? "text-rose-500" : "text-gray-500"}>
              {trend === "Up" ? "↑ Rising" : trend === "Down" ? "↓ Declining" : "→ Stable"}
            </span>
          </span>
        </div>

        <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed font-semibold">
          {config.desc}
        </p>
      </div>
    </div>
  );
}
