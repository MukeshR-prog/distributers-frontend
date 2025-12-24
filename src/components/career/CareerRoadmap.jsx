"use client";

import React from "react";

export default function CareerRoadmap({ weeklyPlan = [], certifications = [], skills = [], loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-80" />
    );
  }

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm h-full flex flex-col justify-between">
      <div>
        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
          Career Pathways
        </span>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1 mb-6">
          Development Roadmap
        </h3>

        {/* Weekly Improvement plan timeline */}
        <div className="relative border-l-2 border-gray-100 dark:border-gray-800 pl-4 space-y-5 mb-6 text-left">
          {weeklyPlan.map((step, idx) => (
            <div key={idx} className="relative">
              {/* timeline node dot */}
              <div className="absolute -left-[22px] top-1 w-3 h-3 rounded-full border-2 border-indigo-500 bg-white dark:bg-gray-950" />
              <div className="text-xs">
                <span className="font-black text-indigo-550 dark:text-indigo-400 uppercase tracking-widest block text-[9px]">
                  Week {step.week}
                </span>
                <p className="text-gray-700 dark:text-gray-300 font-semibold mt-0.5 leading-snug">
                  {step.action}
                </p>
              </div>
            </div>
          ))}
          {(!weeklyPlan || weeklyPlan.length === 0) && (
            <p className="text-xs text-gray-400 italic">No roadmap items generated.</p>
          )}
        </div>
      </div>

      {/* Suggested Skills & Courses */}
      <div className="border-t border-gray-150/15 dark:border-gray-800/30 pt-4 space-y-4">
        {skills.length > 0 && (
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">
              Target Skills
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-bold bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded-full"
                >
                  🎯 {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">
              Recommended Certification Paths
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {certifications.map((cert, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-gray-700/50 px-2.5 py-0.5 rounded-full"
                >
                  📚 {cert}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
