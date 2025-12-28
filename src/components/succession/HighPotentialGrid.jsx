"use client";

import React from "react";

export default function HighPotentialGrid({ candidates = [], onSelectCandidate }) {
  const hipoCandidates = candidates.filter(
    c => c.successionTier === 'Strategic Successor' || c.successionTier === 'High Potential'
  );

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm text-left">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
            High Potential Employees (HiPo)
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Agents identified with exceptional leadership capabilities and high promotion readiness.
          </p>
        </div>
        <span className="text-xs font-black px-3 py-1 bg-rose-500/10 text-rose-600 dark:text-rose-455 border border-rose-500/20 rounded-xl">
          {hipoCandidates.length} Active HiPo
        </span>
      </div>

      {hipoCandidates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hipoCandidates.map((c) => {
            const name = c.agentId?.name || "Unknown Agent";
            const email = c.agentId?.email || "Unknown Email";
            const department = c.agentId?.department || "General Operations";
            const team = c.agentId?.team || "Default Team";

            return (
              <div 
                key={c._id}
                onClick={() => onSelectCandidate && onSelectCandidate(c)}
                className="bg-gray-50/30 dark:bg-gray-950/10 border border-gray-150/10 dark:border-gray-800/55 rounded-3xl p-6 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden group text-left"
              >
                <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-br from-indigo-500/5 to-pink-500/5 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
                
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${
                      c.successionTier === 'Strategic Successor' 
                        ? 'text-rose-600 bg-rose-500/10 border-rose-500/20' 
                        : 'text-amber-600 bg-amber-500/10 border-amber-500/20'
                    }`}>
                      {c.successionTier}
                    </span>
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest">
                      LdScore: <strong className="text-gray-900 dark:text-white">{c.leadershipScore}</strong>
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate flex items-center gap-1.5">
                    {name}
                    {c.isInfluencerRecommended && (
                      <span className="inline-flex items-center px-1 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 border border-indigo-500/20" title="High network influence recommendation">
                        ⚡ Lead Rec
                      </span>
                    )}
                  </h4>
                  <p className="text-[11px] text-gray-400 dark:text-gray-500 truncate mb-1">
                    {email}
                  </p>
                  <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 truncate mb-4">
                    {department} • {team}
                  </p>

                  <div className="text-left mb-4">
                    <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block mb-1.5">Target Succession Role</span>
                    <span className="text-xs font-black text-indigo-650 dark:text-indigo-400">
                      Future {c.targetRole}
                    </span>
                  </div>

                  {c.strengths?.length > 0 && (
                    <div className="text-left mb-2">
                      <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block mb-1.5">Key Strengths</span>
                      <div className="flex flex-wrap gap-1">
                        {c.strengths.slice(0, 2).map((s, idx) => (
                          <span 
                            key={idx}
                            className="text-[9px] font-semibold bg-white dark:bg-gray-900 border border-gray-150/10 dark:border-gray-800/40 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-md truncate max-w-[200px]"
                            title={s}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-150/10 dark:border-gray-800/30 flex justify-between items-center text-[10px] text-gray-400">
                  <span>Promotion Readiness</span>
                  <span className="font-bold text-gray-900 dark:text-white">{c.readinessScore}%</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-450 dark:text-gray-550 font-medium">
          No high potential candidates found in the system. Use the regeneration button to recalculate.
        </div>
      )}
    </div>
  );
}
