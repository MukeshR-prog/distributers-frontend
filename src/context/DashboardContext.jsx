"use client";

import React, { createContext, useState, useEffect, useCallback } from "react";
import axios from "axios";

export const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  const [bootstrapData, setBootstrapData] = useState({
    summary: null,
    planner: null,
    analytics: null,
    coaching: null,
    gamification: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBootstrapData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
      const response = await axios.get(`${apiUrl}/api/agent-copilot/bootstrap`, { headers });
      
      if (response.data && response.data.success) {
        setBootstrapData({
          summary: response.data.summary,
          planner: response.data.planner,
          analytics: response.data.analytics,
          coaching: response.data.coaching,
          gamification: response.data.gamification,
        });
      } else {
        throw new Error(response.data?.message || "Failed to fetch bootstrap data");
      }
    } catch (err) {
      console.error("Dashboard bootstrap error:", err);
      setError(err.message || "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Only fetch if token exists (agent logged in)
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
      fetchBootstrapData();
    } else {
      setLoading(false);
    }
  }, [fetchBootstrapData]);

  return (
    <DashboardContext.Provider
      value={{
        ...bootstrapData,
        loading,
        error,
        refreshBootstrap: fetchBootstrapData,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}
