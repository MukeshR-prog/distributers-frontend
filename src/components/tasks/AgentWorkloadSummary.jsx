"use client";

import React from "react";

export default function AgentWorkloadSummary({ 
  total = 0, 
  pending = 0, 
  inProgress = 0, 
  completed = 0, 
  failed = 0, 
  slaStats = {}, 
  loading = false 
}) {
  const overdueCount = slaStats?.overdueCount || 0;
  const approachingDeadlineCount = slaStats?.approachingDeadlineCount || 0;
  const completedToday = slaStats?.completedToday || 0;
  const criticalTasks = slaStats?.criticalTasks || 0;
  const completionRate = slaStats?.averageCompletionRate || 0;
  const slaCompliance = slaStats?.slaCompliance !== undefined ? slaStats.slaCompliance : 100;

  // Calculate Productivity Score
  const productivityScore = Math.round((completionRate * 0.6) + (slaCompliance * 0.4));

  const StatCard = ({ title, value, subtitle, icon, colorClass }) => (
    <div className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between`}>
      <div className="space-y-1">
        <span className="text-[10px] font-bold text-gray-450 dark:text-gray-500 uppercase tracking-wider">{title}</span>
        <div className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">{value}</div>
        {subtitle && <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-500">{subtitle}</p>}
      </div>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClass}`}>
        {icon}
      </div>
    </div>
  );

  const ProgressRing = ({ value, label, subtitle, color }) => {
    // Circumference of a ring of radius 16 is 2 * pi * 16 = 100.5
    const circumference = 100.5;
    const strokeDashoffset = circumference - (value / 100) * circumference;

    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-4">
        <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="32"
              cy="32"
              r="16"
              className="text-gray-100 dark:text-gray-800"
              strokeWidth="4"
              stroke="currentColor"
              fill="transparent"
            />
            <circle
              cx="32"
              cy="32"
              r="16"
              className={color}
              strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
            />
          </svg>
          <span className="absolute text-xs font-black text-gray-900 dark:text-white">{value}%</span>
        </div>
        <div>
          <span className="text-[10px] font-bold text-gray-450 dark:text-gray-500 uppercase tracking-wider">{label}</span>
          <p className="text-sm font-extrabold text-gray-900 dark:text-white leading-tight mt-0.5">{value}% Score</p>
          <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-550 leading-relaxed mt-0.5">{subtitle}</p>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white dark:bg-gray-900 border border-gray-250 dark:border-gray-800 rounded-2xl h-24 p-5 flex items-center justify-between shadow-sm">
            <div className="space-y-3 w-1/2">
              <div className="h-3.5 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
              <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded-lg w-2/3"></div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-gray-800"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 mb-8">
      {/* Primary Grid: Workload Numbers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Tasks Assigned"
          value={total}
          subtitle={`${pending} pending, ${inProgress} in progress`}
          colorClass="bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
        />

        <StatCard
          title="Critical Tasks"
          value={criticalTasks}
          subtitle="Priority levels critical"
          colorClass="bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          }
        />

        <StatCard
          title="Overdue Tasks"
          value={overdueCount}
          subtitle={`SLA overdue, ${approachingDeadlineCount} due soon`}
          colorClass="bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />

        <StatCard
          title="Completed Today"
          value={completedToday}
          subtitle={`Total completed: ${completed}`}
          colorClass="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      {/* Secondary Grid: Rates & Productivity Gages */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ProgressRing
          value={productivityScore}
          label="Productivity Score"
          subtitle="Weighted metric calculation"
          color="text-indigo-600 dark:text-indigo-400"
        />

        <ProgressRing
          value={completionRate}
          label="Completion Rate"
          subtitle="Completed vs assigned leads"
          color="text-emerald-600 dark:text-emerald-400"
        />

        <ProgressRing
          value={slaCompliance}
          label="SLA Compliance"
          subtitle="On time execution percentage"
          color="text-amber-600 dark:text-amber-400"
        />
      </div>
    </div>
  );
}
