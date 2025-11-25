"use client";

import React from "react";

export default function SecurityOverview({ metrics = {} }) {
  const {
    securityScore = 95,
    activeUsers = 0,
    failedLogins = 0,
    securityIncidents = 0,
    pendingAccessReviews = 0
  } = metrics;

  // Determine security score colors
  const getScoreColor = (score) => {
    if (score >= 90) return "text-emerald-500 stroke-emerald-500";
    if (score >= 70) return "text-amber-500 stroke-amber-500";
    return "text-rose-500 stroke-rose-500";
  };

  const scoreColorClass = getScoreColor(securityScore);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
      {/* Security Score Card */}
      <div className="lg:col-span-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
        <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
          Access Security Score
        </h4>

        {/* Circular Progress Gauge */}
        <div className="relative w-36 h-36 flex items-center justify-center mb-4">
          <svg className="w-full h-full transform -rotate-95" viewBox="0 0 100 100">
            <circle
              className="text-gray-100 dark:text-gray-800 stroke-current"
              strokeWidth="8"
              fill="transparent"
              r="40"
              cx="50"
              cy="50"
            />
            <circle
              className={`stroke-current transition-all duration-1000 ease-out ${scoreColorClass.split(' ')[1]}`}
              strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 40}`}
              strokeDashoffset={`${2 * Math.PI * 40 * (1 - securityScore / 100)}`}
              strokeLinecap="round"
              fill="transparent"
              r="40"
              cx="50"
              cy="50"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
              {securityScore}
            </span>
            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-0.5">
              Rating
            </span>
          </div>
        </div>

        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-2">
          {securityScore >= 90
            ? "Compliance status is exemplary. Keep it up."
            : securityScore >= 70
            ? "Moderate compliance score. Review recommendation changes."
            : "Action required. Critical vulnerabilities detected."}
        </p>
      </div>

      {/* Other Metrics Cards */}
      <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Active Governance Users */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between hover:border-gray-300 dark:hover:border-gray-700 transition-colors duration-200">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider block">
              Active Governed Users
            </span>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              {activeUsers}
            </h3>
            <span className="text-xxs font-medium text-gray-400 dark:text-gray-500 block">
              Identities currently managed
            </span>
          </div>
          <div className="p-4 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded-2xl">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>

        {/* Failed Login Attempts */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between hover:border-gray-300 dark:hover:border-gray-700 transition-colors duration-200">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider block">
              Failed Logins (24h)
            </span>
            <h3 className={`text-3xl font-black tracking-tight ${failedLogins > 0 ? "text-amber-500" : "text-gray-900 dark:text-white"}`}>
              {failedLogins}
            </h3>
            <span className="text-xxs font-medium text-gray-400 dark:text-gray-500 block">
              Incorrect credential attempts
            </span>
          </div>
          <div className={`p-4 rounded-2xl ${failedLogins > 0 ? "bg-amber-50 dark:bg-amber-950/20 text-amber-500" : "bg-gray-50 dark:bg-gray-800 text-gray-450 dark:text-gray-500"}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>

        {/* Security Incidents */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between hover:border-gray-300 dark:hover:border-gray-700 transition-colors duration-200">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-555 uppercase tracking-wider block">
              Open Incidents
            </span>
            <h3 className={`text-3xl font-black tracking-tight ${securityIncidents > 0 ? "text-rose-500" : "text-gray-900 dark:text-white"}`}>
              {securityIncidents}
            </h3>
            <span className="text-xxs font-medium text-gray-400 dark:text-gray-500 block">
              Unresolved security issues
            </span>
          </div>
          <div className={`p-4 rounded-2xl ${securityIncidents > 0 ? "bg-rose-50 dark:bg-rose-950/20 text-rose-500" : "bg-gray-50 dark:bg-gray-800 text-gray-450 dark:text-gray-500"}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
          </div>
        </div>

        {/* Pending Access Reviews */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between hover:border-gray-300 dark:hover:border-gray-700 transition-colors duration-200">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider block">
              Pending Access Reviews
            </span>
            <h3 className={`text-3xl font-black tracking-tight ${pendingAccessReviews > 0 ? "text-indigo-500" : "text-gray-900 dark:text-white"}`}>
              {pendingAccessReviews}
            </h3>
            <span className="text-xxs font-medium text-gray-400 dark:text-gray-500 block">
              Accounts inactive for 30+ days
            </span>
          </div>
          <div className={`p-4 rounded-2xl ${pendingAccessReviews > 0 ? "bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500" : "bg-gray-50 dark:bg-gray-800 text-gray-450 dark:text-gray-500"}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
