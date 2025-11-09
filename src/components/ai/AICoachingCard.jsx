"use client";

import React, { useState, useEffect } from "react";
import RecommendationList from "./RecommendationList";

export default function AICoachingCard({ agents = [] }) {
  const [selectedAgentId, setSelectedAgentId] = useState("");
  const [coachingData, setCoachingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadCoachingData = async (agentId) => {
    if (!agentId) {
      setCoachingData(null);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/ai/coaching/${agentId}`);
      const data = await response.json();
      if (data.success) {
        setCoachingData(data);
      } else {
        setError(data.message || "Failed to load coaching data.");
      }
    } catch (err) {
      setError("Network error loading coaching insights.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (agents.length > 0 && !selectedAgentId) {
      setSelectedAgentId(agents[0]._id || agents[0].agentId);
    }
  }, [agents]);

  useEffect(() => {
    if (selectedAgentId) {
      loadCoachingData(selectedAgentId);
    }
  }, [selectedAgentId]);

  const getConfidenceLevel = (score) => {
    if (score >= 80) return { label: "High Confidence", style: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50" };
    if (score >= 50) return { label: "Medium Confidence", style: "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-450 border-amber-200 dark:border-amber-900/50" };
    return { label: "Low Confidence", style: "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-450 border-rose-200 dark:border-rose-900/50" };
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
      {/* Header Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800 gap-4 mb-6">
        <div>
          <h3 className="text-lg font-black text-gray-900 dark:text-white tracking-tight">Agent Performance Coaching</h3>
          <p className="text-xs text-gray-550 dark:text-gray-400">Targeted AI strengths, weaknesses, and improvement items.</p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="agent-select" className="text-xs font-bold text-gray-500 dark:text-gray-400 whitespace-nowrap">
            Select Agent:
          </label>
          <select
            id="agent-select"
            value={selectedAgentId}
            onChange={(e) => setSelectedAgentId(e.target.value)}
            className="text-xs font-bold bg-gray-50 dark:bg-gray-850 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 rounded-xl px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer"
          >
            {agents.map((agent) => (
              <option key={agent._id || agent.agentId} value={agent._id || agent.agentId}>
                {agent.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && (
        <div className="space-y-4 animate-pulse">
          <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-1/4"></div>
          <div className="h-20 bg-gray-250 dark:bg-gray-850 rounded"></div>
          <div className="h-28 bg-gray-200 dark:bg-gray-800 rounded"></div>
        </div>
      )}

      {error && (
        <div className="bg-rose-50/50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/30 text-rose-800 dark:text-rose-400 p-6 rounded-xl text-center font-bold text-xs">
          {error}
        </div>
      )}

      {!loading && !error && coachingData && (
        <div className="space-y-6">
          {/* Metadata badges */}
          <div className="flex flex-wrap items-center gap-2 mb-4 bg-gray-50 dark:bg-gray-850/30 p-3 rounded-xl border border-gray-150/50 dark:border-gray-800/50">
            <span className="text-xxs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide mr-2">
              Coaching Diagnostics:
            </span>

            {coachingData.source === "ai" ? (
              <span className="px-2.5 py-0.5 text-xxs font-black bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50 rounded-full">
                ✨ AI Generated
              </span>
            ) : (
              <span className="px-2.5 py-0.5 text-xxs font-black bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-full">
                ⚙️ Rule-Based Fallback
              </span>
            )}

            <span className={`px-2.5 py-0.5 text-xxs font-black border rounded-full ${getConfidenceLevel(coachingData.confidence).style}`}>
              {getConfidenceLevel(coachingData.confidence).label} ({coachingData.confidence}% Score)
            </span>

            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-550 bg-gray-50 dark:bg-gray-850 px-2.5 py-0.5 border border-gray-150 dark:border-gray-800 rounded-full">
              {coachingData.cachedMinutesAgo > 0 ? `Cached ${coachingData.cachedMinutesAgo}m ago` : "Generated just now"}
            </span>
          </div>

          {/* Coaching Reviews text */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50/50 dark:bg-gray-850/20 p-5 rounded-xl border border-gray-150/50 dark:border-gray-800/40">
              <span className="text-xxs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-widest block mb-2">Performance Summary & Review</span>
              <p className="text-xs font-semibold text-gray-900 dark:text-white leading-relaxed whitespace-pre-wrap">
                {coachingData.summary}
              </p>
            </div>

            <div className="bg-gray-50/50 dark:bg-gray-850/20 p-5 rounded-xl border border-gray-150/50 dark:border-gray-800/40">
              <span className="text-xxs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-widest block mb-2">Detailed Coaching Analysis & Reasoning</span>
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {coachingData.reasoning}
              </p>
            </div>
          </div>

          {/* Actions List */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
            <h4 className="text-sm font-bold text-gray-950 dark:text-white mb-4">Recommended Actions for Agent</h4>
            <RecommendationList recommendations={coachingData.recommendations} />
          </div>
        </div>
      )}
    </div>
  );
}
