"use client";

import React, { useState } from "react";

export default function CourseCatalog({ courses = [], onEnroll, onComplete, loading }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeDifficulty, setActiveDifficulty] = useState("All");

  const categories = ["All", "Operations", "Leadership", "Communication", "Customer Service", "Analytics", "Management", "Technical"];
  const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (c.skills && c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));
    const matchesCategory = activeCategory === "All" || c.category === activeCategory;
    const matchesDifficulty = activeDifficulty === "All" || c.difficulty === activeDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const getDifficultyBadge = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      case "Intermediate":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      case "Advanced":
        return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20";
      default:
        return "bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20";
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Search & Filters */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-grow">
            <label htmlFor="course-search" className="sr-only">Search courses, skills...</label>
            <input
              id="course-search"
              type="text"
              placeholder="Search courses, skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2.5 text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50/50 dark:bg-gray-955 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="difficulty-filter" className="sr-only">Filter by Difficulty</label>
            <select
              id="difficulty-filter"
              value={activeDifficulty}
              onChange={(e) => setActiveDifficulty(e.target.value)}
              className="text-xs font-bold border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 bg-gray-50/50 dark:bg-gray-955 text-gray-800 dark:text-gray-200 cursor-pointer focus:outline-none"
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 mt-4 overflow-x-auto scrollbar-none py-1">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-200 cursor-pointer whitespace-nowrap border ${
                activeCategory === cat
                  ? "bg-indigo-650 text-white border-transparent shadow-sm"
                  : "bg-gray-50/50 dark:bg-gray-950 text-gray-650 dark:text-gray-400 border-gray-150/15 dark:border-gray-850 hover:bg-gray-100/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Courses List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-60 bg-white/85 dark:bg-gray-900/85 backdrop-blur-md rounded-3xl border border-gray-200/50 dark:border-gray-800/50 animate-pulse" />
          ))
        ) : (
          filteredCourses.map((c) => (
            <div
              key={c._id}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-200 text-left min-h-[220px]"
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-3">
                  <span className="text-[9px] font-black uppercase text-indigo-650 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-md">
                    {c.category}
                  </span>
                  <span className={`text-[9px] font-black uppercase border px-2 py-0.5 rounded-md ${getDifficultyBadge(c.difficulty)}`}>
                    {c.difficulty}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1 mb-2">
                  {c.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 mb-4 leading-relaxed">
                  {c.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {c.skills?.map((s, idx) => (
                    <span key={idx} className="text-[9px] font-bold text-gray-600 dark:text-gray-405 bg-gray-100/50 dark:bg-gray-850 px-2 py-0.5 rounded border border-transparent dark:border-gray-800/50">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-[10px] text-gray-400 dark:text-gray-500 font-bold mb-4">
                  <span>⏱️ {c.durationHours} Hours</span>
                  <span>🏆 {c.pointsReward} Reward Points</span>
                </div>

                {c.enrollmentStatus === "COMPLETED" ? (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl py-2 text-center flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                    <span>✓ Completed</span>
                    {c.score > 0 && <span className="text-[10px]">({c.score}%)</span>}
                  </div>
                ) : c.enrollmentStatus === "IN_PROGRESS" ? (
                  <button
                    onClick={() => onComplete(c._id)}
                    className="w-full bg-emerald-650 hover:bg-emerald-700 text-white rounded-2xl py-2 px-3 text-xs font-bold text-center cursor-pointer transition-colors shadow-sm"
                  >
                    Take Quiz & Complete
                  </button>
                ) : (
                  <button
                    onClick={() => onEnroll(c._id)}
                    className="w-full bg-indigo-650 hover:bg-indigo-700 text-white rounded-2xl py-2 px-3 text-xs font-bold text-center cursor-pointer transition-colors shadow-sm"
                  >
                    Enroll Course
                  </button>
                )}
              </div>
            </div>
          ))
        )}

        {!loading && filteredCourses.length === 0 && (
          <div className="col-span-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-12 text-center shadow-sm">
            <span className="text-3xl block mb-3 animate-bounce">📚</span>
            <h4 className="text-base font-bold text-gray-850 dark:text-gray-200">
              No Courses Match Filters
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Try adjusting your search keywords or category filters to locate active LMS course paths.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
