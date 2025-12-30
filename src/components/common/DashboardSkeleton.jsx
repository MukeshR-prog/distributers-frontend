"use client";

import React from "react";

export default function DashboardSkeleton() {
  return (
    <div className="w-full space-y-8 animate-pulse">
      {/* KPI Cards Skeleton Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl p-6 space-y-4 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-24"></div>
              <div className="h-8 w-8 bg-gray-150 dark:bg-gray-800 rounded-full"></div>
            </div>
            <div className="space-y-2">
              <div className="h-8 bg-gray-300 dark:bg-gray-800 rounded w-16"></div>
              <div className="h-3 bg-gray-150 dark:bg-gray-850 rounded w-32"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts & Analytics Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl p-6 space-y-6 shadow-sm">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <div className="h-5 bg-gray-200 dark:bg-gray-850 rounded w-48"></div>
              <div className="h-3.5 bg-gray-150 dark:bg-gray-850 rounded w-32"></div>
            </div>
            <div className="h-8 bg-gray-150 dark:bg-gray-800 rounded w-24"></div>
          </div>
          <div className="h-64 bg-gray-100 dark:bg-gray-850 rounded-xl flex items-end justify-between p-4 pt-12">
            {[35, 45, 60, 25, 70, 40, 85, 50, 95, 30, 65, 80].map((h, idx) => (
              <div
                key={idx}
                style={{ height: `${h}%` }}
                className="w-[6%] bg-gray-200 dark:bg-gray-800 rounded-t"
              ></div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl p-6 space-y-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="h-5 bg-gray-200 dark:bg-gray-850 rounded w-36"></div>
            <div className="h-3 bg-gray-150 dark:bg-gray-850 rounded w-48"></div>
          </div>
          <div className="h-44 w-44 mx-auto rounded-full border-8 border-gray-100 dark:border-gray-850 flex items-center justify-center relative">
            <div className="absolute inset-0 border-8 border-transparent border-t-gray-200 dark:border-t-gray-800 rounded-full animate-spin duration-3000"></div>
            <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-16"></div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="h-3.5 bg-gray-200 dark:bg-gray-850 rounded w-20"></div>
              <div className="h-3.5 bg-gray-200 dark:bg-gray-850 rounded w-10"></div>
            </div>
            <div className="flex justify-between items-center">
              <div className="h-3.5 bg-gray-200 dark:bg-gray-850 rounded w-24"></div>
              <div className="h-3.5 bg-gray-200 dark:bg-gray-850 rounded w-10"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Table / Queue Skeleton */}
      <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl p-6 space-y-6 shadow-sm">
        <div className="flex justify-between items-center">
          <div className="h-5 bg-gray-200 dark:bg-gray-850 rounded w-36"></div>
          <div className="h-8 bg-gray-150 dark:bg-gray-850 rounded w-32"></div>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((r) => (
            <div key={r} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-850 last:border-0">
              <div className="flex items-center gap-4 w-1/3">
                <div className="h-10 w-10 bg-gray-150 dark:bg-gray-850 rounded-full flex-shrink-0"></div>
                <div className="space-y-2 w-full">
                  <div className="h-4 bg-gray-250 dark:bg-gray-800 rounded w-3/4"></div>
                  <div className="h-3.5 bg-gray-150 dark:bg-gray-850 rounded w-1/2"></div>
                </div>
              </div>
              <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-24"></div>
              <div className="h-6 bg-gray-150 dark:bg-gray-850 rounded w-16"></div>
              <div className="h-8 w-8 bg-gray-150 dark:bg-gray-850 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
