"use client";

import React, { memo } from "react";

function LeaderboardPodium({ topThree = [] }) {
  // Ensure we have at least placeholders
  const first = topThree[0] || null;
  const second = topThree[1] || null;
  const third = topThree[2] || null;

  const renderCard = (agent, place) => {
    if (!agent) {
      return (
        <div className="flex flex-col items-center opacity-40">
          <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-400 font-bold border border-dashed border-gray-400">
            ?
          </div>
          <div className="mt-2 text-xs font-bold text-gray-400">TBD</div>
        </div>
      );
    }

    const { name, level, selectedTitle, compositeScore } = agent;
    let rankColor = "";
    let pedestalHeight = "";
    let medalEmoji = "";
    let glowClass = "";

    if (place === 1) {
      rankColor = "from-yellow-400 to-amber-500 text-amber-950 ring-yellow-400/50 shadow-yellow-500/20";
      pedestalHeight = "h-36";
      medalEmoji = "🥇";
      glowClass = "shadow-lg border-2 border-yellow-400 ring-4 ring-yellow-400/20 animate-pulse";
    } else if (place === 2) {
      rankColor = "from-slate-350 to-slate-500 text-white ring-slate-400/30 shadow-slate-500/10";
      pedestalHeight = "h-28";
      medalEmoji = "🥈";
      glowClass = "border border-slate-300 ring-2 ring-slate-400/10";
    } else {
      rankColor = "from-amber-600 to-amber-800 text-white ring-amber-700/30 shadow-amber-800/10";
      pedestalHeight = "h-24";
      medalEmoji = "🥉";
      glowClass = "border border-amber-700 ring-2 ring-amber-800/10";
    }

    return (
      <div className={`flex flex-col items-center w-full transition-all duration-500 hover:transform hover:-translate-y-1`}>
        {/* Avatar & Badge */}
        <div className="relative flex flex-col items-center">
          <div className={`w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-xl font-bold uppercase relative overflow-hidden ${glowClass}`}>
            {agent.profileImage ? (
              <img src={agent.profileImage} alt={name} className="w-full h-full object-cover" />
            ) : (
              <span>{name.charAt(0)}</span>
            )}
          </div>
          <span className="absolute -top-3 text-2xl filter drop-shadow">{medalEmoji}</span>
        </div>

        {/* Info */}
        <div className="mt-3 text-center px-2 max-w-full">
          <div className="text-sm font-black tracking-tight truncate max-w-[120px] dark:text-white">
            {name}
          </div>
          {selectedTitle && (
            <div className="text-[9px] font-black uppercase text-violet-500 dark:text-violet-400 truncate max-w-[110px] tracking-wide mt-0.5">
              {selectedTitle}
            </div>
          )}
          <div className="text-[10px] text-gray-500 dark:text-gray-400 font-bold mt-1">
            Lvl {level}
          </div>
        </div>

        {/* Pedestal */}
        <div className={`w-full mt-4 bg-gradient-to-t ${rankColor} rounded-t-2xl flex flex-col justify-end items-center pb-4 shadow-md relative ${pedestalHeight}`}>
          <div className="text-xl font-black">{place === 1 ? "1st" : place === 2 ? "2nd" : "3rd"}</div>
          <div className="text-[10px] font-extrabold opacity-80 uppercase tracking-widest mt-1">
            Score
          </div>
          <div className="text-sm font-black">{compositeScore}</div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white/40 dark:bg-gray-900/30 backdrop-blur-md border border-gray-200/40 dark:border-gray-800/40 rounded-3xl p-6 shadow-sm flex flex-col items-center w-full">
      <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-6 text-center">
        Leaderboard Podium
      </h3>

      <div className="grid grid-cols-3 gap-3 w-full items-end max-w-md mx-auto">
        {/* 2nd Place */}
        <div className="order-1 flex justify-center">{renderCard(second, 2)}</div>

        {/* 1st Place */}
        <div className="order-2 flex justify-center -translate-y-2">{renderCard(first, 1)}</div>

        {/* 3rd Place */}
        <div className="order-3 flex justify-center">{renderCard(third, 3)}</div>
      </div>
    </div>
  );
}

export default memo(LeaderboardPodium);
