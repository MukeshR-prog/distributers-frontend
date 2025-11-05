"use client";

import React, { useMemo } from "react";

export default function CoachingInsights({ agent }) {
  const { metrics, history } = agent;

  const insightsList = useMemo(() => {
    const insights = [];

    // Rule 1: Overall performance score is low
    if (metrics.performanceScore < 70) {
      insights.push({
        id: "low-score",
        type: "alert",
        title: "Performance Alert",
        message: "Improve overdue task handling and capacity throughput.",
        tip: "Schedule a coaching session to address bottlenecks and task management workflows."
      });
    }

    // Rule 2: SLA compliance targets are slipping or exceptional
    if (metrics.slaComplianceRate < 80) {
      insights.push({
        id: "sla-slip",
        type: "alert",
        title: "SLA Targets Slipping",
        message: "Alert: SLA compliance targets are currently slipping.",
        tip: "Help agent prioritize high-priority items that are approaching deadline."
      });
    } else if (metrics.slaComplianceRate >= 95) {
      insights.push({
        id: "sla-excellent",
        type: "success",
        title: "Excellent SLA Performance",
        message: "Excellent SLA compliance.",
        tip: "Maintained outstanding timeliness under pressure. Acknowledge this milestone!"
      });
    }

    // Rule 3: Critical task handling rate is low
    if (metrics.criticalTaskHandlingRate < 80) {
      insights.push({
        id: "critical-handling",
        type: "coaching",
        title: "Critical Priority Coaching",
        message: "Coaching: Prioritize critical priority items in work queues.",
        tip: "Advise sorting active tasks by critical priority and completing those before medium or low items."
      });
    }

    // Rule 4: Overdue percentage is elevated
    if (metrics.overduePercentage > 15 || metrics.overdueTasks > 0) {
      insights.push({
        id: "overdue-handling",
        type: "warning",
        title: "Overdue Queue Check",
        message: "Improve overdue task handling.",
        tip: "Investigate whether tasks need to be reallocated to other agents using the Workload Reassignment engine."
      });
    }

    // Rule 5: Outstanding productivity & SLA compliance
    if (metrics.completionRate >= 90 && metrics.slaComplianceRate >= 90) {
      insights.push({
        id: "high-perform",
        type: "success",
        title: "High-Performance Match",
        message: "Excellent productivity and SLA consistency.",
        tip: "Agent is demonstrating exceptional operational efficiency. Suitable for mentorship roles."
      });
    }

    // Rule 6: Critical task rate is improving relative to weekly average
    if (history && history.length > 0) {
      const totalCritHist = history.reduce((sum, h) => sum + (h.metrics.criticalTaskHandlingRate || 0), 0);
      const avgCritHist = totalCritHist / history.length;
      if (metrics.criticalTaskHandlingRate > avgCritHist) {
        insights.push({
          id: "critical-trend",
          type: "success",
          title: "Critical Task Progression",
          message: "Critical task performance improving.",
          tip: `Critical handling rate (${metrics.criticalTaskHandlingRate}%) is outperforming the agent's historical weekly average (${Math.round(avgCritHist)}%).`
        });
      }
    }

    // Baseline fallback if no rules are met
    if (insights.length === 0) {
      insights.push({
        id: "stable-performance",
        type: "info",
        title: "Performance Stable",
        message: "Agent is operating within normal parameters.",
        tip: "Ensure task queues remain balanced. Continue tracking week-over-week trends."
      });
    }

    return insights;
  }, [metrics, history]);

  // Style helper based on type
  const typeStyles = {
    alert: {
      border: "border-rose-100 dark:border-rose-950/30",
      bg: "bg-rose-50/50 dark:bg-rose-950/10",
      iconColor: "text-rose-600 dark:text-rose-400",
      iconBg: "bg-rose-100 dark:bg-rose-950/40",
      badgeText: "Critical Alert",
      badgeStyle: "bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400"
    },
    warning: {
      border: "border-amber-100 dark:border-amber-950/30",
      bg: "bg-amber-50/30 dark:bg-amber-950/5",
      iconColor: "text-amber-600 dark:text-amber-400",
      iconBg: "bg-amber-100 dark:bg-amber-950/40",
      badgeText: "Warning",
      badgeStyle: "bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400"
    },
    coaching: {
      border: "border-blue-100 dark:border-blue-950/30",
      bg: "bg-blue-50/30 dark:bg-blue-950/5",
      iconColor: "text-blue-600 dark:text-blue-400",
      iconBg: "bg-blue-100 dark:bg-blue-950/40",
      badgeText: "Coaching Opportunity",
      badgeStyle: "bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400"
    },
    success: {
      border: "border-emerald-100 dark:border-emerald-950/30",
      bg: "bg-emerald-50/30 dark:bg-emerald-950/5",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-emerald-100 dark:bg-emerald-950/40",
      badgeText: "Achievement",
      badgeStyle: "bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400"
    },
    info: {
      border: "border-gray-200 dark:border-gray-800",
      bg: "bg-gray-50/50 dark:bg-gray-850/20",
      iconColor: "text-gray-650 dark:text-gray-300",
      iconBg: "bg-gray-100 dark:bg-gray-800",
      badgeText: "Info",
      badgeStyle: "bg-gray-150 dark:bg-gray-800 text-gray-750 dark:text-gray-300"
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm h-full flex flex-col">
      <div className="mb-5">
        <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1">Coaching & Recommendations</h4>
        <p className="text-xs text-gray-550 dark:text-gray-400">Rule-based recommendations and achievements based on real-time task operations.</p>
      </div>

      <div className="space-y-4 flex-grow overflow-y-auto max-h-[360px] pr-1">
        {insightsList.map((insight) => {
          const style = typeStyles[insight.type] || typeStyles.info;
          return (
            <div
              key={insight.id}
              className={`p-4 border rounded-xl flex gap-3.5 items-start transition-all hover:-translate-y-0.5 ${style.border} ${style.bg}`}
            >
              {/* Icon */}
              <div className={`p-2 rounded-lg flex-shrink-0 ${style.iconColor} ${style.iconBg}`}>
                {insight.type === "success" ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                ) : insight.type === "alert" || insight.type === "warning" ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                )}
              </div>

              {/* Text Content */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{insight.title}</span>
                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${style.badgeStyle}`}>
                    {style.badgeText}
                  </span>
                </div>
                <p className="text-xs font-semibold text-gray-950 dark:text-white leading-relaxed">{insight.message}</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed bg-white/40 dark:bg-black/10 p-2 rounded border border-gray-100 dark:border-gray-800">
                  <span className="font-bold text-gray-600 dark:text-gray-300">Action: </span>
                  {insight.tip}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
