"use client";

import React from "react";

export default function NetworkHealthCard({ data, loading = false }) {
  const safeData = data || {};
  const {
    collaborationScore = 80,
    engagementScore = 75,
    knowledgeFlowScore = 85,
    influenceScore = 80 // mapped to Network Health overall average
  } = safeData;

  const metrics = [
    { label: "Collaboration Index", value: collaborationScore, color: "stroke-blue-600 dark:stroke-blue-500", text: "text-blue-600 dark:text-blue-400" },
    { label: "Engagement Rate", value: engagementScore, color: "stroke-emerald-600 dark:stroke-emerald-500", text: "text-emerald-600 dark:text-emerald-400" },
    { label: "Knowledge Flow", value: knowledgeFlowScore, color: "stroke-teal-650 dark:stroke-teal-500", text: "text-teal-600 dark:text-teal-400" }
  ];

  const strokeDash = (percentage) => {
    const radius = 32;
    const circumference = 2 * Math.PI * radius;
    return (percentage / 100) * circumference;
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="border-b border-gray-150/10 dark:border-gray-800/30 pb-4 mb-6">
          <h3 className="text-sm font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400">
            Network Health & Synergy Index
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-snug">
            Calculated health score auditing organizational communication density and shared knowledge flows.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-around gap-6 mb-6">
          {/* Main Network Health Circle Gauge */}
          <div className="relative flex flex-col items-center justify-center">
            <svg className="w-36 h-36 transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="56"
                className="stroke-gray-100 dark:stroke-gray-800 fill-none"
                strokeWidth="10"
              />
              <circle
                cx="72"
                cy="72"
                r="56"
                className="stroke-indigo-600 dark:stroke-indigo-500 fill-none transition-all duration-1000 ease-out"
                strokeWidth="10"
                strokeDasharray={2 * Math.PI * 56}
                strokeDashoffset={2 * Math.PI * 56 * (1 - (loading ? 0 : influenceScore) / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-3xl font-black text-gray-900 dark:text-white block tracking-tight">
                {loading ? "..." : `${influenceScore}%`}
              </span>
              <span className="text-[9px] font-black uppercase text-indigo-500 tracking-wider">
                Overall Health
              </span>
            </div>
          </div>

          {/* Sub-Metrics Columns */}
          <div className="flex flex-col gap-4 w-full sm:w-auto">
            {metrics.map((m) => (
              <div key={m.label} className="p-3 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl flex items-center justify-between gap-4">
                <div>
                  <span className="text-[9px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">{m.label}</span>
                  <span className={`text-base font-black ${m.text} mt-0.5 block`}>{loading ? "..." : `${m.value}%`}</span>
                </div>
                <div className="relative flex items-center justify-center">
                  <svg className="w-12 h-12 transform -rotate-90">
                    <circle cx="24" cy="24" r="16" className="stroke-gray-100 dark:stroke-gray-800 fill-none" strokeWidth="3" />
                    <circle cx="24" cy="24" r="16" className={`${m.color} fill-none transition-all duration-1000`} strokeWidth="3" strokeDasharray={2 * Math.PI * 16} strokeDashoffset={2 * Math.PI * 16 * (1 - (loading ? 0 : m.value) / 100)} strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
