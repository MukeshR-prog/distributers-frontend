"use client";

import React from "react";

export default function CapacityHeatmap({ utilizationMetrics }) {
  const getCategoryBadgeColor = (cat) => {
    switch (cat) {
      case "Overloaded":
        return "bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-450 border-rose-500/30 animate-pulse";
      case "Underutilized":
        return "bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/30";
      case "Top Performing":
        return "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30";
      default:
        return "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-500/10";
    }
  };

  const list = utilizationMetrics || [];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
        <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          Team Capacity Benchmarking
        </h2>
        <p className="text-[10px] text-gray-400 dark:text-gray-555 font-bold uppercase tracking-widest mt-0.5">
          Comparative utilization benchmarking against department and organization averages
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.length === 0 ? (
          <div className="col-span-full h-32 flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-widest border border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
            No benchmarking metrics loaded
          </div>
        ) : (
          list.map((item, idx) => (
            <div
              key={idx}
              className="bg-gray-50/20 dark:bg-gray-950/10 border border-gray-100 dark:border-gray-850 rounded-xl p-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xs font-black text-gray-900 dark:text-white truncate max-w-[150px]" title={item.teamName}>
                      {item.teamName}
                    </h3>
                    <span className="text-[9px] text-gray-405 dark:text-gray-500 font-bold block uppercase mt-0.5">
                      🏢 {item.departmentName}
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded border text-[8px] font-extrabold uppercase tracking-wider ${getCategoryBadgeColor(item.category)}`}>
                    {item.category}
                  </span>
                </div>

                {/* Micro benchmarks data */}
                <div className="space-y-2 border-t border-gray-100 dark:border-gray-850/80 pt-3">
                  <div className="flex items-center justify-between text-xxs font-semibold">
                    <span className="text-gray-400">Team Utilization</span>
                    <span className="text-gray-850 dark:text-gray-150">{item.utilization}%</span>
                  </div>
                  <div className="flex items-center justify-between text-xxs font-semibold">
                    <span className="text-gray-400">Department Avg</span>
                    <span className="text-gray-850 dark:text-gray-150">{item.departmentAverage}%</span>
                  </div>
                  <div className="flex items-center justify-between text-xxs font-semibold">
                    <span className="text-gray-400">Organization Avg</span>
                    <span className="text-gray-850 dark:text-gray-150">{item.organizationAverage}%</span>
                  </div>
                  <div className="flex items-center justify-between text-xxs font-semibold">
                    <span className="text-gray-400">Active Agents</span>
                    <span className="text-gray-850 dark:text-gray-155">{item.activeAgents}</span>
                  </div>
                  <div className="flex items-center justify-between text-xxs font-semibold">
                    <span className="text-gray-400">Team SLA</span>
                    <span className="text-gray-850 dark:text-gray-155">{item.sla}%</span>
                  </div>
                </div>
              </div>

              {/* Progress bar comparison */}
              <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-850/80">
                <div className="flex items-center justify-between text-[8px] font-black uppercase text-gray-400 mb-1.5">
                  <span>Capacity Loading</span>
                  <span>{item.activeTasks} tasks</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <div 
                    style={{ width: `${Math.min(100, item.utilization)}%` }} 
                    className={`h-full rounded-full ${
                      item.utilization > 85 
                        ? "bg-rose-500" 
                        : item.utilization < 50 
                        ? "bg-blue-500" 
                        : "bg-emerald-500"
                    }`}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
