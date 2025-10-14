"use client";

import React from "react";

/**
 * LeaderboardTable Component
 * Lists agents by completion rate descending with trophy indicators for the top three.
 */
export default function LeaderboardTable({ data = [], loading = false }) {
  if (loading) {
    return (
      <div className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden bg-white dark:bg-gray-900 shadow-sm animate-pulse">
        <div className="h-12 bg-gray-55 dark:bg-gray-800/30"></div>
        <div className="divide-y divide-gray-105 dark:divide-gray-850">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-white dark:bg-gray-900"></div>
          ))}
        </div>
      </div>
    );
  }

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return <span className="text-xl inline-block transform hover:scale-125 transition-transform duration-200" title="First Place">🥇</span>;
      case 2:
        return <span className="text-xl inline-block transform hover:scale-125 transition-transform duration-200" title="Second Place">🥈</span>;
      case 3:
        return <span className="text-xl inline-block transform hover:scale-125 transition-transform duration-200" title="Third Place">🥉</span>;
      default:
        return (
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-850 text-xs font-bold text-gray-500 dark:text-gray-400">
            {rank}
          </span>
        );
    }
  };

  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden bg-white dark:bg-gray-900 shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 border-collapse">
          <thead className="bg-gray-50/50 dark:bg-gray-800/30">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-20">Rank</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Agent Name</th>
              <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Completed</th>
              <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Assigned</th>
              <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-36">Completion %</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-105 dark:divide-gray-800/50">
            {data.length > 0 ? (
              data.map((row, index) => {
                const rank = index + 1;
                return (
                  <tr
                    key={row.agentId || index}
                    className="hover:bg-gray-50/40 dark:hover:bg-gray-800/20 odd:bg-white dark:odd:bg-gray-900 even:bg-gray-50/10 dark:even:bg-gray-800/5 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap align-middle">
                      {getRankBadge(rank)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap align-middle">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-900 dark:text-white">{row.name}</span>
                        <span className="text-xs text-gray-450 dark:text-gray-500 font-medium">{row.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-bold text-green-600 dark:text-green-400 align-middle">
                      {row.completedTasks}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-semibold text-gray-900 dark:text-gray-100 align-middle">
                      {row.assignedTasks}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-black text-blue-600 dark:text-blue-400 align-middle">
                      {row.completionRate}%
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-sm text-gray-400 dark:text-gray-500 font-medium">
                  No performance metrics found for this period.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
