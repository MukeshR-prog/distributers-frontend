"use client";

import React from "react";

export default function CommandCenterHeader({ socketStatus, lastUpdated, activeUsers }) {
  const getStatusColor = () => {
    switch (socketStatus) {
      case "connected":
        return "bg-emerald-500 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      case "reconnecting":
        return "bg-amber-500 text-amber-600 dark:text-amber-400 border-amber-500/20";
      default:
        return "bg-rose-500 text-rose-600 dark:text-rose-450 border-rose-500/20";
    }
  };

  const getStatusLabel = () => {
    switch (socketStatus) {
      case "connected":
        return "LIVE SYNC ACTIVE";
      case "reconnecting":
        return "RECONNECTING...";
      default:
        return "DISCONNECTED";
    }
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm mb-6">
      <div className="space-y-1 mb-4 md:mb-0">
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight flex items-center gap-2">
          Operations War Room
          <span className="relative flex h-3 w-3">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
              socketStatus === "connected" ? "bg-emerald-400" : socketStatus === "reconnecting" ? "bg-amber-400" : "bg-rose-400"
            }`} />
            <span className={`relative inline-flex rounded-full h-3 w-3 ${
              socketStatus === "connected" ? "bg-emerald-500" : socketStatus === "reconnecting" ? "bg-amber-500" : "bg-rose-500"
            }`} />
          </span>
        </h1>
        <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
          Enterprise Live Operations Command Center
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className={`px-3.5 py-1.5 rounded-full border text-xxs font-extrabold flex items-center gap-1.5 ${getStatusColor()}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {getStatusLabel()}
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-500/10 text-xxs font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          ACTIVE OPERATORS: {activeUsers}
        </div>

        <div className="text-right">
          <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase block">
            Last Refreshed
          </span>
          <span className="text-xs font-bold text-gray-600 dark:text-gray-300">
            {lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : "Never"}
          </span>
        </div>
      </div>
    </div>
  );
}
