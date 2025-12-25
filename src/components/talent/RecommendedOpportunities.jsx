"use client";

import React from "react";
import OpportunityCard from "./OpportunityCard";

export default function RecommendedOpportunities({ 
  recommendations = [], 
  applications = [], 
  onApply, 
  applyingId, 
  loading = false 
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-3xl animate-pulse h-80" />
        ))}
      </div>
    );
  }

  // Filter recommendations to show top-ranked matching ones (match >= 60%)
  const topRecommendations = recommendations.filter(r => r.matchPercentage >= 60);

  return (
    <div className="space-y-6">
      <div className="text-left">
        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          AI Suggested Assignments
        </h3>
        <p className="text-xs text-gray-400 dark:text-gray-550 font-semibold mt-1">
          Opportunities specifically matched to your dynamic profile, credentials, and achievements.
        </p>
      </div>

      {topRecommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topRecommendations.map((rec) => {
            const opp = rec.opportunity || {};
            const hasApplied = applications.some(app => app.opportunityId?._id === opp._id || app.opportunityId === opp._id);

            return (
              <OpportunityCard
                key={opp._id}
                opportunity={opp}
                matchPercentage={rec.matchPercentage}
                missingRequirements={rec.missingRequirements}
                hasApplied={hasApplied}
                onApply={onApply}
                applying={applyingId === opp._id}
              />
            );
          })}
        </div>
      ) : (
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-12 text-center shadow-sm">
          <span className="text-3xl block mb-3">🧩</span>
          <h4 className="text-base font-bold text-gray-800 dark:text-gray-200">No high-match recommendations found</h4>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 max-w-sm mx-auto">
            Complete certifications in the Learning Center or boost your career readiness metrics to unlock targeted projects.
          </p>
        </div>
      )}
    </div>
  );
}
