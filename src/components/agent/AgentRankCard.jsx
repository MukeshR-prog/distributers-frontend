"use client";

import React from "react";

export default function AgentRankCard({ ranking = {}, completionRate = 0, loading = false }) {
  const getRankBadge = (rank) => {
    if (rank === 1) return { text: "🏆 Champion", color: "text-amber-500 bg-amber-50 dark:bg-amber-950/20 border-amber-200" };
    if (rank === 2) return { text: "🥈 Silver Leader", color: "text-gray-400 bg-gray-50 dark:bg-gray-950/20 border-gray-200" };
    if (rank === 3) return { text: "🥉 Bronze Expert", color: "text-amber-700 bg-amber-50 dark:bg-amber-950/20 border-amber-200" };
    return { text: "🌟 Queue Master", color: "text-blue-500 bg-blue-50 dark:bg-blue-950/20 border-blue-200" };
  };

  const getEncouragement = (rank, total) => {
    if (rank === 1) return "Outstanding! You are currently the top-performing agent in your division.";
    if (rank <= 3) return "Excellent work! You are in the top 3 performers. Keep it up!";
    if (rank <= Math.ceil(total / 2)) return "Great job! You are in the upper half of the team board.";
    return "Keep pushing! Processing more tasks will boost your ranking.";
  };

  const badge = getRankBadge(ranking.rank);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300">
      <div className="space-y-1">
        <h3 className="text-sm font-extrabold text-gray-800 dark:text-gray-200 uppercase tracking-wider flex items-center gap-2">
          <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
          Leaderboard Standing
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
          Your active efficiency ranking among division members.
        </p>
      </div>

      {loading ? (
        <div className="py-8 space-y-3">
          <div className="h-10 w-24 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-2xl mx-auto" />
          <div className="h-4 w-40 bg-gray-100 dark:bg-gray-800 animate-pulse rounded mx-auto" />
        </div>
      ) : (
        <div className="my-6 text-center space-y-4">
          <div className="inline-flex flex-col items-center justify-center">
            <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-500 to-blue-600 dark:from-indigo-400 dark:to-blue-500">
              #{ranking.rank || "-"}
            </span>
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider mt-1">
              Out of {ranking.totalAgents || 1} Agents
            </span>
          </div>

          <div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-black uppercase rounded-full border ${badge.color}`}>
              {badge.text}
            </span>
          </div>

          <div className="bg-gray-55/30 dark:bg-gray-950/40 p-4 rounded-2xl border border-gray-150 dark:border-gray-850">
            <div className="flex justify-between items-center text-xs font-semibold mb-1">
              <span className="text-gray-500 dark:text-gray-450">Completion Yield</span>
              <span className="text-gray-900 dark:text-white font-black">{completionRate}%</span>
            </div>
            {/* Progress bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-650 dark:bg-indigo-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${completionRate}%` }} 
              />
            </div>
          </div>
        </div>
      )}

      <p className="text-[11px] text-gray-550 dark:text-gray-400 leading-relaxed font-semibold italic text-center">
        {getEncouragement(ranking.rank, ranking.totalAgents)}
      </p>
    </div>
  );
}
