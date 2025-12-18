"use client";

import React from "react";

/**
 * Format date string to dynamic relative time expression
 */
const formatDistanceToNow = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now - date;
  const diffInSec = Math.floor(diffInMs / 1000);
  const diffInMin = Math.floor(diffInSec / 60);
  const diffInHrs = Math.floor(diffInMin / 60);
  const diffInDays = Math.floor(diffInHrs / 24);

  if (diffInSec < 10) return "Just now";
  if (diffInSec < 60) return `${diffInSec}s ago`;
  if (diffInMin < 60) return `${diffInMin}m ago`;
  if (diffInHrs < 24) return `${diffInHrs}h ago`;
  if (diffInDays === 1) return "Yesterday";
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
};

/**
 * Returns icon and color styling depending on the activity type
 */
const getActivityStyle = (type) => {
  switch (type) {
    case "AGENT_CREATED":
      return {
        bg: "bg-green-50 dark:bg-green-950/20 border-green-100 dark:border-green-900/30",
        text: "text-green-600 dark:text-green-400",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        )
      };
    case "AGENT_DELETED":
      return {
        bg: "bg-red-50 dark:bg-red-950/20 border-red-100 dark:border-red-900/30",
        text: "text-red-600 dark:text-red-400",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7a4 4 0 11-8 0 4 4 0 018 0zm-8 8a2 2 0 00-2 2v3h12v-3a2 2 0 00-2-2H5zm16-4H15" />
          </svg>
        )
      };
    case "DISTRIBUTION_UPLOADED":
      return {
        bg: "bg-blue-50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/30",
        text: "text-blue-600 dark:text-blue-400",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        )
      };
    case "REPORT_GENERATED":
      return {
        bg: "bg-purple-50 dark:bg-purple-950/20 border-purple-100 dark:border-purple-900/30",
        text: "text-purple-600 dark:text-purple-400",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        )
      };
    case "STATUS_UPDATED":
      return {
        bg: "bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900/30",
        text: "text-amber-600 dark:text-amber-400",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        )
      };
    case "ACHIEVEMENT_UNLOCKED":
      return {
        bg: "bg-violet-50 dark:bg-violet-955/20 border-violet-100 dark:border-violet-900/30",
        text: "text-violet-600 dark:text-violet-400",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0h4m-8 0H4a2 2 0 00-2 2v3a2 2 0 002 2h4m8-11H20a2 2 0 012 2v3a2 2 0 01-2 2h-4m-11 0h14" />
          </svg>
        )
      };
    case "LEVEL_UP":
      return {
        bg: "bg-emerald-50 dark:bg-emerald-955/20 border-emerald-100 dark:border-emerald-900/30",
        text: "text-emerald-600 dark:text-emerald-450",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        )
      };
    case "STREAK_CREATED":
      return {
        bg: "bg-amber-50 dark:bg-amber-955/20 border-amber-100 dark:border-amber-900/30",
        text: "text-amber-600 dark:text-amber-400",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.657 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
          </svg>
        )
      };
    case "REWARD_REDEEMED":
      return {
        bg: "bg-amber-50 dark:bg-amber-955/20 border-amber-100 dark:border-amber-900/30",
        text: "text-amber-600 dark:text-amber-500",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        )
      };
    case "CHALLENGE_COMPLETED":
      return {
        bg: "bg-sky-50 dark:bg-sky-955/20 border-sky-100 dark:border-sky-900/30",
        text: "text-sky-600 dark:text-sky-400",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      };
    case "LEADERBOARD_WINNER":
      return {
        bg: "bg-yellow-50 dark:bg-yellow-955/20 border-yellow-100 dark:border-yellow-900/30",
        text: "text-yellow-600 dark:text-yellow-500",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M12 14a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        )
      };
    default:
      return {
        bg: "bg-gray-50 dark:bg-gray-950/20 border-gray-100 dark:border-gray-900/30",
        text: "text-gray-600 dark:text-gray-400",
        icon: (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      };
  }
};

/**
 * Returns formatted text description for the log activity
 */
const getLogMessage = (activity) => {
  const { actionType, performedBy, metadata } = activity;
  const actor = performedBy?.name || "System";

  switch (actionType) {
    case "AGENT_CREATED":
      return (
        <span>
          <strong>{actor}</strong> registered a new agent: <span className="text-blue-600 dark:text-blue-400 font-semibold">{metadata?.agentName || "Agent"}</span>
        </span>
      );
    case "AGENT_DELETED":
      return (
        <span>
          <strong>{actor}</strong> deleted agent: <span className="text-red-500 font-semibold">{metadata?.agentName || "Agent"}</span>
        </span>
      );
    case "DISTRIBUTION_UPLOADED":
      return (
        <span>
          <strong>{actor}</strong> uploaded and distributed <span className="font-semibold text-gray-900 dark:text-white">{metadata?.totalRecords || 0}</span> records from <span className="text-blue-600 dark:text-blue-400 font-semibold italic">{metadata?.fileName}</span>
        </span>
      );
    case "REPORT_GENERATED":
      return (
        <span>
          <strong>{actor}</strong> generated <span className="font-semibold">{metadata?.reportType?.toUpperCase()}</span> summary report
        </span>
      );
    case "STATUS_UPDATED":
      return (
        <span>
          Agent <strong>{metadata?.agentName || actor}</strong> marked record <span className="font-semibold">"{metadata?.firstName}"</span> as <span className={`font-bold uppercase ${metadata?.status === "completed" ? "text-green-600 dark:text-green-400" : metadata?.status === "failed" ? "text-red-500" : "text-yellow-600"}`}>{metadata?.status}</span>
        </span>
      );
    case "ACHIEVEMENT_UNLOCKED":
      return (
        <span>
          Agent <strong>{actor}</strong> unlocked achievement: <span className="text-violet-600 dark:text-violet-400 font-extrabold">"{metadata?.achievementTitle}"</span> (+{metadata?.pointsReward} PTS)
        </span>
      );
    case "LEVEL_UP":
      return (
        <span>
          Agent <strong>{actor}</strong> leveled up to <span className="text-emerald-600 dark:text-emerald-450 font-extrabold">Level {metadata?.newLevel}</span>! (+{metadata?.pointsAwarded} PTS level bonus)
        </span>
      );
    case "STREAK_CREATED":
      return (
        <span>
          Agent <strong>{actor}</strong> active streak extended to <span className="text-amber-600 dark:text-amber-400 font-extrabold">{metadata?.streakCount} Days</span>!
        </span>
      );
    case "REWARD_REDEEMED":
      return (
        <span>
          Agent <strong>{actor}</strong> redeemed reward: <span className="text-amber-650 dark:text-amber-400 font-extrabold">"{metadata?.rewardTitle}"</span> (-{metadata?.costPoints} PTS)
        </span>
      );
    case "CHALLENGE_COMPLETED":
      return (
        <span>
          Agent <strong>{actor}</strong> completed mission: <span className="text-sky-600 dark:text-sky-400 font-extrabold">"{metadata?.challengeTitle}"</span> (+{metadata?.pointsReward} PTS)
        </span>
      );
    case "LEADERBOARD_WINNER":
      return (
        <span>
          🏆 Agent <strong>{actor}</strong> won {metadata?.seasonName || "Season"} at Rank <span className="font-extrabold text-yellow-600 dark:text-yellow-400">#{metadata?.rank}</span> with score of <span className="font-bold">{metadata?.score}</span>! (+{metadata?.pointsReward} PTS)
        </span>
      );
    default:
      return <span>System logged action {actionType}</span>;
  }
};

export default function NotificationItem({ activity, isUnread = false }) {
  const style = getActivityStyle(activity.actionType);

  return (
    <div className={`flex items-start gap-3.5 p-4 rounded-xl border transition-all duration-200 ${
      isUnread 
        ? "bg-blue-50/45 dark:bg-blue-950/10 border-blue-100/50 dark:border-blue-900/20" 
        : "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800/80 hover:bg-gray-50/50 dark:hover:bg-gray-800/20"
    }`}>
      
      {/* Dynamic Icon */}
      <div className={`p-2 rounded-xl border flex-shrink-0 flex items-center justify-center ${style.bg} ${style.text}`}>
        {style.icon}
      </div>

      {/* Message & Meta Details */}
      <div className="flex-grow min-w-0 space-y-1">
        <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
          {getLogMessage(activity)}
        </p>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold">
            {formatDistanceToNow(activity.createdAt)}
          </span>
          {isUnread && (
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
          )}
        </div>
      </div>
    </div>
  );
}
