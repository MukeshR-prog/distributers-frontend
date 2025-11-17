"use client";

import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { io } from "socket.io-client";

import CommandCenterHeader from "./CommandCenterHeader";
import LiveMetricsGrid from "./LiveMetricsGrid";
import SystemHealthPanel from "./SystemHealthPanel";
import LiveActivityFeed from "./LiveActivityFeed";
import LiveAlertsPanel from "./LiveAlertsPanel";
import IncidentCenter from "./IncidentCenter";
import LiveCollaborationNotes from "./LiveCollaborationNotes";
import WarRoomActionCenter from "./WarRoomActionCenter";
import OperationsMap from "./OperationsMap";

export default function OperationsWarRoom() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [socketStatus, setSocketStatus] = useState("disconnected");
  const [lastUpdated, setLastUpdated] = useState(null);

  // States
  const [liveMetrics, setLiveMetrics] = useState(null);
  const [systemHealth, setSystemHealth] = useState(null);
  const [activeRisks, setActiveRisks] = useState([]);
  const [activeAlerts, setActiveAlerts] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [incidentsData, setIncidentsData] = useState({ incidents: [], stats: { openIncidents: 0, resolvedIncidents: 0, mttr: 0, severityBreakdown: { low: 0, medium: 0, high: 0, critical: 0 } } });
  const [notes, setNotes] = useState([]);
  const [actions, setActions] = useState([]);
  const [agents, setAgents] = useState([]);

  // Fetch initial HTTP states
  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const [overviewRes, incidentsRes, notesRes, actionsRes, agentsRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/overview`),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/incidents`),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/notes`),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/actions`),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/agents`)
      ]);

      const over = overviewRes.data.data;
      setLiveMetrics(over.liveMetrics);
      setSystemHealth(over.systemHealth);
      setActiveRisks(over.activeRisks);
      setActiveAlerts(over.activeAlerts || []);
      setRecentActivities(over.recentActivities || []);

      setIncidentsData(incidentsRes.data.data);
      setNotes(notesRes.data.data);
      setActions(actionsRes.data.data);
      setAgents(agentsRes.data.data?.agents || agentsRes.data.data || []);
      
      setLastUpdated(new Date());
      setError("");
    } catch (err) {
      console.error("[OperationsWarRoom] HTTP fetch error:", err);
      setError("Failed to load operations data: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  // Socket Connection useEffect
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!token || user.role !== "admin") return;

    const socket = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000", {
      auth: { token }
    });

    socket.on("connect", () => {
      setSocketStatus("connected");
      socket.emit("join", { userId: user._id || user.id, role: user.role });
    });

    socket.on("reconnecting", () => {
      setSocketStatus("reconnecting");
    });

    socket.on("disconnect", () => {
      setSocketStatus("disconnected");
    });

    // Register socket listeners
    socket.on("liveMetricsUpdate", (data) => {
      console.log("📡 Socket LiveMetricsUpdate received:", data);
      if (data.liveMetrics) setLiveMetrics(data.liveMetrics);
      if (data.systemHealth) {
        setSystemHealth(prev => {
          if (!prev) return null;
          // Prepend latest snapshot in history
          const hist = [...prev.history, data.systemHealth].slice(-24);
          return {
            current: data.systemHealth,
            history: hist,
            trendChanges: prev.trendChanges
          };
        });
      }
      if (data.correlatedAlerts) setActiveAlerts(data.correlatedAlerts);
      setLastUpdated(new Date());
    });

    socket.on("newUpdatedActivity", (act) => {
      console.log("📡 Socket newUpdatedActivity received:", act);
      setRecentActivities(prev => [act, ...prev].slice(0, 20));
      // Re-trigger live actions refresh to capture changes
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/actions`)
        .then(res => setActions(res.data.data))
        .catch(err => console.error("Error refreshing actions:", err));
    });

    socket.on("newAlert", (alert) => {
      console.log("📡 Socket newAlert received:", alert);
      // Prepend to activeAlerts list
      setActiveAlerts(prev => {
        // Avoid duplicate alerts matching rootCause
        const exists = prev.some(p => p.rootCause === alert.title);
        if (exists) return prev;
        return [{
          correlatedAlerts: [alert.title],
          affectedTeam: alert.affectedTeam,
          severity: alert.severity,
          rootCause: alert.title
        }, ...prev];
      });
      // Refresh incidents
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/incidents`)
        .then(res => setIncidentsData(res.data.data))
        .catch(err => console.error("Error refreshing incidents:", err));
    });

    socket.on("incidentUpdated", (updatedInc) => {
      console.log("📡 Socket incidentUpdated received:", updatedInc);
      setIncidentsData(prev => {
        const list = prev.incidents.map(inc => inc._id === updatedInc._id ? updatedInc : inc);
        // Recount open/resolved stats
        const open = list.filter(i => i.status !== "resolved").length;
        const resolved = list.filter(i => i.status === "resolved").length;
        return {
          incidents: list,
          stats: {
            ...prev.stats,
            openIncidents: open,
            resolvedIncidents: resolved
          }
        };
      });
    });

    socket.on("noteAdded", (note) => {
      console.log("📡 Socket noteAdded received:", note);
      setNotes(prev => [note, ...prev]);
    });

    socket.on("noteUpdated", (updatedNote) => {
      console.log("📡 Socket noteUpdated received:", updatedNote);
      setNotes(prev => prev.map(n => n._id === updatedNote._id ? updatedNote : n).sort((a,b) => b.isPinned - a.isPinned));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Update incident lifecycle state
  const handleUpdateIncident = async (id, updateBody) => {
    try {
      const res = await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/incidents/${id}`, updateBody);
      const updated = res.data.data;
      setIncidentsData(prev => {
        const list = prev.incidents.map(inc => inc._id === updated._id ? updated : inc);
        const open = list.filter(i => i.status !== "resolved").length;
        const resolved = list.filter(i => i.status === "resolved").length;
        return {
          incidents: list,
          stats: { ...prev.stats, openIncidents: open, resolvedIncidents: resolved }
        };
      });
    } catch (err) {
      console.error("Error updating incident status:", err);
      setError("Failed to update incident: " + (err.response?.data?.message || err.message));
    }
  };

  // Create new war room coordination note
  const handleCreateNote = async ({ message, incidentId }) => {
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/notes`, { message, incidentId });
      const created = res.data.data;
      setNotes(prev => [created, ...prev]);
    } catch (err) {
      console.error("Error creating note:", err);
      setError("Failed to post note: " + (err.response?.data?.message || err.message));
    }
  };

  // Toggle pinning notes
  const handleTogglePinNote = async (id) => {
    try {
      const res = await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/notes/${id}/pin`);
      const updated = res.data.data;
      setNotes(prev => prev.map(n => n._id === updated._id ? updated : n).sort((a,b) => b.isPinned - a.isPinned));
    } catch (err) {
      console.error("Error pinning note:", err);
      setError("Failed to pin note: " + (err.response?.data?.message || err.message));
    }
  };

  // Manual Escalate alert
  const handleEscalateAlert = async (alert) => {
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/incidents`, {
        title: alert.rootCause,
        incidentType: alert.alertType || "SLA Incident",
        severity: alert.severity || "high",
        status: "open",
        sourceAlertId: alert.affectedTeam
      });
      // Refresh incidents
      const incidentsRes = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/command-center/incidents`);
      setIncidentsData(incidentsRes.data.data);
    } catch (err) {
      console.error("Error manual escalating alert:", err);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-28 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
        <div className="grid grid-cols-5 gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-24 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
          ))}
        </div>
        <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/25 rounded-2xl text-xs font-black text-rose-600 dark:text-rose-400 uppercase tracking-wider">
          ⚠️ {error}
        </div>
      )}

      <CommandCenterHeader 
        socketStatus={socketStatus} 
        lastUpdated={lastUpdated} 
        activeUsers={systemHealth?.current?.activeUsers || 0}
      />

      <LiveMetricsGrid metrics={liveMetrics} />

      <SystemHealthPanel systemHealth={systemHealth} />

      {/* Tri-Column Split: Activities, Alerts, Action Center */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <LiveAlertsPanel 
          alerts={activeAlerts} 
          onEscalate={handleEscalateAlert} 
        />
        <LiveActivityFeed 
          activities={recentActivities} 
        />
        <WarRoomActionCenter 
          actions={actions} 
        />
      </div>

      {/* Incidents Center & Notes Board Split Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <IncidentCenter 
          incidentData={incidentsData} 
          onUpdateStatus={handleUpdateIncident}
          agents={agents}
        />
        <LiveCollaborationNotes 
          notes={notes}
          incidents={incidentsData.incidents.filter(i => i.status !== "resolved")}
          onCreateNote={handleCreateNote}
          onTogglePin={handleTogglePinNote}
        />
      </div>

      <OperationsMap activeRisks={activeRisks} />
    </div>
  );
}
