"use client";

import React from "react";
import AnalyticsSkeleton from "./AnalyticsSkeleton";

/**
 * ProductivityScoreCard Component.
 * Displays final consolidated Productivity Score, Grade (with custom themes),
 * descriptive statuses, and a details progress slider.
 */
export default function ProductivityScoreCard({ score = 0, grade = "D", loading = false }) {
  if (loading) {
    return <AnalyticsSkeleton type="score" />;
  }

  // Determine styling features based on alphabetical grade values
  const getGradeTheme = (g) => {
    const gradeUpper = (g || "D").toUpperCase();
    switch (gradeUpper) {
      case "A+":
        return {
          gradient: "from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700",
          textColor: "text-emerald-600 dark:text-emerald-450",
          status: "Top Performer",
          description: "Exceptional operational performance and SLA compliance.",
          badgeBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 border-emerald-500/20"
        };
      case "A":
        return {
          gradient: "from-green-500 to-emerald-600 dark:from-green-600 dark:to-emerald-700",
          textColor: "text-green-600 dark:text-green-455",
          status: "Strong Performer",
          description: "High execution rate and consistent timely resolutions.",
          badgeBg: "bg-green-500/10 text-green-650 dark:text-green-400 border-green-500/20"
        };
      case "B":
        return {
          gradient: "from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700",
          textColor: "text-blue-600 dark:text-blue-450",
          status: "Steady Performer",
          description: "Solid contribution matching general targets.",
          badgeBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
        };
      case "C":
        return {
          gradient: "from-amber-550 to-orange-600 dark:from-amber-600 dark:to-orange-700",
          textColor: "text-amber-600 dark:text-amber-455",
          status: "Average Performer",
          description: "Approaching operational targets with minor bottlenecks.",
          badgeBg: "bg-amber-500/10 text-amber-605 dark:text-amber-400 border-amber-500/20"
        };
      default:
        return {
          gradient: "from-red-500 to-rose-600 dark:from-red-650 dark:to-rose-750",
          textColor: "text-red-600 dark:text-red-450",
          status: "Needs Review",
          description: "Targeted support is advised to resolve open work items.",
          badgeBg: "bg-red-500/10 text-red-600 dark:text-red-450 border-red-500/20"
        };
    }
  };

  const theme = getGradeTheme(grade);

  return (
    <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-350 relative overflow-hidden flex flex-col justify-between h-full group">
      {/* Background gradient layout glow */}
      <div className="absolute right-0 top-0 -mt-10 -mr-10 w-32 h-32 bg-green-500/5 dark:bg-green-500/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

      <div>
        <div className="flex justify-between items-start">
          <div className="space-y-1 flex-1">
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">
              Productivity Score
            </span>
            <span className="text-4xl font-black text-gray-900 dark:text-white block mt-2 tracking-tight">
              {score}%
            </span>
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <div className={`px-4 py-2 rounded-2xl bg-gradient-to-br ${theme.gradient} text-white shadow-md font-black text-xl tracking-wider hover:scale-105 transition-transform duration-200`}>
              Grade {grade}
            </div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase tracking-wider ${theme.badgeBg}`}>
              {theme.status}
            </span>
          </div>
        </div>

        {/* Brief Performance Rating Summary */}
        <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold mt-4 line-clamp-2">
          {theme.description}
        </p>
      </div>

      {/* Progress tracker slider bar */}
      <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-850">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            Consolidated Progress
          </span>
          <span className={`text-xs font-black ${theme.textColor}`}>
            {score}%
          </span>
        </div>
        <div className="w-full bg-gray-100 dark:bg-gray-850 h-3 rounded-full overflow-hidden shadow-inner">
          <div
            className={`bg-gradient-to-r ${theme.gradient} h-full rounded-full transition-all duration-700 ease-out`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    </div>
  );
}
