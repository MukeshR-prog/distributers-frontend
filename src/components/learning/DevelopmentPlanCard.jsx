"use client";

import React from "react";

export default function DevelopmentPlanCard({ plan, loading = false, onRegenerate }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-96" />
    );
  }

  if (!plan) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-8 text-center shadow-sm">
        <span className="text-3xl block mb-3">📋</span>
        <h4 className="text-base font-bold text-gray-800 dark:text-gray-200">No active development plan found</h4>
        <button
          onClick={onRegenerate}
          className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold transition-all"
        >
          Generate Development Plan
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full relative overflow-hidden group">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-2xl transform translate-x-8 -translate-y-8 pointer-events-none" />

      <div>
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
              AI Personalized Plan
            </span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1">
              Growth & Action Plan
            </h3>
          </div>
          <button
            onClick={onRegenerate}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-bold transition-colors cursor-pointer border border-gray-200/20 dark:border-gray-700/20"
          >
            🔄 Regenerate
          </button>
        </div>

        {/* Level Progression Indicator */}
        <div className="bg-gray-50/50 dark:bg-gray-950/20 border border-gray-150/15 dark:border-gray-800/30 rounded-2xl p-4 mb-6">
          <div className="flex items-center justify-between text-xs font-bold">
            <div className="text-left">
              <span className="text-[9px] text-gray-400 dark:text-gray-500 block uppercase tracking-wider">Current Tier</span>
              <span className="text-gray-800 dark:text-gray-200">{plan.currentLevel}</span>
            </div>
            <div className="text-indigo-550 dark:text-indigo-455 text-lg font-black shrink-0 px-3">
              ➔
            </div>
            <div className="text-right">
              <span className="text-[9px] text-gray-400 dark:text-gray-500 block uppercase tracking-wider">Target Tier</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-bold">{plan.targetLevel}</span>
            </div>
          </div>
        </div>

        {/* Skill Gaps & Strengths */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Strengths */}
          <div className="bg-emerald-500/[0.03] border border-emerald-500/10 rounded-2xl p-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1">
              💪 Strengths
            </h4>
            <ul className="text-xs text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
              {plan.strengths?.map((str, idx) => (
                <li key={idx} className="leading-snug">{str}</li>
              ))}
              {(!plan.strengths || plan.strengths.length === 0) && (
                <li className="italic text-gray-405">Maintained consistent workflow</li>
              )}
            </ul>
          </div>

          {/* Skill Gaps */}
          <div className="bg-rose-500/[0.03] border border-rose-500/10 rounded-2xl p-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-rose-600 dark:text-rose-455 mb-2 flex items-center gap-1">
              ⚠️ Skill Gaps
            </h4>
            <ul className="text-xs text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
              {plan.skillGaps?.map((gap, idx) => (
                <li key={idx} className="leading-snug">{gap}</li>
              ))}
              {(!plan.skillGaps || plan.skillGaps.length === 0) && (
                <li className="italic text-gray-405">No urgent gaps detected</li>
              )}
            </ul>
          </div>
        </div>

        {/* Recommended Skills */}
        <div className="mb-6">
          <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
            Skills to Develop
          </h4>
          <div className="flex flex-wrap gap-2">
            {plan.recommendedSkills?.map((skill, idx) => (
              <span 
                key={idx} 
                className="text-xs bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full font-bold"
              >
                🎯 {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Recommended Paths */}
        <div>
          <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
            Suggested Syllabus Courses
          </h4>
          <div className="flex flex-wrap gap-2">
            {plan.recommendedCourses?.map((course, idx) => (
              <span 
                key={idx} 
                className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-gray-700/50 px-3 py-1 rounded-full font-bold"
              >
                📚 {course}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      {/* Suggestions and Timeline Footer */}
      <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-850">
        <p className="text-xs text-gray-450 dark:text-gray-500 italic">
          💡 Suggestion: {plan.careerSuggestions?.[0] || "Review recommended learning paths daily."}
        </p>
      </div>
    </div>
  );
}
