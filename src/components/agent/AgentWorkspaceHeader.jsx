"use client";

import React from "react";

export default function AgentWorkspaceHeader({ user = {} }) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-950 dark:to-indigo-950 rounded-3xl p-6 md:p-8 text-white shadow-lg relative overflow-hidden transition-all duration-300">
      {/* Decorative background shapes */}
      <div className="absolute right-0 top-0 -mt-6 -mr-6 w-48 h-48 rounded-full bg-white/10 blur-xl pointer-events-none" />
      <div className="absolute left-1/3 bottom-0 -mb-12 w-64 h-64 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 dark:bg-white/5 rounded-full text-xs font-bold tracking-wide uppercase backdrop-blur-md">
            <span className="w-2 h-2 bg-emerald-450 rounded-full animate-pulse" />
            Live Session Active
          </div>
          
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
            {getGreeting()}, {user.name || "Agent"}!
          </h1>
          
          <p className="text-sm md:text-base text-blue-100 font-medium">
            Ready to optimize today's distribution queue? Let's make an impact.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center md:self-end">
          {/* Department Tag */}
          <div className="bg-white/10 dark:bg-white/5 border border-white/15 px-4 py-2.5 rounded-2xl flex flex-col backdrop-blur-md shadow-sm">
            <span className="text-[10px] text-blue-200 font-bold uppercase tracking-wider">Department</span>
            <span className="text-xs font-extrabold">{user.department || "General Operations"}</span>
          </div>

          {/* Team Tag */}
          <div className="bg-white/10 dark:bg-white/5 border border-white/15 px-4 py-2.5 rounded-2xl flex flex-col backdrop-blur-md shadow-sm">
            <span className="text-[10px] text-blue-200 font-bold uppercase tracking-wider">Assigned Team</span>
            <span className="text-xs font-extrabold">{user.team || "Default Team"}</span>
          </div>

          {/* Date Tag */}
          <div className="bg-white/10 dark:bg-white/5 border border-white/15 px-4 py-2.5 rounded-2xl flex flex-col backdrop-blur-md shadow-sm">
            <span className="text-[10px] text-blue-200 font-bold uppercase tracking-wider">Today's Date</span>
            <span className="text-xs font-extrabold">{formattedDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
