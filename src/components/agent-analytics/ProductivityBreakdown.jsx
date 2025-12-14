"use client";

import React, { useMemo } from "react";
import AnalyticsSummaryCard from "./AnalyticsSummaryCard";

/**
 * ProductivityBreakdown component.
 * Lays out a 2x2 grid representing Completion Rate, SLA Compliance,
 * Average Resolution Speed, and Tasks Completed. Calculates relative trends
 * based on provided previous baseline data parameters.
 */
export default function ProductivityBreakdown({
  completionMetrics = {},
  slaMetrics = {},
  resolutionMetrics = {},
  loading = false,
  previousData = null
}) {
  
  // Calculate relative trend comparisons if past statistics are present
  const trends = useMemo(() => {
    if (!previousData) {
      return {
        completion: null,
        sla: null,
        resolution: null,
        completedCount: null
      };
    }

    const compareMetrics = (curr, prev, invert = false) => {
      if (curr === undefined || prev === undefined || curr === null || prev === null) return null;
      if (curr === prev) return "stable";
      if (invert) {
        // For hours / speed: lower hours indicates improvement
        return curr < prev ? "improved" : "declined";
      }
      return curr > prev ? "improved" : "declined";
    };

    return {
      completion: compareMetrics(completionMetrics?.completionRate, previousData?.completionRate),
      sla: compareMetrics(slaMetrics?.slaCompliance, previousData?.slaCompliance),
      resolution: compareMetrics(resolutionMetrics?.averageResolutionHours, previousData?.averageResolutionHours, true),
      completedCount: compareMetrics(completionMetrics?.completed, previousData?.completed)
    };
  }, [completionMetrics, slaMetrics, resolutionMetrics, previousData]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
      {/* 1. Completion Rate Card */}
      <AnalyticsSummaryCard
        title="Completion Rate"
        value={loading ? "..." : `${completionMetrics?.completionRate ?? 0}%`}
        subtitle={loading ? "" : `${completionMetrics?.completed ?? 0} of ${completionMetrics?.totalAssigned ?? 0} tasks`}
        icon={
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        }
        loading={loading}
        trend={trends.completion}
        trendLabel={previousData ? "vs last week" : ""}
      />

      {/* 2. SLA Compliance Card */}
      <AnalyticsSummaryCard
        title="SLA Compliance"
        value={loading ? "..." : `${slaMetrics?.slaCompliance ?? 100}%`}
        subtitle={loading ? "" : `${slaMetrics?.onTimeCompleted ?? 0} tasks completed on time`}
        icon={
          <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        }
        loading={loading}
        trend={trends.sla}
        trendLabel={previousData ? "vs last week" : ""}
      />

      {/* 3. Average Resolution Time Card */}
      <AnalyticsSummaryCard
        title="Average Resolution Time"
        value={loading ? "..." : `${resolutionMetrics?.averageResolutionHours ?? 0} hrs`}
        subtitle={loading ? "" : `Fastest: ${resolutionMetrics?.fastestResolutionHours ?? 0} hrs`}
        icon={
          <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
        loading={loading}
        trend={trends.resolution}
        trendLabel={previousData ? "vs last week" : ""}
      />

      {/* 4. Tasks Completed Card */}
      <AnalyticsSummaryCard
        title="Tasks Completed"
        value={loading ? "..." : (completionMetrics?.completed ?? 0)}
        subtitle={loading ? "" : `Remaining pending: ${completionMetrics?.pending ?? 0}`}
        icon={
          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        }
        loading={loading}
        trend={trends.completedCount}
        trendLabel={previousData ? "vs last week" : ""}
      />
    </div>
  );
}
