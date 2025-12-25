"use client";

import React from "react";

export default function OpportunityCard({ 
  opportunity = {}, 
  matchPercentage = 0, 
  missingRequirements = [], 
  hasApplied = false, 
  onApply, 
  applying = false 
}) {
  const {
    _id,
    title,
    description,
    category,
    requiredSkills = [],
    minimumReadinessScore = 0,
    rewardPoints = 100
  } = opportunity;

  const getCategoryStyle = (cat) => {
    switch (cat) {
      case 'PROJECT':
        return 'text-blue-600 bg-blue-500/10 border-blue-500/20';
      case 'MENTORSHIP':
        return 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20';
      case 'LEADERSHIP':
        return 'text-violet-600 bg-violet-500/10 border-violet-500/20';
      case 'SPECIAL_ASSIGNMENT':
        return 'text-amber-600 bg-amber-500/10 border-amber-500/20';
      default:
        return 'text-teal-600 bg-teal-500/10 border-teal-500/20';
    }
  };

  const isEligible = missingRequirements.length === 0;

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full relative overflow-hidden group">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-32 h-32 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-full blur-2xl transform translate-x-8 -translate-y-8 pointer-events-none" />

      <div>
        <div className="flex justify-between items-start mb-4">
          <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${getCategoryStyle(category)}`}>
            {category}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Match:</span>
            <span className={`text-xs font-black px-2 py-0.5 rounded-full border ${
              matchPercentage >= 80 
                ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' 
                : matchPercentage >= 60 
                ? 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20' 
                : 'text-gray-500 bg-gray-500/10 border-gray-500/20'
            }`}>
              {matchPercentage}%
            </span>
          </div>
        </div>

        <h3 className="text-base font-bold text-gray-900 dark:text-white mt-1 leading-snug text-left">
          {title}
        </h3>
        
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed text-left">
          {description}
        </p>

        {/* Required skills */}
        {requiredSkills.length > 0 && (
          <div className="mt-4 text-left">
            <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block mb-2">Required Skills</span>
            <div className="flex flex-wrap gap-1.5">
              {requiredSkills.map((skill, idx) => (
                <span 
                  key={idx} 
                  className="text-[10px] font-bold bg-gray-150/15 dark:bg-gray-800/40 text-gray-650 dark:text-gray-450 border border-gray-200/20 dark:border-gray-700/20 px-2 py-0.5 rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div>
        {/* Requirements warning if any */}
        {!isEligible && !hasApplied && (
          <div className="mt-4 p-3 bg-rose-500/[0.03] border border-rose-500/10 rounded-2xl text-left">
            <span className="text-[9px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-455 block mb-1">Unmet Requirements:</span>
            <ul className="text-[10px] text-gray-500 dark:text-gray-400 list-disc list-inside space-y-0.5">
              {missingRequirements.map((req, idx) => (
                <li key={idx} className="leading-snug">{req}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Footer controls */}
        <div className="mt-6 pt-4 border-t border-gray-150/15 dark:border-gray-800/30 flex items-center justify-between">
          <div className="text-left">
            <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block">Rewards</span>
            <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">{rewardPoints} pts</span>
          </div>

          {hasApplied ? (
            <span className="px-4 py-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 border border-emerald-500/20 rounded-xl text-xs font-bold flex items-center gap-1">
              ✓ Applied
            </span>
          ) : (
            <button
              onClick={() => onApply(_id)}
              disabled={applying || !isEligible}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                isEligible 
                  ? 'bg-indigo-650 hover:bg-indigo-700 text-white border-transparent cursor-pointer shadow-sm shadow-indigo-650/10' 
                  : 'bg-gray-100 dark:bg-gray-850 text-gray-400 border-gray-250/20 dark:border-gray-800/40 cursor-not-allowed'
              }`}
            >
              {applying ? 'Applying...' : 'Apply Now'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
