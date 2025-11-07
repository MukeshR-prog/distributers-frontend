"use client";

import React, { useMemo } from "react";

export default function RiskInsightsPanel({ agent }) {
  const { metrics } = agent;

  const riskStatusAlert = useMemo(() => {
    switch (metrics.riskCategory) {
      case "Critical Risk":
        return {
          title: "Urgent Review Required",
          text: "Agent is heavily overloaded and shows critical breach signs. Tasks must be reallocated immediately.",
          style: "bg-rose-50/50 dark:bg-rose-950/10 border-rose-100 dark:border-rose-950/30 text-rose-800 dark:text-rose-400",
          iconColor: "text-rose-600 dark:text-rose-400",
          iconBg: "bg-rose-100 dark:bg-rose-950/40"
        };
      case "High Risk":
        return {
          title: "Elevated Risk Warning",
          text: "SLA compliance indices are slipping. Supervisor intervention and selective task reassignments recommended.",
          style: "bg-amber-50/50 dark:bg-amber-950/10 border-amber-100 dark:border-amber-950/30 text-amber-800 dark:text-amber-400",
          iconColor: "text-amber-600 dark:text-amber-400",
          iconBg: "bg-amber-100 dark:bg-amber-950/40"
        };
      case "Medium Risk":
        return {
          title: "Moderate Risk Activity",
          text: "Agent workload is growing. Monitor the queue sequence closely to prevent approaching deadliness from breaching.",
          style: "bg-blue-50/50 dark:bg-blue-950/10 border-blue-100 dark:border-blue-950/30 text-blue-800 dark:text-blue-400",
          iconColor: "text-blue-600 dark:text-blue-400",
          iconBg: "bg-blue-100 dark:bg-blue-950/40"
        };
      default:
        return {
          title: "Operational Thresholds Normal",
          text: "SLA margins are healthy. All indicators match current operational parameters.",
          style: "bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-950/30 text-emerald-800 dark:text-emerald-400",
          iconColor: "text-emerald-600 dark:text-emerald-400",
          iconBg: "bg-emerald-100 dark:bg-emerald-950/40"
        };
    }
  }, [metrics.riskCategory]);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm h-full flex flex-col">
      <div className="mb-5">
        <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1">Predictive Insights & Coaching</h4>
        <p className="text-xs text-gray-550 dark:text-gray-400">Rule-based preemptive actions generated to safeguard SLAs.</p>
      </div>

      <div className="space-y-4 flex-grow overflow-y-auto max-h-[360px] pr-1">
        {/* Core Category Status Card */}
        <div className={`p-4 border rounded-xl flex gap-3.5 items-start transition-all duration-200 ${riskStatusAlert.style}`}>
          <div className={`p-2 rounded-lg flex-shrink-0 ${riskStatusAlert.iconColor} ${riskStatusAlert.iconBg}`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="space-y-1">
            <h5 className="text-xs font-bold">{riskStatusAlert.title}</h5>
            <p className="text-xxs leading-relaxed font-semibold">{riskStatusAlert.text}</p>
          </div>
        </div>

        {/* Action Recommendations list */}
        {metrics.recommendations && metrics.recommendations.length > 0 ? (
          metrics.recommendations.map((recommendation, idx) => (
            <div
              key={idx}
              className="p-4 border border-rose-100 dark:border-rose-950/30 bg-rose-50/10 dark:bg-rose-950/5 rounded-xl flex gap-3.5 items-start hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div className="p-2 rounded-lg flex-shrink-0 text-rose-600 dark:text-rose-450 bg-rose-100/50 dark:bg-rose-950/30">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-800 dark:text-gray-250">Risk Mitigation Tip</span>
                  <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/40 text-rose-700 dark:text-rose-450">
                    Recommended Action
                  </span>
                </div>
                <p className="font-semibold text-gray-950 dark:text-white leading-relaxed">{recommendation}</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 leading-relaxed bg-white/40 dark:bg-black/10 p-2 rounded border border-gray-100 dark:border-gray-800">
                  <span className="font-bold text-gray-600 dark:text-gray-300">Action: </span>
                  Consider using the Reassignment engine to reallocate this agent's overflow.
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="p-4 border border-emerald-100 dark:border-emerald-950/30 bg-emerald-50/10 dark:bg-emerald-950/5 rounded-xl flex gap-3.5 items-start">
            <div className="p-2 rounded-lg flex-shrink-0 text-emerald-600 dark:text-emerald-450 bg-emerald-100/50 dark:bg-emerald-950/30">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="space-y-1 text-xs">
              <h5 className="font-bold text-gray-850 dark:text-gray-250">Queue Safe</h5>
              <p className="font-semibold text-gray-900 dark:text-white">All tasks are scheduled within healthy parameters. No recommendations needed.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
