"use client";

import React from "react";

export default function LeadershipScoreCard({ 
  leadershipScore = 0, 
  successionTier = "Emerging Leader", 
  readinessScore = 0,
  influenceScore,
  isInfluencerRecommended
}) {
  const getTierColor = (tier) => {
    switch (tier) {
      case 'Strategic Successor':
        return 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20';
      case 'High Potential':
        return 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'Leadership Ready':
        return 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      default:
        return 'text-teal-600 dark:text-teal-400 bg-teal-500/10 border-teal-500/20';
    }
  };

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (leadershipScore / 100) * circumference;

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center relative overflow-hidden h-full">
      <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-full blur-xl pointer-events-none" />
      
      <span className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4 block w-full text-left">
        Leadership Scorecard
      </span>

      <div className="relative flex items-center justify-center w-36 h-36 mb-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="72"
            cy="72"
            r={radius}
            className="stroke-gray-100 dark:stroke-gray-800"
            strokeWidth="10"
            fill="transparent"
          />
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke={`url(#gauge-gradient-${successionTier.replace(/\s+/g, '-')})`}
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id={`gauge-gradient-${successionTier.replace(/\s+/g, '-')}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: successionTier === 'Strategic Successor' ? '#f43f5e' : successionTier === 'High Potential' ? '#f59e0b' : successionTier === 'Leadership Ready' ? '#6366f1' : '#14b8a6' }} />
              <stop offset="100%" style={{ stopColor: successionTier === 'Strategic Successor' ? '#ef4444' : successionTier === 'High Potential' ? '#f97316' : successionTier === 'Leadership Ready' ? '#8b5cf6' : '#10b981' }} />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{leadershipScore}</span>
          <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">of 100</span>
        </div>
      </div>

      <div className="text-center w-full mt-2">
        <span className={`inline-flex px-3 py-1 text-xs font-black uppercase tracking-wider rounded-xl border ${getTierColor(successionTier)} mb-3`}>
          {successionTier}
        </span>
        
        {influenceScore !== undefined ? (
          <div className="grid grid-cols-2 gap-3 w-full">
            <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-950/40 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl p-3">
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-black uppercase tracking-wider text-gray-450 dark:text-gray-500">Readiness</span>
                <span className="text-xs font-black text-gray-900 dark:text-white">{readinessScore}%</span>
              </div>
              <span className={`h-2 w-2 rounded-full flex-shrink-0 ${readinessScore >= 80 ? 'bg-emerald-500' : readinessScore >= 60 ? 'bg-indigo-500' : 'bg-amber-500'}`} />
            </div>
            
            <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-950/40 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl p-3">
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-black uppercase tracking-wider text-gray-450 dark:text-gray-500">Influence</span>
                <span className="text-xs font-black text-gray-900 dark:text-white">{influenceScore} / 100</span>
              </div>
              <span className={`h-2 w-2 rounded-full flex-shrink-0 ${influenceScore >= 70 ? 'bg-indigo-500 animate-pulse' : 'bg-gray-400'}`} />
            </div>
          </div>
        ) : (
          <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-950/40 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl p-3 w-full">
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-450 dark:text-gray-500">Readiness Score</span>
              <span className="text-sm font-black text-gray-900 dark:text-white">{readinessScore}%</span>
            </div>
            <span className={`h-2.5 w-2.5 rounded-full ${readinessScore >= 80 ? 'bg-emerald-500' : readinessScore >= 60 ? 'bg-indigo-500' : 'bg-amber-500'}`} />
          </div>
        )}

        {isInfluencerRecommended && (
          <div className="w-full mt-3 p-3 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 dark:border-indigo-500/30 rounded-2xl text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-8 h-8 bg-indigo-500/10 rounded-full blur-md" />
            <span className="text-[9px] font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400 flex items-center justify-center gap-1">
              <svg className="w-3.5 h-3.5 text-indigo-500 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Future Team Lead Candidate
            </span>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold mt-1 leading-normal">
              Recommended due to high network influence and strong cross-department collaboration.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
