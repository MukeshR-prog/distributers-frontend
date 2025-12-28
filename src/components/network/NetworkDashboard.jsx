"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";

import NetworkHealthCard from "./NetworkHealthCard";
import InfluencerLeaderboard from "./InfluencerLeaderboard";
import TeamConnectivityMatrix from "./TeamConnectivityMatrix";
import OrganizationalRiskPanel from "./OrganizationalRiskPanel";

export default function NetworkDashboard() {
  const [loading, setLoading] = useState(true);
  const [recalculating, setRecalculating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [dashboardData, setDashboardData] = useState(null);
  const [influencers, setInfluencers] = useState(null);
  const [risks, setRisks] = useState(null);
  const [teamsData, setTeamsData] = useState(null);

  const fetchNetworkData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const [dashRes, influencersRes, risksRes, teamsRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/network/dashboard`, { headers }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/network/influencers`, { headers }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/network/risks`, { headers }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/network/teams`, { headers })
      ]);

      if (dashRes.data.success) setDashboardData(dashRes.data.data);
      if (influencersRes.data.success) setInfluencers(influencersRes.data.data);
      if (risksRes.data.success) setRisks(risksRes.data.data);
      if (teamsRes.data.success) setTeamsData(teamsRes.data.data);
      
      setError("");
    } catch (err) {
      console.error("Error loading ONI data:", err);
      setError("Failed to load network intelligence: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNetworkData();
  }, []);

  const handleRecalculate = async () => {
    setRecalculating(true);
    setError("");
    setSuccess("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/network/recalculate`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        setSuccess("Network synergy indices recalculated and logged successfully!");
        setTimeout(() => setSuccess(""), 4500);
        await fetchNetworkData();
      }
    } catch (err) {
      console.error("Recalculation error:", err);
      setError("Recalculation failed: " + (err.response?.data?.message || err.message));
    } finally {
      setRecalculating(false);
    }
  };

  if (loading && !dashboardData) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl animate-pulse" />
          <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl animate-pulse" />
        </div>
        <div className="h-72 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300 w-full text-left">
      {/* Alert Notices */}
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/25 rounded-2xl text-xs font-black text-rose-600 dark:text-rose-455 uppercase tracking-wider">
          ⚠️ {error}
        </div>
      )}

      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl text-xs font-black text-emerald-600 dark:text-emerald-450 uppercase tracking-wider">
          ✓ {success}
        </div>
      )}

      {/* Recalculate Action Header Banner */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">Live Synergy Engine Scans</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold leading-relaxed mt-0.5">
            Recalculate collaboration graph centralities, isolated nodes, knowledge creation siloing, and inter-team matrices.
          </p>
        </div>
        <button
          onClick={handleRecalculate}
          disabled={recalculating}
          className="px-5 py-2.5 bg-indigo-650 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-2xl font-bold text-xs shadow-md transition-all whitespace-nowrap self-start md:self-auto cursor-pointer"
        >
          {recalculating ? "Calculating synergy graph..." : "Run Synergy Scan"}
        </button>
      </div>

      {/* Health score and Risks Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-5">
          <NetworkHealthCard data={dashboardData} loading={recalculating} />
        </div>
        <div className="xl:col-span-7">
          <OrganizationalRiskPanel risks={risks} loading={recalculating} />
        </div>
      </div>

      {/* Matrix and Leaderboards Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
        <TeamConnectivityMatrix data={teamsData} loading={recalculating} />
        <InfluencerLeaderboard influencers={influencers} loading={recalculating} />
      </div>
    </div>
  );
}
