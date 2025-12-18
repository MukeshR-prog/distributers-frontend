"use client";

import React, { memo } from "react";

function AgentLevelCard({
  level = 1,
  levelName = "Bronze Tier",
  xp = 0,
  xpProgressPercent = 0,
  points = 0,
  loading = false
}) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[180px]" />
    );
  }

  // Choose card gradient theme based on Level Tier
  const getTierGradient = (tier) => {
    const t = (tier || "bronze").toLowerCase();
    if (t.includes("diamond")) return "from-violet-600 via-indigo-600 to-fuchsia-600 text-white";
    if (t.includes("platinum")) return "from-sky-400 to-blue-600 text-white";
    if (t.includes("gold")) return "from-yellow-400 to-amber-500 text-amber-950";
    if (t.includes("silver")) return "from-slate-350 to-slate-500 text-white";
    return "from-amber-600 to-amber-800 text-white"; // Bronze default
  };

  const getTierBadgeBorder = (tier) => {
    const t = (tier || "bronze").toLowerCase();
    if (t.includes("gold")) return "border-amber-700/30 bg-amber-500/20";
    return "border-white/20 bg-white/10";
  };

  return (
    <div className={`bg-gradient-to-br ${getTierGradient(levelName)} rounded-3xl p-6 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden group`}>
      {/* Decorative background overlay */}
      <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full blur-2xl transform translate-x-12 -translate-y-12 transition-transform duration-500 group-hover:scale-125" />

      <div className="text-left">
        <div className="flex justify-between items-start">
          <div>
            <span className={`text-[8px] font-black uppercase px-2.5 py-1 rounded-full border tracking-widest ${getTierBadgeBorder(levelName)}`}>
              {levelName}
            </span>
            <h2 className="text-3xl font-black mt-3 tracking-tight">
              Level {level}
            </h2>
          </div>

          <div className="flex items-center gap-1 bg-white/15 backdrop-blur-md rounded-2xl px-3 py-1.5 border border-white/10 shadow-sm shrink-0">
            <span className="text-sm">🪙</span>
            <span className="text-xs font-black tracking-tight">{points} <span className="text-[9px] font-bold">PTS</span></span>
          </div>
        </div>
      </div>

      <div className="mt-8 text-left">
        <div className="flex justify-between items-end text-[9px] font-black uppercase tracking-widest mb-1.5 opacity-90">
          <span>XP Progress</span>
          <span>{xp % 1000} / 1000 XP</span>
        </div>

        {/* Level Progress Bar */}
        <div className="w-full h-2.5 bg-black/10 dark:bg-white/10 border border-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-500 shadow-sm"
            style={{ width: `${xpProgressPercent}%` }}
          />
        </div>

        <p className="text-[9px] font-black uppercase tracking-widest mt-3 opacity-80 block text-right">
          Total experience: {xp} XP
        </p>
      </div>
    </div>
  );
}

export default memo(AgentLevelCard);
