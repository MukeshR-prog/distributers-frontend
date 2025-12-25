"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import RecommendedOpportunities from "./RecommendedOpportunities";
import OpportunityCard from "./OpportunityCard";
import ApplicationTracker from "./ApplicationTracker";

export default function TalentMarketplaceDashboard() {
  const [opportunities, setOpportunities] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyingId, setApplyingId] = useState(null);
  const [activeSubTab, setActiveSubTab] = useState("recommended"); // "recommended" | "all" | "applications"
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const [oppRes, recRes, appRes] = await Promise.all([
        axios.get("/api/talent-marketplace/opportunities", { headers }),
        axios.get("/api/talent-marketplace/recommended", { headers }),
        axios.get("/api/talent-marketplace/applications", { headers })
      ]);

      if (oppRes.data.success) {
        setOpportunities(oppRes.data.opportunities);
      }
      if (recRes.data.success) {
        setRecommendations(recRes.data.recommendations);
      }
      if (appRes.data.success) {
        setApplications(appRes.data.applications);
      }
    } catch (err) {
      console.error("Error loading marketplace data:", err);
      setError(err.response?.data?.message || "Failed to load talent marketplace opportunities.");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (opportunityId) => {
    setApplyingId(opportunityId);
    setError("");
    setSuccess("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const res = await axios.post(`/api/talent-marketplace/apply/${opportunityId}`, {}, { headers });
      if (res.data.success) {
        setSuccess(res.data.message || "Application submitted successfully!");
        // Refresh application state
        const appRes = await axios.get("/api/talent-marketplace/applications", { headers });
        if (appRes.data.success) {
          setApplications(appRes.data.applications);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to apply for opportunity.");
    } finally {
      setApplyingId(null);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4 text-left">
          <div className="h-14 w-14 bg-indigo-500/10 text-indigo-500 rounded-2xl flex items-center justify-center shadow-sm shrink-0 border border-indigo-500/20">
            <span className="text-3xl">💼</span>
          </div>
          <div>
            <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
              Talent Marketplace
            </h2>
            <p className="text-xs text-gray-400 dark:text-gray-550 font-semibold mt-1">
              Apply for internal assignments, leadership training, and cross-team challenges.
            </p>
          </div>
        </div>
        
        <button
          onClick={fetchData}
          disabled={loading}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-650/40 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto shadow-sm shadow-indigo-600/15"
        >
          {loading ? 'Refreshing...' : '🔄 Refresh Listings'}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 dark:bg-rose-955/20 border border-rose-250/20 text-rose-800 dark:text-rose-455 text-xs font-bold rounded-2xl text-left">
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-955/20 border border-emerald-250/20 text-emerald-850 dark:text-emerald-450 text-xs font-bold rounded-2xl text-left">
          {success}
        </div>
      )}

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-800 mb-6 self-start w-full sm:w-auto overflow-x-auto scrollbar-none">
        {["recommended", "all", "applications"].map((subTab) => (
          <button
            key={subTab}
            onClick={() => {
              setActiveSubTab(subTab);
              setError("");
              setSuccess("");
            }}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeSubTab === subTab
                ? "border-indigo-600 text-indigo-700 dark:text-indigo-400"
                : "border-transparent text-gray-555 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            {subTab === "recommended"
              ? "Recommended Opportunities"
              : subTab === "all"
              ? "All Opportunities"
              : "Applications Tracker"}
          </button>
        ))}
      </div>

      {/* Sub-tab Rendering */}
      <div>
        {activeSubTab === "recommended" && (
          <RecommendedOpportunities
            recommendations={recommendations}
            applications={applications}
            onApply={handleApply}
            applyingId={applyingId}
            loading={loading}
          />
        )}

        {activeSubTab === "all" && (
          <div className="space-y-6">
            <div className="text-left">
              <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
                Available Opportunities
              </h3>
              <p className="text-xs text-gray-400 dark:text-gray-550 font-semibold mt-1">
                Browse through all active postings and check prerequisite checklist gates.
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-3xl animate-pulse h-80" />
                ))}
              </div>
            ) : opportunities.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {opportunities.map((opp) => {
                  const hasApplied = applications.some(app => app.opportunityId?._id === opp._id || app.opportunityId === opp._id);
                  
                  // Extract matching details from recommendations
                  const matchingRec = recommendations.find(r => r.opportunity?._id === opp._id);
                  const matchPercent = matchingRec ? matchingRec.matchPercentage : 50;
                  const missingReqs = matchingRec ? matchingRec.missingRequirements : [];

                  return (
                    <OpportunityCard
                      key={opp._id}
                      opportunity={opp}
                      matchPercentage={matchPercent}
                      missingRequirements={missingReqs}
                      hasApplied={hasApplied}
                      onApply={handleApply}
                      applying={applyingId === opp._id}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-12 text-center shadow-sm">
                <span className="text-3xl block mb-3">📭</span>
                <h4 className="text-base font-bold text-gray-800 dark:text-gray-200">No active opportunities found</h4>
              </div>
            )}
          </div>
        )}

        {activeSubTab === "applications" && (
          <ApplicationTracker
            applications={applications}
            loading={loading}
          />
        )}
      </div>
    </div>
  );
}
