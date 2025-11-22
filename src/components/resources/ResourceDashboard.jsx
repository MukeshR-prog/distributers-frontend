"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";

import TeamManagement from "./TeamManagement";
import ResourceAllocationBoard from "./ResourceAllocationBoard";
import AllocationPlanner from "./AllocationPlanner";
import CrossTeamTransfers from "./CrossTeamTransfers";
import AllocationInsights from "./AllocationInsights";

export default function ResourceDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [teams, setTeams] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [agents, setAgents] = useState([]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const [allocationsRes, agentsRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/resources/allocations`),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/agents`)
      ]);

      const payload = allocationsRes.data.data;
      setTeams(payload.teams || []);
      setAllocations(payload.allocations || []);
      setRecommendations(payload.recommendations || []);

      setAgents(agentsRes.data.data?.agents || agentsRes.data.data || []);
      setError("");
    } catch (err) {
      console.error("[ResourceDashboard] Fetch failure:", err);
      setError("Failed to load resource allocations: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCreateTeam = async (teamData) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/resources/teams`, teamData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess("Team registered successfully!");
      setTeams(prev => [...prev, res.data.data]);
      setTimeout(() => setSuccess(""), 4000);
      
      // Refresh to recalculate averages
      fetchDashboardData();
    } catch (err) {
      console.error("Create team failure:", err);
      setError("Failed to register team: " + (err.response?.data?.message || err.message));
    }
  };

  const handleUpdateTeam = async (id, teamData) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/resources/teams/${id}`, teamData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess("Team updated successfully!");
      setTeams(prev => prev.map(t => t._id === id ? res.data.data : t));
      setTimeout(() => setSuccess(""), 4000);
      
      fetchDashboardData();
    } catch (err) {
      console.error("Update team failure:", err);
      setError("Failed to update team: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteTeam = async (id) => {
    if (!window.confirm("Are you sure you want to delete this team?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/resources/teams/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess("Team deleted successfully!");
      setTeams(prev => prev.filter(t => t._id !== id));
      setTimeout(() => setSuccess(""), 4000);

      fetchDashboardData();
    } catch (err) {
      console.error("Delete team failure:", err);
      setError("Failed to delete team: " + (err.response?.data?.message || err.message));
    }
  };

  const handleCreatePlan = async (planData) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/resources/plans`, planData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess("Allocation plan registered as Draft!");
      setAllocations(prev => [res.data.data, ...prev]);
      setTimeout(() => setSuccess(""), 4000);
    } catch (err) {
      console.error("Create plan failure:", err);
      setError("Failed to register plan: " + (err.response?.data?.message || err.message));
    }
  };

  const handleUpdatePlanStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/resources/plans/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setSuccess(`Allocation plan marked as ${status}!`);
      setTimeout(() => setSuccess(""), 4000);
      
      fetchDashboardData();
    } catch (err) {
      console.error("Update plan status failure:", err);
      setError("Failed to update plan status: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-28 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
        <div className="grid grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-44 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/25 rounded-2xl text-xs font-black text-rose-600 dark:text-rose-450 uppercase tracking-wider">
          ⚠️ {error}
        </div>
      )}

      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl text-xs font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
          ✓ {success}
        </div>
      )}

      <ResourceAllocationBoard teams={teams} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <AllocationPlanner teams={teams} onCreatePlan={handleCreatePlan} />
        <AllocationInsights teams={teams} recommendations={recommendations} />
      </div>

      <CrossTeamTransfers 
        recommendations={recommendations} 
        plans={allocations} 
        onUpdateStatus={handleUpdatePlanStatus}
      />

      <TeamManagement 
        teams={teams} 
        agents={agents} 
        onCreateTeam={handleCreateTeam}
        onUpdateTeam={handleUpdateTeam}
        onDeleteTeam={handleDeleteTeam}
      />
    </div>
  );
}
