"use client";

import React from "react";

export default function SimulationHistoryTable({ history = [], loading = false, onClearHistory }) {
  const getAssumptionsText = (assumptions = {}) => {
    const parts = [];
    if (assumptions.addedAgents > 0) parts.push(`Hire: +${assumptions.addedAgents}`);
    if (assumptions.removedAgents > 0) parts.push(`Release: -${assumptions.removedAgents}`);
    if (assumptions.automationIncreasePct > 0) parts.push(`Auto: +${assumptions.automationIncreasePct}%`);
    if (assumptions.reassignedTasksCount > 0) parts.push(`Shift: ${assumptions.reassignedTasksCount} tasks`);
    if (assumptions.expandedTeamAgents > 0) {
      parts.push(`Team "${assumptions.expandedTeamName || "New Team"}": +${assumptions.expandedTeamAgents} agents`);
    }
    return parts.join(", ") || "No changes";
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-150/10 dark:border-gray-800/30 pb-4 mb-6">
        <div>
          <h3 className="text-sm font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400">
            Simulation Run History
          </h3>
          <p className="text-xs text-gray-550 dark:text-gray-400 mt-1 leading-snug font-semibold">
            Previous customized operations plans and calculated Digital Twin forecasts.
          </p>
        </div>
        {history.length > 0 && (
          <button
            onClick={onClearHistory}
            className="px-4 py-2 border border-rose-500/35 hover:bg-rose-550/10 text-rose-600 dark:text-rose-455 rounded-xl font-bold text-xs transition-all cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            Clear History Logs
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-gray-150/10 dark:border-gray-800/40 text-[10px] font-black uppercase text-gray-400 tracking-wider">
              <th className="pb-3 pr-4">Timestamp</th>
              <th className="pb-3 px-4">Scenario Title</th>
              <th className="pb-3 px-4">Type</th>
              <th className="pb-3 px-4">Assumptions & Changes</th>
              <th className="pb-3 px-4">Health Forecast</th>
              <th className="pb-3 px-4">Cost Delta</th>
              <th className="pb-3 pl-4 text-right">Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-150/10 dark:divide-gray-800/30 font-semibold text-gray-700 dark:text-gray-200">
            {loading ? (
              <tr>
                <td colSpan="7" className="py-8 text-center text-gray-400 dark:text-gray-500 animate-pulse uppercase tracking-widest font-black">
                  Loading simulation logs...
                </td>
              </tr>
            ) : history.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-8 text-center text-gray-400 dark:text-gray-500 uppercase tracking-widest font-black">
                  No customized simulation scenarios run yet
                </td>
              </tr>
            ) : (
              history.map((item) => {
                const costSaving = item.costImpact <= 0;
                const costText = costSaving ? `-$${Math.abs(item.costImpact).toLocaleString()}` : `+$${Math.abs(item.costImpact).toLocaleString()}`;
                return (
                  <tr key={item._id} className="hover:bg-gray-50/20 dark:hover:bg-gray-850/10 transition-colors">
                    <td className="py-4 pr-4 text-gray-400 dark:text-gray-500 font-bold whitespace-nowrap">
                      {new Date(item.generatedAt || item.createdAt).toLocaleString()}
                    </td>
                    <td className="py-4 px-4 font-bold text-gray-900 dark:text-white">
                      {item.scenarioName}
                      <span className="block text-[9px] font-medium text-gray-400 mt-0.5">
                        by {item.createdBy?.name || "System Admin"}
                      </span>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400 border border-indigo-150/40 dark:border-indigo-800/35">
                        {item.scenarioType}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-500 dark:text-gray-450 font-medium">
                      {getAssumptionsText(item.assumptions)}
                    </td>
                    <td className="py-4 px-4 font-black text-gray-900 dark:text-white">
                      {item.predictedMetrics?.operationalHealth}%
                    </td>
                    <td className={`py-4 px-4 font-black ${costSaving ? "text-emerald-600 dark:text-emerald-455" : "text-rose-600 dark:text-rose-455"}`}>
                      {costText}
                    </td>
                    <td className="py-4 pl-4 text-right">
                      <span className="inline-flex items-center justify-center font-black text-xs text-indigo-650 dark:text-indigo-400 bg-indigo-500/10 rounded-lg px-2 py-1 min-w-[36px]">
                        {item.recommendationScore}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
