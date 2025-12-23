"use client";

import React from "react";

export default function MilestoneTracker({ milestones = [], loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-96" />
    );
  }

  if (!milestones || milestones.length === 0) {
    return null;
  }

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "in-progress":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20 ring-2 ring-blue-500/20 animate-pulse";
      default:
        return "bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-550 border-gray-200/20 dark:border-gray-700/20";
    }
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm h-full">
      <div className="border-b border-gray-100 dark:border-gray-850 pb-4 mb-4">
        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
          Personalized Roadmap
        </span>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1">
          Weekly Milestones
        </h3>
      </div>

      <div className="relative mt-6 pl-4 border-l-2 border-gray-100 dark:border-gray-850 flex flex-col gap-6">
        {milestones.map((m, idx) => {
          const status = m.status || "upcoming";

          return (
            <div key={idx} className="relative text-left">
              {/* Timeline marker node dot */}
              <div className={`absolute -left-[23px] top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-white dark:bg-gray-950 transition-all duration-300 ${
                status === "completed" 
                  ? "border-emerald-500 bg-emerald-500 shadow-sm" 
                  : status === "in-progress" 
                  ? "border-blue-500 bg-blue-500 shadow-md ring-4 ring-blue-500/10 animate-pulse" 
                  : "border-gray-300 dark:border-gray-700"
              }`} />

              <div className="bg-gray-50/30 dark:bg-gray-850/20 rounded-2xl p-4 border border-gray-100/50 dark:border-gray-805/30 ml-2 hover:border-indigo-500/20 transition-all duration-200 group">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
                    Week {m.week} Goals
                  </h4>
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md border tracking-wider ${getStatusStyle(status)}`}>
                    {status === "in-progress" ? "In Progress" : status}
                  </span>
                </div>

                <ul className="flex flex-col gap-2">
                  {m.goals?.map((goal, goalIdx) => (
                    <li key={goalIdx} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-400 leading-snug">
                      <span className={`text-[10px] shrink-0 mt-0.5 ${
                        status === "completed" ? "text-emerald-500" : status === "in-progress" ? "text-blue-500" : "text-gray-400"
                      }`}>
                        {status === "completed" ? "✓" : "•"}
                      </span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
