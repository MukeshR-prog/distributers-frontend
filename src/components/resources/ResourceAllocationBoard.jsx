"use client";

import React from "react";

export default function ResourceAllocationBoard({ teams }) {
  const list = teams || [];

  const overloaded = list.filter(t => t.utilizationRate > 85);
  const balanced = list.filter(t => t.utilizationRate >= 50 && t.utilizationRate <= 85);
  const underutilized = list.filter(t => t.utilizationRate < 50);

  const getUtilColor = (rate) => {
    if (rate > 85) return "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20";
    if (rate < 50) return "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20";
    return "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
  };

  const columns = [
    {
      title: "Overloaded Teams",
      subtitle: "Utilization rate > 85%",
      items: overloaded,
      dotColor: "bg-rose-500",
      borderColor: "border-t-rose-500"
    },
    {
      title: "Balanced Teams",
      subtitle: "Utilization rate 50% - 85%",
      items: balanced,
      dotColor: "bg-emerald-500",
      borderColor: "border-t-emerald-500"
    },
    {
      title: "Underutilized Teams",
      subtitle: "Utilization rate < 50%",
      items: underutilized,
      dotColor: "bg-blue-500",
      borderColor: "border-t-blue-500"
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
        <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          Resource Allocation Board
        </h2>
        <p className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase tracking-widest mt-0.5">
          Kanban overview of team loading and operational capacity parameters
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col, idx) => (
          <div key={idx} className={`bg-gray-50/20 dark:bg-gray-950/10 border border-gray-100 dark:border-gray-850 border-t-4 ${col.borderColor} rounded-xl p-4 flex flex-col min-h-[300px]`}>
            <div className="flex items-center gap-2 mb-1 flex-shrink-0">
              <span className={`h-2 w-2 rounded-full ${col.dotColor}`} />
              <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">
                {col.title}
              </h3>
            </div>
            <span className="text-[9px] text-gray-400 font-bold uppercase block mb-4 flex-shrink-0">
              {col.subtitle} ({col.items.length})
            </span>

            <div className="flex-1 overflow-y-auto space-y-3.5 custom-scrollbar pr-1">
              {col.items.length === 0 ? (
                <div className="h-full flex items-center justify-center text-xxs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest border border-dashed border-gray-200 dark:border-gray-850/80 rounded-lg py-12">
                  No teams in column
                </div>
              ) : (
                col.items.map((team) => (
                  <div
                    key={team._id}
                    className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 p-4 rounded-xl shadow-sm space-y-3 hover:shadow-md transition-all duration-300"
                  >
                    <div>
                      <h4 className="text-xs font-black text-gray-850 dark:text-gray-150">
                        {team.name}
                      </h4>
                      <span className="text-[9px] text-gray-400 font-bold uppercase block mt-0.5">
                        🏢 {team.department}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xxs font-bold">
                      <span className="text-gray-400">Members</span>
                      <span className="text-gray-700 dark:text-gray-200">{team.members?.length || 0} agents</span>
                    </div>

                    <div className="flex items-center justify-between text-xxs font-bold border-t border-gray-100 dark:border-gray-850/80 pt-2.5">
                      <span className="text-gray-400">Utilization Rate</span>
                      <span className={`px-2 py-0.5 rounded border text-[8px] font-black uppercase ${getUtilColor(team.utilizationRate)}`}>
                        {team.utilizationRate}%
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
