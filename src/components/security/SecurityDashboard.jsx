"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";

import SecurityOverview from "./SecurityOverview";
import SecurityEventsTable from "./SecurityEventsTable";
import RoleManagement from "./RoleManagement";
import AccessReviewPanel from "./AccessReviewPanel";
import SecurityInsights from "./SecurityInsights";

export default function SecurityDashboard() {
  const [activeSubTab, setActiveSubTab] = useState("overview"); // "overview" | "roles" | "review" | "audit"
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [metrics, setMetrics] = useState({});
  const [events, setEvents] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [roles, setRoles] = useState([]);
  const [users, setUsers] = useState([]);

  const fetchSecurityData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const [dashboardRes, accessRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/security/dashboard`),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/security/access-review`)
      ]);

      const payload = dashboardRes.data.data;
      setMetrics(payload.securityMetrics || {});
      setEvents(payload.securityEvents || []);
      setAlerts(payload.riskIndicators || []);
      setRecommendations(payload.securityRecommendations || []);
      setRoles(payload.roleTemplates || []);

      setUsers(accessRes.data.data || []);
      setError("");
    } catch (err) {
      console.error("[SecurityDashboard] Fetch error:", err);
      setError("Failed to load security governance data: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSecurityData();
  }, []);

  const handleScanNow = async () => {
    setScanning(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/security/scan`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess(res.data.message || "Threat scanning completed successfully.");
      
      // Refresh
      await fetchSecurityData();
      
      setTimeout(() => setSuccess(""), 4000);
    } catch (err) {
      console.error("[SecurityDashboard] Scan error:", err);
      setError("Failed to run threat scan: " + (err.response?.data?.message || err.message));
      setTimeout(() => setError(""), 4000);
    } finally {
      setScanning(false);
    }
  };

  const handleCreateRole = async (roleData) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/security/roles`, roleData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess("Custom role template created successfully!");
      setRoles(prev => [...prev, res.data.data]);
      setTimeout(() => setSuccess(""), 4000);
      
      fetchSecurityData();
    } catch (err) {
      console.error("Create role error:", err);
      setError("Failed to create role template: " + (err.response?.data?.message || err.message));
      setTimeout(() => setError(""), 4000);
    }
  };

  const handleUpdateRole = async (id, roleData) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/security/roles/${id}`, roleData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess("Role template updated successfully!");
      setRoles(prev => prev.map(r => r._id === id ? res.data.data : r));
      setTimeout(() => setSuccess(""), 4000);
      
      fetchSecurityData();
    } catch (err) {
      console.error("Update role error:", err);
      setError("Failed to update role template: " + (err.response?.data?.message || err.message));
      setTimeout(() => setError(""), 4000);
    }
  };

  const handleDeleteRole = async (id) => {
    if (!window.confirm("Are you sure you want to delete this custom template?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/security/roles/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess("Role template deleted successfully!");
      setRoles(prev => prev.filter(r => r._id !== id));
      setTimeout(() => setSuccess(""), 4000);
      
      fetchSecurityData();
    } catch (err) {
      console.error("Delete role error:", err);
      setError("Failed to delete role: " + (err.response?.data?.message || err.message));
      setTimeout(() => setError(""), 4000);
    }
  };

  const handleUpdateUserAccess = async (userId, accessData) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/security/access-review/${userId}`,
        accessData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setUsers(prev => prev.map(u => u._id === userId ? res.data.data : u));
      
      // Refresh metrics
      const dashboardRes = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/security/dashboard`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMetrics(dashboardRes.data.data.securityMetrics || {});
      setAlerts(dashboardRes.data.data.riskIndicators || []);
      setRecommendations(dashboardRes.data.data.securityRecommendations || []);
      setEvents(dashboardRes.data.data.securityEvents || []);
    } catch (err) {
      console.error("Access change error:", err);
      setError("Failed to update user access parameters: " + (err.response?.data?.message || err.message));
      setTimeout(() => setError(""), 4000);
      throw err;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-28 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
        <div className="grid grid-cols-2 gap-6">
          <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
          <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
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

      {/* Sub-tab Navigation */}
      <div className="flex border-b border-gray-200 dark:border-gray-800 gap-1 mb-4 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab("overview")}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === "overview"
              ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
              : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
          }`}
        >
          Security Overview
        </button>
        <button
          onClick={() => setActiveSubTab("roles")}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === "roles"
              ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
              : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
          }`}
        >
          Role Management
        </button>
        <button
          onClick={() => setActiveSubTab("review")}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === "review"
              ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
              : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
          }`}
        >
          Access Reviews
        </button>
        <button
          onClick={() => setActiveSubTab("audit")}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === "audit"
              ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
              : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
          }`}
        >
          Security Audit Trail
        </button>
      </div>

      {activeSubTab === "overview" && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <SecurityOverview metrics={metrics} />
          <SecurityInsights
            alerts={alerts}
            recommendations={recommendations}
            onScanNow={handleScanNow}
            scanning={scanning}
          />
        </div>
      )}

      {activeSubTab === "roles" && (
        <div className="animate-in fade-in duration-200">
          <RoleManagement
            roles={roles}
            onCreateRole={handleCreateRole}
            onUpdateRole={handleUpdateRole}
            onDeleteRole={handleDeleteRole}
          />
        </div>
      )}

      {activeSubTab === "review" && (
        <div className="animate-in fade-in duration-200">
          <AccessReviewPanel
            users={users}
            roles={roles}
            onUpdateUserAccess={handleUpdateUserAccess}
          />
        </div>
      )}

      {activeSubTab === "audit" && (
        <div className="animate-in fade-in duration-200">
          <SecurityEventsTable events={events} loading={loading} />
        </div>
      )}
    </div>
  );
}
