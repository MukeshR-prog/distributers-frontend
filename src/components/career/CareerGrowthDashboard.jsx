"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import PromotionReadinessCard from "./PromotionReadinessCard";
import CareerRoadmap from "./CareerRoadmap";
import PromotionChecklist from "./PromotionChecklist";
import CareerInsights from "./CareerInsights";

export default function CareerGrowthDashboard() {
  const [profile, setProfile] = useState(null);
  const [snapshot, setSnapshot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async (isRegenerate = false) => {
    if (isRegenerate) {
      setRegenerating(true);
    } else {
      setLoading(true);
    }
    setError("");

    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      if (isRegenerate) {
        const regenRes = await axios.post("/api/career/regenerate", {}, { headers });
        if (regenRes.data.success) {
          setSnapshot(regenRes.data.snapshot);
        }
        
        // Reload profile details to match
        const profileRes = await axios.get("/api/career/profile", { headers });
        if (profileRes.data.success) {
          setProfile(profileRes.data.profile);
        }
      } else {
        const [profileRes, readinessRes] = await Promise.all([
          axios.get("/api/career/profile", { headers }),
          axios.get("/api/career/readiness", { headers })
        ]);

        if (profileRes.data.success) {
          setProfile(profileRes.data.profile);
        }
        if (readinessRes.data.success) {
          setSnapshot(readinessRes.data.snapshot);
        }
      }
    } catch (err) {
      console.error("Error loading career progression stats:", err);
      setError(err.response?.data?.message || "Failed to load career progression data.");
    } finally {
      setLoading(false);
      setRegenerating(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm animate-pulse h-28" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-3xl animate-pulse h-80" />
            <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-3xl animate-pulse h-80" />
          </div>
          <div className="space-y-6">
            <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-3xl animate-pulse h-80" />
            <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-3xl animate-pulse h-80" />
          </div>
        </div>
      </div>
    );
  }

  const user = profile?.user || {};
  const stats = profile?.careerStats || {};

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Welcome/Tier Info panel */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-center gap-4 text-left">
          <div className="h-14 w-14 bg-indigo-500/10 text-indigo-500 rounded-2xl flex items-center justify-center shadow-sm shrink-0 border border-indigo-500/20">
            <span className="text-3xl">🚀</span>
          </div>
          <div>
            <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
              Career progression workspace
            </h2>
            <p className="text-xs text-gray-400 dark:text-gray-550 font-semibold mt-1">
              Your Current Tier: <span className="text-indigo-650 dark:text-indigo-400 font-extrabold">{stats.careerLevel || "Associate Agent"}</span> (Level {user.level || 1})
            </p>
          </div>
        </div>

        <button
          onClick={() => fetchData(true)}
          disabled={regenerating}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-650/40 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer self-start md:self-auto shadow-sm shadow-indigo-600/15"
        >
          {regenerating ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Regenerating Plan...
            </>
          ) : (
            <>
              🔄 Regenerate Snapshot
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 dark:bg-rose-955/20 border border-rose-250/20 text-rose-800 dark:text-rose-400 text-xs font-bold rounded-2xl text-left">
          {error}
        </div>
      )}

      {/* Main workspace layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="flex flex-col gap-6">
          <PromotionReadinessCard
            score={snapshot?.readinessScore || 0}
            level={snapshot?.readinessLevel || "Emerging Talent"}
            estimatedDate={snapshot?.estimatedPromotionDate}
            loading={regenerating}
          />
          <PromotionChecklist
            completed={snapshot?.completedRequirements || []}
            pending={snapshot?.pendingRequirements || []}
            targetRole={snapshot?.nextRole || "Professional Agent"}
            loading={regenerating}
          />
        </div>

        <div className="flex flex-col gap-6">
          <CareerRoadmap
            weeklyPlan={snapshot?.weeklyImprovementPlan || []}
            certifications={snapshot?.recommendedCertifications || []}
            skills={snapshot?.missingSkills || []}
            loading={regenerating}
          />
          <CareerInsights
            strengths={snapshot?.strengths || []}
            improvementAreas={snapshot?.improvementAreas || []}
            leadershipGoals={snapshot?.leadershipGoals || []}
            loading={regenerating}
          />
        </div>
      </div>
    </div>
  );
}
