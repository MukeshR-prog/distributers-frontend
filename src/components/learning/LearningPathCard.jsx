"use client";

import React from "react";

export default function LearningPathCard({ path, onSelect }) {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "medium":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "hard":
        return "bg-rose-500/10 text-rose-500 border-rose-500/20";
      default:
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    }
  };

  return (
    <div 
      className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden group cursor-pointer"
      onClick={() => onSelect(path)}
    >
      {/* Decorative gradient overlay */}
      <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-xl transform translate-x-4 -translate-y-4 group-hover:scale-125 transition-transform duration-500" />

      <div>
        <div className="flex justify-between items-start mb-4">
          <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border tracking-wider ${getDifficultyColor(path.difficulty)}`}>
            {path.difficulty}
          </span>
          <div className="flex gap-2">
            {path.isCertified && (
              <span className="text-xs bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded-full font-bold">
                🏆 Certified
              </span>
            )}
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors duration-200">
          {path.name}
        </h3>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 line-clamp-3">
          {path.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {path.tags?.map((tag, idx) => (
            <span key={idx} className="text-[10px] bg-gray-100 dark:bg-gray-850 text-gray-600 dark:text-gray-400 border border-gray-200/30 dark:border-gray-800/30 px-2 py-0.5 rounded-md">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        {/* Progress Section */}
        <div className="mb-4">
          <div className="flex justify-between text-xs font-semibold mb-1 text-gray-500 dark:text-gray-450">
            <span>Progress</span>
            <span>{path.completionPercentage || 0}%</span>
          </div>
          <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full bg-gradient-to-r ${
                path.completionPercentage === 100 
                  ? "from-emerald-500 to-teal-500" 
                  : "from-indigo-500 to-purple-500"
              } transition-all duration-500`}
              style={{ width: `${path.completionPercentage || 0}%` }}
            />
          </div>
        </div>

        <div className="flex justify-between items-center text-xs text-gray-400 dark:text-gray-500 pt-2 border-t border-gray-100 dark:border-gray-850">
          <span className="flex items-center gap-1">
            ⏱️ {path.estimatedHours}h Est.
          </span>
          <span className="flex items-center gap-1">
            📚 {path.modules?.length || 0} Modules
          </span>
        </div>
      </div>
    </div>
  );
}
