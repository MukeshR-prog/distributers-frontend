"use client";

import React, { useMemo } from "react";

export default function RankingCard({ ranking = {}, score = 0, loading = false }) {
  const { globalRank = 0, teamRank = 0, departmentRank = 0, totalAgents = 0 } = ranking;

  // Determine badges dynamically
  const badges = useMemo(() => {
    const list = [];
    if (!loading) {
      if (departmentRank === 1) {
        list.push({ text: "Department Leader", color: "from-emerald-500 to-teal-600" });
      }
      if (globalRank > 0 && totalAgents > 0 && globalRank <= Math.ceil(totalAgents * 0.10)) {
        list.push({ text: "Top 10%", color: "from-purple-500 to-indigo-600" });
      }
      if (score > 90) {
        list.push({ text: "Top Performer", color: "from-amber-500 to-orange-500" });
      }
    }
    return list;
  }, [globalRank, departmentRank, totalAgents, score, loading]);

  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[220px] flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/3" />
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-2/3" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="h-12 bg-gray-200 dark:bg-gray-850 rounded-xl" />
          <div className="h-12 bg-gray-200 dark:bg-gray-850 rounded-xl" />
          <div className="h-12 bg-gray-200 dark:bg-gray-850 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest flex items-center gap-1.5 mb-3">
          <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          Workspace Rankings
        </h3>

        {/* Badges Container */}
        {badges.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {badges.map((badge, idx) => (
              <span
                key={idx}
                className={`px-2.5 py-1 text-[8px] font-black uppercase tracking-widest text-white bg-gradient-to-r ${badge.color} rounded-full shadow-sm`}
              >
                {badge.text}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Ranks Grid */}
      <div className="grid grid-cols-3 gap-4 pt-2">
        {/* Global Rank */}
        <div className="bg-gray-50/50 dark:bg-gray-950/40 border border-gray-105 dark:border-gray-850/50 rounded-2xl p-3 text-center transition-all hover:scale-[1.03]">
          <span className="text-[8px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Global</span>
          <span className="text-xl font-black text-blue-600 dark:text-blue-400 block mt-1">
            #{globalRank || "-"}
          </span>
          <span className="text-[8px] text-gray-400 dark:text-gray-500 font-semibold block mt-0.5">
            of {totalAgents}
          </span>
        </div>

        {/* Department Rank */}
        <div className="bg-gray-50/50 dark:bg-gray-950/40 border border-gray-105 dark:border-gray-850/50 rounded-2xl p-3 text-center transition-all hover:scale-[1.03]">
          <span className="text-[8px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Department</span>
          <span className="text-xl font-black text-emerald-600 dark:text-emerald-450 block mt-1">
            #{departmentRank || "-"}
          </span>
        </div>

        {/* Team Rank */}
        <div className="bg-gray-50/50 dark:bg-gray-950/40 border border-gray-105 dark:border-gray-850/50 rounded-2xl p-3 text-center transition-all hover:scale-[1.03]">
          <span className="text-[8px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider block">Team</span>
          <span className="text-xl font-black text-purple-600 dark:text-purple-400 block mt-1">
            #{teamRank || "-"}
          </span>
        </div>
      </div>
    </div>
  );
}
