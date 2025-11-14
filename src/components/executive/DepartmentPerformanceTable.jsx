"use client";

import React from "react";

export default function DepartmentPerformanceTable({ departments, loading }) {
  const getRiskBadge = (risk) => {
    switch (risk) {
      case "Critical":
        return "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 border-rose-200 dark:border-rose-900/50";
      case "High":
        return "bg-amber-50 text-amber-700 dark:bg-amber-955/30 dark:text-amber-450 border-amber-250 dark:border-amber-900/50";
      case "Medium":
        return "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 border-blue-200 dark:border-blue-900/50";
      default:
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50";
    }
  };

  const getTrendIcon = (trend) => {
    if (trend === "Up") {
      return (
        <span className="inline-flex items-center text-emerald-600 dark:text-emerald-400 font-extrabold gap-0.5">
          ↑ Up
        </span>
      );
    }
    if (trend === "Down") {
      return (
        <span className="inline-flex items-center text-rose-600 dark:text-rose-450 font-extrabold gap-0.5">
          ↓ Down
        </span>
      );
    }
    return (
      <span className="inline-flex items-center text-gray-500 dark:text-gray-500 font-bold">
        → Stable
      </span>
    );
  };

  if (loading && (!departments || departments.length === 0)) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center shadow-sm animate-pulse space-y-4">
        <div className="h-6 w-1/3 bg-gray-200 dark:bg-gray-800 rounded mx-auto"></div>
        <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-800 rounded mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
          <thead className="bg-gray-50 dark:bg-gray-950/40">
            <tr>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Department
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Team
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Performance Score
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                SLA Compliance
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Risk Status
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Trend
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {departments && departments.map((dept, index) => (
              <tr key={index} className="hover:bg-gray-50/50 dark:hover:bg-gray-950/20 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-xs font-bold text-gray-950 dark:text-white">
                    {dept.department}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-700 dark:text-gray-300 font-bold">
                  {dept.team}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className="w-12 bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden flex-shrink-0">
                      <div
                        className="bg-blue-600 h-full rounded-full"
                        style={{ width: `${dept.performanceScore}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{dept.performanceScore}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-650 dark:text-gray-300 font-bold">
                  {dept.sla}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-0.5 text-[10px] font-extrabold rounded-full border ${getRiskBadge(dept.risk)}`}>
                    {dept.risk} Risk
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-xs">
                  {getTrendIcon(dept.trend)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
