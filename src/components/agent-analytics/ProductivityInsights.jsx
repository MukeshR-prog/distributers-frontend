"use client";

import React, { useMemo } from "react";

export default function ProductivityInsights({ slaCompliance = 100, completionRate = 0, rank = 0, averageResolutionTime = 0, loading = false }) {
  const insights = useMemo(() => {
    if (loading) return [];
    
    const items = [];

    // Rule 1: SLA Compliance
    if (slaCompliance < 70) {
      items.push({
        type: "critical",
        title: "Urgent: SLA Protection Required",
        message: "Your SLA compliance is currently under 70%. Prioritize resolving 'Overdue' tasks immediately to restore targets.",
      });
    } else if (slaCompliance >= 95) {
      items.push({
        type: "success",
        title: "Outstanding SLA Discipline",
        message: "You maintain exceptional SLA compliance. Almost all tasks are completed within deadlines.",
      });
    } else {
      items.push({
        type: "info",
        title: "SLA Stability",
        message: "SLA compliance is within acceptable parameters. Keep tracking due dates on critical tasks.",
      });
    }

    // Rule 2: Completion Rate
    if (completionRate > 90) {
      items.push({
        type: "success",
        title: "Excellent Completion Consistency",
        message: "Your completion yield exceeds 90%. Great operational focus and queue throughput.",
      });
    } else if (completionRate < 50) {
      items.push({
        type: "warning",
        title: "Queue Accumulation Risk",
        message: "Your queue completion rate is below 50%. Consider starting tasks as soon as they are assigned to prevent backlogs.",
      });
    }

    // Rule 3: Rank
    if (rank > 0 && rank <= 5) {
      items.push({
        type: "success",
        title: "Top Performer Standing",
        message: `Ranked #${rank} in the division! You are among the highest-performing agents in the system.`,
      });
    }

    // Rule 4: Resolution speed
    if (averageResolutionTime > 0 && averageResolutionTime <= 6) {
      items.push({
        type: "info",
        title: "Rapid Resolution Speed",
        message: `Your average turnaround time is ${averageResolutionTime} hours. High responsiveness keeps client interactions smooth.`,
      });
    }

    return items;
  }, [slaCompliance, completionRate, rank, averageResolutionTime, loading]);

  const getInsightStyles = (type) => {
    switch (type) {
      case "critical":
        return {
          bg: "bg-rose-50/50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-900/30",
          titleColor: "text-rose-800 dark:text-rose-400",
          iconColor: "text-rose-600 dark:text-rose-500",
          icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          ),
        };
      case "warning":
        return {
          bg: "bg-amber-50/50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900/30",
          titleColor: "text-amber-800 dark:text-amber-400",
          iconColor: "text-amber-600 dark:text-amber-500",
          icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
        };
      case "success":
        return {
          bg: "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30",
          titleColor: "text-emerald-800 dark:text-emerald-400",
          iconColor: "text-emerald-600 dark:text-emerald-500",
          icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
        };
      default:
        return {
          bg: "bg-blue-50/50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/30",
          titleColor: "text-blue-800 dark:text-blue-400",
          iconColor: "text-blue-600 dark:text-blue-500",
          icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
        };
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col h-full transition-all duration-300">
      <div className="space-y-1 mb-5">
        <h3 className="text-sm font-extrabold text-gray-800 dark:text-gray-200 uppercase tracking-wider flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          Diagnostic Performance Insights
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
          System rules audit of your metrics and action paths.
        </p>
      </div>

      <div className="flex-1 space-y-4">
        {loading ? (
          Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="h-16 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-2xl" />
          ))
        ) : insights.length > 0 ? (
          insights.map((insight, idx) => {
            const styles = getInsightStyles(insight.type);
            return (
              <div 
                key={idx}
                className={`p-4 rounded-2xl border flex items-start gap-3.5 transition-colors duration-200 ${styles.bg}`}
              >
                <div className={`mt-0.5 ${styles.iconColor}`}>
                  {styles.icon}
                </div>
                <div className="space-y-0.5">
                  <h4 className={`text-xs font-extrabold tracking-tight ${styles.titleColor}`}>
                    {insight.title}
                  </h4>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed font-semibold">
                    {insight.message}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 text-gray-400 italic text-xs font-semibold">
            ✓ Performance metrics are currently steady. No diagnostic tips.
          </div>
        )}
      </div>
    </div>
  );
}
