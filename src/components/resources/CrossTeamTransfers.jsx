"use client";

import React from "react";

export default function CrossTeamTransfers({ recommendations, plans, onUpdateStatus }) {
  const getStatusBadge = (status) => {
    const base = "text-[9px] font-extrabold uppercase px-2 py-0.5 rounded border tracking-wider";
    switch (status) {
      case "Applied":
        return `${base} bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20`;
      case "Approved":
        return `${base} bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 border-indigo-500/20`;
      case "Cancelled":
        return `${base} bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-450 border-rose-500/20`;
      default:
        return `${base} bg-gray-50 dark:bg-gray-800 text-gray-650 dark:text-gray-300 border-gray-500/10`;
    }
  };

  const recs = recommendations || [];
  const activePlans = plans || [];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
        <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          Cross-Team Task Transfers
        </h2>
        <p className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase tracking-widest mt-0.5">
          Audit recommended transfers and applied load balancing logs
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recommended Transfers */}
        <div className="space-y-4">
          <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest block border-b border-gray-100 dark:border-gray-850 pb-2">Proactive Recommendations</span>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {recs.length === 0 ? (
              <div className="h-32 flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest border border-dashed border-gray-150 dark:border-gray-850 rounded-xl">
                No active transfer recommendations
              </div>
            ) : (
              recs.map((rec, i) => (
                <div key={i} className="p-4 border border-gray-100 dark:border-gray-850 bg-gray-50/15 dark:bg-gray-950/10 rounded-xl space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[8px] font-black uppercase text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/10 tracking-widest">
                      {rec.priority}
                    </span>
                  </div>
                  <h4 className="text-xs font-black text-gray-850 dark:text-gray-150 leading-relaxed">
                    {rec.reason}
                  </h4>
                  <div className="text-xxs font-semibold text-gray-500 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 p-2.5 rounded-lg">
                    <span className="font-extrabold uppercase text-[8px] text-gray-400 block mb-0.5">Expected SLA Gain:</span>
                    {rec.expectedImpact}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Applied Plans & Audit log */}
        <div className="space-y-4">
          <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest block border-b border-gray-100 dark:border-gray-850 pb-2">Applied Plans & Audit Log</span>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {activePlans.length === 0 ? (
              <div className="h-32 flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest border border-dashed border-gray-150 dark:border-gray-850 rounded-xl">
                No allocation plans created
              </div>
            ) : (
              activePlans.map((plan) => (
                <div key={plan._id} className="p-4 border border-gray-100 dark:border-gray-850 bg-white dark:bg-gray-900 rounded-xl space-y-3 hover:shadow-sm transition-all duration-300">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div>
                      <h4 className="text-xs font-black text-gray-900 dark:text-white">
                        {plan.title}
                      </h4>
                      <span className="text-[9px] text-gray-400 font-bold uppercase block mt-0.5">
                        Author: {plan.createdBy?.name || "System"} • Size: {plan.taskCount} tasks
                      </span>
                    </div>
                    <span className={getStatusBadge(plan.status)}>
                      {plan.status}
                    </span>
                  </div>

                  <div className="text-xxs font-semibold text-gray-500 bg-gray-50/50 dark:bg-gray-950/20 border border-gray-150 dark:border-gray-850 p-2.5 rounded-lg space-y-2">
                    <p className="leading-relaxed">
                      <span className="font-extrabold uppercase text-[8px] text-gray-400 block mb-0.5">Summary:</span>
                      {plan.expectedImpact}
                    </p>
                  </div>

                  {plan.status === "Approved" && onUpdateStatus && (
                    <button
                      onClick={() => onUpdateStatus(plan._id, "Applied")}
                      className="w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xxs py-2 rounded-xl transition-all uppercase tracking-wider shadow-sm cursor-pointer"
                    >
                      Execute Reallocation Transfer
                    </button>
                  )}
                  {plan.status === "Draft" && onUpdateStatus && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => onUpdateStatus(plan._id, "Approved")}
                        className="flex-1 text-center bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xxs py-2 rounded-xl transition-all uppercase tracking-wider"
                      >
                        Approve Plan
                      </button>
                      <button
                        onClick={() => onUpdateStatus(plan._id, "Cancelled")}
                        className="flex-1 text-center bg-gray-100 hover:bg-gray-250 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-xxs py-2 rounded-xl transition-all uppercase tracking-wider"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
