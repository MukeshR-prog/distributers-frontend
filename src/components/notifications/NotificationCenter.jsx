"use client";

import React from "react";
import NotificationItem from "./NotificationItem";

export default function NotificationCenter({
  isOpen = false,
  onClose,
  activities = [],
  lastViewed = null,
  onMarkAllRead,
  loading = false,
}) {
  if (!isOpen) return null;

  const lastViewedDate = lastViewed ? new Date(lastViewed) : new Date(0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        
        {/* Backdrop overlay */}
        <div 
          onClick={onClose}
          className="absolute inset-0 bg-gray-500/20 dark:bg-black/40 backdrop-blur-[1.5px] transition-opacity duration-300 animate-in fade-in"
        />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          {/* Slide-over panel */}
          <div className="pointer-events-auto w-screen max-w-md transform bg-white dark:bg-gray-950 shadow-2xl border-l border-gray-150 dark:border-gray-900 transition-transform duration-300 ease-in-out animate-in slide-in-from-right">
            <div className="flex h-full flex-col justify-between py-6">
              
              {/* Header */}
              <div className="px-5 pb-5 border-b border-gray-100 dark:border-gray-900 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-gray-900 dark:text-white" id="slide-over-title">
                    System Notifications
                  </h2>
                  <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-0.5">
                    Real-time administrative feed
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {activities.length > 0 && onMarkAllRead && (
                    <button
                      onClick={onMarkAllRead}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 focus:outline-none transition-colors cursor-pointer"
                    >
                      Clear Badge
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 focus:outline-none transition-colors cursor-pointer"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Feed Content */}
              <div className="relative flex-1 overflow-y-auto px-5 py-4 scrollbar-thin space-y-3.5">
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-20 space-y-3">
                    <div className="animate-spin rounded-full h-7 w-7 border-b-2 border-blue-600" />
                    <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold">Loading activities...</p>
                  </div>
                ) : activities.length > 0 ? (
                  activities.map((act) => {
                    const isUnread = new Date(act.createdAt) > lastViewedDate;
                    return (
                      <NotificationItem
                        key={act._id || act.id}
                        activity={act}
                        isUnread={isUnread}
                      />
                    );
                  })
                ) : (
                  <div className="flex flex-col items-center justify-center py-24 text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800/80 flex items-center justify-center text-gray-450 dark:text-gray-650 mb-3.5">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                    </div>
                    <h4 className="text-xs font-bold text-gray-950 dark:text-white">All Clear!</h4>
                    <p className="text-[11px] text-gray-400 dark:text-gray-550 font-medium mt-1 leading-normal max-w-[240px]">
                      No administrative events recorded recently. Actions will be logged here.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
