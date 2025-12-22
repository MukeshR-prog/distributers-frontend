"use client";

import React, { useState, useEffect } from "react";

const STANDARD_PROMPTS = [
  { id: "p1", category: "Task Management", text: "How should I prioritize my remaining tasks today?" },
  { id: "p2", category: "Task Management", text: "Give me a summary of tasks assigned to me this week." },
  { id: "p3", category: "Performance Improvement", text: "Analyze my recent productivity grade and suggest weaknesses to fix." },
  { id: "p4", category: "Performance Improvement", text: "What actions can I take to improve my average resolution speed?" },
  { id: "p5", category: "SLA Rescue", text: "Which tasks are at immediate risk of breaching their SLA deadline?" },
  { id: "p6", category: "SLA Rescue", text: "Draft a plan to clear my overdue task queue by end of shift." },
  { id: "p7", category: "Communication", text: "Draft a follow-up email requesting urgent details for my critical record." },
  { id: "p8", category: "Communication", text: "Write a call script to resolve a stuck pending customer file." },
  { id: "p9", category: "Daily Planning", text: "Generate a step-by-step execution schedule for my shift today." },
  { id: "p10", category: "Daily Planning", text: "What should be my target achievements and goals focus today?" },
  { id: "p11", category: "Productivity Optimization", text: "Recommend a schedule of preferred working hours to maximize completion rate." },
  { id: "p12", category: "Productivity Optimization", text: "How do my streak progress and point balance map against milestone rewards?" }
];

function PromptLibrary({ onSelectPrompt }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [recents, setRecents] = useState([]);

  useEffect(() => {
    // Load favorites/recents from localStorage on mount
    try {
      const favs = localStorage.getItem("copilot_fav_prompts");
      const recs = localStorage.getItem("copilot_rec_prompts");
      if (favs) setFavorites(JSON.parse(favs));
      if (recs) setRecents(JSON.parse(recs));
    } catch (e) {
      console.warn("localStorage loading failed: ", e);
    }
  }, []);

  const saveFavorites = (newFavs) => {
    setFavorites(newFavs);
    try {
      localStorage.setItem("copilot_fav_prompts", JSON.stringify(newFavs));
    } catch (e) {
      console.warn(e);
    }
  };

  const saveRecents = (newRecs) => {
    setRecents(newRecs);
    try {
      localStorage.setItem("copilot_rec_prompts", JSON.stringify(newRecs));
    } catch (e) {
      console.warn(e);
    }
  };

  const handleToggleFavorite = (promptId, e) => {
    e.stopPropagation();
    if (favorites.includes(promptId)) {
      saveFavorites(favorites.filter(id => id !== promptId));
    } else {
      saveFavorites([...favorites, promptId]);
    }
  };

  const handleExecutePrompt = (promptText, promptId) => {
    // Add to recents
    const filtered = recents.filter(p => p.id !== promptId);
    const updatedRecs = [{ id: promptId, text: promptText }, ...filtered].slice(0, 5);
    saveRecents(updatedRecs);
    
    onSelectPrompt(promptText);
  };

  const categories = ["All", "Task Management", "Performance Improvement", "SLA Rescue", "Communication", "Daily Planning", "Productivity Optimization"];

  // Filter prompts
  const filteredPrompts = STANDARD_PROMPTS.filter(p => {
    const matchesSearch = p.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="w-full bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full flex flex-col text-left">
      <div className="pb-3 border-b border-gray-150 dark:border-gray-850">
        <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Smart Prompt Library
        </h4>
        <p className="text-[10px] text-gray-500 font-bold">
          One-click prompt suggestions to trigger AI operational assistance
        </p>
      </div>

      {/* Search and Category Filters */}
      <div className="mt-3.5 space-y-2.5">
        <input
          type="text"
          placeholder="Search prompts library..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3.5 py-2 text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white transition-all"
        />

        <div className="flex gap-1.5 overflow-x-auto scrollbar-none pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg border whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-xs"
                  : "bg-transparent border-gray-200 dark:border-gray-800 text-gray-550 hover:bg-gray-50 dark:hover:bg-gray-850 dark:text-gray-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Recents list if available */}
      {recents.length > 0 && selectedCategory === "All" && !searchTerm && (
        <div className="mt-4">
          <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 pl-1 block mb-2">
            Recently Executed
          </span>
          <div className="space-y-1.5">
            {recents.map((rec) => (
              <div
                key={rec.id}
                onClick={() => handleExecutePrompt(rec.text, rec.id)}
                className="py-2 px-3 text-xs font-bold text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 bg-gray-50/30 dark:bg-gray-950/20 hover:bg-indigo-500/[0.04] border border-transparent hover:border-indigo-500/10 rounded-xl cursor-pointer transition-all flex items-center justify-between"
              >
                <span className="truncate pr-4">{rec.text}</span>
                <span className="text-[10px]">↩</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Library List */}
      <div className="mt-4 flex-grow overflow-y-auto max-h-[220px] scrollbar-thin pr-1 space-y-2">
        <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 pl-1 block">
          Prompts Catalog
        </span>
        
        {filteredPrompts.length === 0 ? (
          <div className="text-center py-6 text-xs text-gray-400 font-bold border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
            No matching prompts found.
          </div>
        ) : (
          filteredPrompts.map((p) => {
            const isFav = favorites.includes(p.id);
            return (
              <div
                key={p.id}
                onClick={() => handleExecutePrompt(p.text, p.id)}
                className="p-3 text-xs font-bold bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800/80 hover:border-indigo-500/20 hover:bg-indigo-500/[0.02] rounded-2xl cursor-pointer transition-all flex items-center justify-between group"
              >
                <div className="flex-1 min-w-0 pr-4">
                  <span className="text-[8px] font-black uppercase bg-gray-100 dark:bg-gray-800 text-gray-500 px-1.5 py-0.5 rounded tracking-wider block w-fit mb-1.5">
                    {p.category}
                  </span>
                  <p className="text-gray-700 dark:text-gray-300 leading-normal">{p.text}</p>
                </div>
                
                {/* Favorite star */}
                <button
                  onClick={(e) => handleToggleFavorite(p.id, e)}
                  className="p-1 rounded-lg text-gray-300 hover:text-amber-500 dark:text-gray-700 dark:hover:text-amber-500 transition-colors shrink-0"
                >
                  <svg
                    className={`w-4 h-4 ${isFav ? "fill-amber-500 text-amber-500" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.252.583 1.828l-3.978 2.89a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.978-2.89a1 1 0 00-1.176 0l-3.978 2.89c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118l-3.978-2.89c-.776-.575-.375-1.828.583-1.828h4.907a1 1 0 00.95-.69l1.519-4.674z"
                    />
                  </svg>
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default PromptLibrary;
