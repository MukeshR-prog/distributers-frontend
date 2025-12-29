"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import ExecutiveBriefing from "./ExecutiveBriefing";
import PriorityInsightsPanel from "./PriorityInsightsPanel";
import RecommendationCard from "./RecommendationCard";
import RecommendationTimeline from "./RecommendationTimeline";

export default function WorkforceIntelligenceDashboard() {
  const [activeSubTab, setActiveSubTab] = useState("briefing"); // "briefing" | "recommendations" | "timeline"
  const [loading, setLoading] = useState(false);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [insights, setInsights] = useState({});
  const [criticalRecommendations, setCriticalRecommendations] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [timeline, setTimeline] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const [dashRes, recRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/workforce-intelligence/dashboard`, { headers }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/workforce-intelligence/recommendations`, { headers })
      ]);

      if (dashRes.data.success) {
        const { insights: rawInsights, criticalRecommendations: rawCritical, timeline: rawTimeline } = dashRes.data.data;
        setInsights(rawInsights || {});
        setCriticalRecommendations(rawCritical || []);
        setTimeline(rawTimeline || []);
      }

      if (recRes.data.success) {
        setRecommendations(recRes.data.data || []);
      }
    } catch (err) {
      console.error("Error loading workforce intelligence data:", err);
      setError("Failed to load workforce intelligence metrics: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAccept = async (id) => {
    setProcessingId(id);
    setError("");
    setSuccess("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/workforce-intelligence/${id}/accept`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setSuccess("Recommendation accepted successfully!");
        // Refresh statistics
        await fetchData();
      }
    } catch (err) {
      console.error("Error accepting recommendation:", err);
      setError("Failed to accept recommendation: " + (err.response?.data?.message || err.message));
    } finally {
      setProcessingId(null);
    }
  };

  const handleDismiss = async (id) => {
    setProcessingId(id);
    setError("");
    setSuccess("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/workforce-intelligence/${id}/dismiss`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setSuccess("Recommendation dismissed successfully.");
        // Refresh statistics
        await fetchData();
      }
    } catch (err) {
      console.error("Error dismissing recommendation:", err);
      setError("Failed to dismiss recommendation: " + (err.response?.data?.message || err.message));
    } finally {
      setProcessingId(null);
    }
  };

  const handleRegenerate = async () => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/workforce-intelligence/regenerate`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setSuccess(`Workforce recommendations recalculated successfully (Generated ${response.data.data.count} items).`);
        await fetchData();
      }
    } catch (err) {
      console.error("Error regenerating recommendations:", err);
      setError("Failed to regenerate recommendations: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 w-full text-left">
      {/* Alerts notification */}
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-250 dark:border-red-900/30 text-red-800 dark:text-red-400 rounded-2xl flex justify-between items-center transition-all">
          <span className="text-xs font-semibold">{error}</span>
          <button onClick={() => setError("")} className="text-red-650 dark:text-red-400 font-black text-sm">Dismiss</button>
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/30 text-green-800 dark:text-green-400 rounded-2xl flex justify-between items-center transition-all">
          <span className="text-xs font-semibold">{success}</span>
          <button onClick={() => setSuccess("")} className="text-green-650 dark:text-green-455 font-black text-sm">Dismiss</button>
        </div>
      )}

      {/* Header controls bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm">
        <div className="flex border-b border-gray-100 dark:border-gray-850 gap-1 overflow-x-auto w-full md:w-auto">
          <button
            onClick={() => setActiveSubTab("briefing")}
            className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeSubTab === "briefing"
                ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            }`}
          >
            Executive Briefing
          </button>
          
          <button
            onClick={() => setActiveSubTab("recommendations")}
            className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeSubTab === "recommendations"
                ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            }`}
          >
            All Recommendations
          </button>

          <button
            onClick={() => setActiveSubTab("timeline")}
            className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeSubTab === "timeline"
                ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            }`}
          >
            Action Timeline Log
          </button>
        </div>

        <button
          onClick={handleRegenerate}
          disabled={loading}
          className="w-full md:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4}></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Regenerating...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H17" />
              </svg>
              Regenerate Recommendations
            </>
          )}
        </button>
      </div>

      {/* Main panel displays based on tab selections */}
      {loading && recommendations.length === 0 ? (
        <div className="bg-white/85 dark:bg-gray-900/85 border border-gray-250/20 dark:border-gray-800/40 rounded-3xl p-16 text-center animate-pulse flex flex-col items-center justify-center min-h-[360px]">
          <svg className="animate-spin h-7 w-7 text-indigo-500 mb-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4}></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-xs font-black text-gray-400 uppercase tracking-widest block">Loading Intelligence Engine...</span>
        </div>
      ) : (
        <div className="space-y-8">
          {activeSubTab === "briefing" && (
            <>
              <ExecutiveBriefing insights={insights} />
              <PriorityInsightsPanel 
                insights={insights} 
                criticalRecommendations={criticalRecommendations}
                onAccept={handleAccept}
                onDismiss={handleDismiss}
                processingId={processingId}
              />
            </>
          )}

          {activeSubTab === "recommendations" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-black uppercase tracking-wider text-gray-850 dark:text-gray-255">
                  Strategic Recommendations
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Full list of calculated recommendations sorted by confidence rating.
                </p>
              </div>

              {recommendations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendations.map((rec) => (
                    <RecommendationCard
                      key={rec._id}
                      recommendation={rec}
                      onAccept={handleAccept}
                      onDismiss={handleDismiss}
                      processingId={processingId}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-16 text-center text-xs font-bold text-gray-400 dark:text-gray-500">
                  No active recommendations in the system queue. Select 'Regenerate Recommendations' to perform a calculation run.
                </div>
              )}
            </div>
          )}

          {activeSubTab === "timeline" && (
            <RecommendationTimeline timeline={timeline} />
          )}
        </div>
      )}
    </div>
  );
}
