"use client";

import React, { useState } from "react";

export default function InfluencerLeaderboard({ influencers = {}, loading = false }) {
  const [activeCategory, setActiveCategory] = useState("collab"); // "collab" | "knowledge" | "champions" | "mentors"

  const {
    topCollaborators = [],
    knowledgeLeaders = [],
    communicationChampions = [],
    mentorshipLeaders = []
  } = influencers;

  const getActiveList = () => {
    switch (activeCategory) {
      case "collab":
        return { list: topCollaborators, label: "Messages Sent", key: "messagesSent" };
      case "knowledge":
        return { list: knowledgeLeaders, label: "Wiki SOPs Created", key: "wikiCreated" };
      case "champions":
        return { list: communicationChampions, label: "Mentions Received", key: "mentionsReceived" };
      case "mentors":
        return { list: mentorshipLeaders, label: "Approved Mentorships", key: "mentorshipCount" };
      default:
        return { list: [], label: "Count", key: "" };
    }
  };

  const { list, label, key } = getActiveList();

  const getRankStyle = (index) => {
    switch (index) {
      case 0:
        return "bg-amber-500/10 text-amber-600 border-amber-500/20"; // Gold
      case 1:
        return "bg-slate-400/15 text-slate-500 border-slate-400/20"; // Silver
      case 2:
        return "bg-amber-700/10 text-amber-800 border-amber-800/20"; // Bronze
      default:
        return "bg-gray-100 dark:bg-gray-800 text-gray-500 border-gray-200 dark:border-gray-700";
    }
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="border-b border-gray-150/10 dark:border-gray-800/30 pb-4 mb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400">
              Collaboration & Influence Leaderboards
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-snug">
              Recognizing organizational network role models and knowledge sharing advocates.
            </p>
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex border-b border-gray-150/10 dark:border-gray-800/30 gap-1 mb-5 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: "collab", label: "Top Collaborators" },
            { id: "knowledge", label: "Knowledge Leaders" },
            { id: "champions", label: "Communication Champions" },
            { id: "mentors", label: "Mentorship Leaders" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`py-2 px-3.5 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat.id
                  ? "border-indigo-600 text-indigo-600 dark:text-indigo-400 font-extrabold"
                  : "border-transparent text-gray-500 hover:text-gray-750 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Ranks list */}
        <div className="space-y-3">
          {loading ? (
            Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="h-14 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-xl animate-pulse" />
            ))
          ) : list.length === 0 ? (
            <div className="py-12 text-center text-gray-400 dark:text-gray-500 uppercase tracking-widest font-black text-xs">
              No leadership data available
            </div>
          ) : (
            list.map((item, index) => (
              <div
                key={item.id}
                className="p-4 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-xl flex items-center justify-between gap-4 hover:border-indigo-500/20 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-all duration-200"
              >
                <div className="flex items-center gap-4.5 min-w-0">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs border ${getRankStyle(index)}`}>
                    #{index + 1}
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-gray-900 dark:text-white block truncate">{item.name}</span>
                    <span className="text-[9px] font-black text-indigo-650 dark:text-indigo-400 uppercase tracking-wider mt-0.5 block">
                      {item.department} • {item.team}
                    </span>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="text-[9px] font-black text-gray-450 dark:text-gray-500 uppercase tracking-wider block">{label}</span>
                  <span className="text-sm font-black text-gray-850 dark:text-gray-155">{item[key]}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
