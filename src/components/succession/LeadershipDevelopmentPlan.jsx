"use client";

import React from "react";

export default function LeadershipDevelopmentPlan({ candidate = null }) {
  if (!candidate) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex items-center justify-center h-full min-h-[300px]">
        <p className="text-xs font-semibold text-gray-400 dark:text-gray-500">
          Select a candidate from the pipeline or leaderboard to view their Leadership Development Plan.
        </p>
      </div>
    );
  }

  const {
    strengths = [],
    developmentAreas = [],
    recommendationReason = "",
    estimatedReadinessDate,
    targetRole = "Team Lead",
    developmentRecommendations = {}
  } = candidate;

  const name = candidate.agentId?.name || "Selected Agent";
  const team = candidate.agentId?.team || "Default Team";

  const recs = developmentRecommendations && Object.keys(developmentRecommendations).length > 0
    ? developmentRecommendations
    : {
        leadershipTraining: "Participate in conflict resolution, task prioritization, and queue oversight training.",
        communicationTraining: "Lead status updates in team channels and active operations discussions.",
        projectOwnershipGoals: "Take ownership of complex task distribution sets and SLA breach prevention.",
        mentorshipGoals: "Mentor newer agents and guide them through operational queue issues."
      };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm text-left space-y-6 h-full flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start border-b border-gray-150/10 dark:border-gray-800/30 pb-4 mb-4">
          <div className="text-left">
            <h3 className="text-sm font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Leadership Development Plan
            </h3>
            <h4 className="text-base font-bold text-gray-900 dark:text-white mt-1">
              {name}
            </h4>
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold">
              {team} • Target: Future {targetRole}
            </span>
          </div>
          <div className="text-right flex flex-col text-[10px]">
            <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">Est. Readiness</span>
            <span className="text-xs font-bold text-gray-900 dark:text-white mt-0.5">
              {estimatedReadinessDate ? new Date(estimatedReadinessDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' }) : "TBD"}
            </span>
          </div>
        </div>

        {recommendationReason && (
          <div className="p-4 bg-indigo-500/[0.02] border border-indigo-500/10 rounded-2xl mb-4 text-left">
            <span className="text-[9px] font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400 block mb-1">Recommendation Overview</span>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              {recommendationReason}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="text-left">
            <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-450 block mb-2">Identified Strengths</span>
            {strengths.length > 0 ? (
              <ul className="text-xs text-gray-550 dark:text-gray-400 list-disc list-inside space-y-1">
                {strengths.map((s, idx) => (
                  <li key={idx} className="leading-relaxed">{s}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-gray-400 italic">No evaluated strengths listed.</p>
            )}
          </div>

          <div className="text-left">
            <span className="text-[9px] font-black uppercase tracking-widest text-rose-600 dark:text-rose-455 block mb-2">Focus Development Areas</span>
            {developmentAreas.length > 0 ? (
              <ul className="text-xs text-gray-550 dark:text-gray-400 list-disc list-inside space-y-1">
                {developmentAreas.map((a, idx) => (
                  <li key={idx} className="leading-relaxed">{a}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-gray-400 italic">No evaluated growth areas listed.</p>
            )}
          </div>
        </div>

        <div className="border-t border-gray-150/10 dark:border-gray-800/30 pt-4 text-left">
          <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 block mb-3">Actionable Developmental Tracks</span>
          <div className="space-y-3.5">
            <div className="flex gap-3">
              <div className="h-6 w-6 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5">L</div>
              <div>
                <span className="text-xs font-bold text-gray-900 dark:text-white block">Leadership Training</span>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed mt-0.5">{recs.leadershipTraining}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-6 w-6 bg-emerald-500/10 text-emerald-650 dark:text-emerald-450 rounded-lg flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5">C</div>
              <div>
                <span className="text-xs font-bold text-gray-900 dark:text-white block">Communication Training</span>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed mt-0.5">{recs.communicationTraining}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-6 w-6 bg-amber-500/10 text-amber-650 dark:text-amber-450 rounded-lg flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5">P</div>
              <div>
                <span className="text-xs font-bold text-gray-900 dark:text-white block">Project Ownership Goals</span>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed mt-0.5">{recs.projectOwnershipGoals}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-6 w-6 bg-rose-500/10 text-rose-650 dark:text-rose-455 rounded-lg flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5">M</div>
              <div>
                <span className="text-xs font-bold text-gray-900 dark:text-white block">Mentorship Goals</span>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed mt-0.5">{recs.mentorshipGoals}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
