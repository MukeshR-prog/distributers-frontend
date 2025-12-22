"use client";

import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import CopilotSidebar from "./CopilotSidebar";
import CopilotChat from "./CopilotChat";
import DailyFocusPanel from "./DailyFocusPanel";
import SmartRecommendations from "./SmartRecommendations";
import TaskPriorityBoard from "./TaskPriorityBoard";
import ProductivitySnapshot from "./ProductivitySnapshot";

function CopilotWorkspace({ onNavigateTab, agentData }) {
  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [summaryData, setSummaryData] = useState(null);
  const [plannerData, setPlannerData] = useState(null);
  
  // Stats dependencies
  const [analytics, setAnalytics] = useState(null);
  const [gamification, setGamification] = useState(null);
  const [coaching, setCoaching] = useState(null);

  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [chatSending, setChatSending] = useState(false);
  const [focusLoading, setFocusLoading] = useState(false);
  const [plannerLoading, setPlannerLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);

  const [error, setError] = useState("");

  const getHeaders = () => {
    const token = localStorage.getItem("token") || "";
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  // 1. Fetch sessions
  const fetchSessions = async (selectId = null) => {
    setSessionsLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-copilot/history`,
        { headers: getHeaders() }
      );
      if (response.data.success) {
        const list = response.data.sessions || [];
        setSessions(list);
        if (list.length > 0) {
          const currentId = selectId || list[0]._id;
          setActiveSessionId(currentId);
          const activeSess = list.find(s => s._id === currentId);
          setMessages(activeSess ? activeSess.messages : []);
        } else {
          setActiveSessionId(null);
          setMessages([]);
        }
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load conversation history.");
    } finally {
      setSessionsLoading(false);
    }
  };

  // 2. Fetch daily summary and focus objectives
  const fetchDailySummary = async () => {
    setFocusLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-copilot/summary`,
        { headers: getHeaders() }
      );
      if (response.data.success) {
        setSummaryData(response.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFocusLoading(false);
    }
  };

  // 3. Fetch smart recommendations and planner board
  const fetchSmartPlanner = async () => {
    setPlannerLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-copilot/recommendations`,
        { headers: getHeaders() }
      );
      if (response.data.success) {
        setPlannerData(response.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPlannerLoading(false);
    }
  };

  // 4. Fetch productivity metrics snapshot
  const fetchProductivityStats = async () => {
    setStatsLoading(true);
    try {
      const [analyticsRes, gamificationRes, coachingRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-workspace/analytics`, { headers: getHeaders() }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/gamification/profile`, { headers: getHeaders() }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-ai/coaching`, { headers: getHeaders() })
      ]);

      if (analyticsRes.data.success) setAnalytics(analyticsRes.data);
      if (gamificationRes.data.success) setGamification(gamificationRes.data);
      if (coachingRes.data.success) setCoaching(coachingRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
    fetchDailySummary();
    fetchSmartPlanner();
    fetchProductivityStats();
  }, []);

  const handleSendMessage = async (text) => {
    setChatSending(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-copilot/chat`,
        { message: text, sessionId: activeSessionId },
        { headers: getHeaders() }
      );
      if (response.data.success) {
        const updatedSession = response.data.session;
        setMessages(updatedSession.messages);
        
        // Refresh session list to update titles/orders
        fetchSessions(updatedSession._id);
        
        // Trigger a stats/planner refresh in case prompt updated state
        fetchSmartPlanner();
        fetchDailySummary();
      }
    } catch (err) {
      console.error(err);
      setError("Failed to send prompt to assistant.");
    } finally {
      setChatSending(false);
    }
  };

  const handleCreateNewSession = () => {
    setActiveSessionId(null);
    setMessages([]);
  };

  const handleRenameSession = async (sessionId, newTitle) => {
    try {
      const response = await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-copilot/session/${sessionId}/title`,
        { title: newTitle },
        { headers: getHeaders() }
      );
      if (response.data.success) {
        fetchSessions(activeSessionId);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleTogglePinSession = async (sessionId) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-copilot/session/${sessionId}/pin`,
        {},
        { headers: getHeaders() }
      );
      if (response.data.success) {
        fetchSessions(activeSessionId);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteSession = async (sessionId) => {
    try {
      const response = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-copilot/session/${sessionId}`,
        { headers: getHeaders() }
      );
      if (response.data.success) {
        fetchSessions();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectSession = (id) => {
    setActiveSessionId(id);
    const active = sessions.find(s => s._id === id);
    setMessages(active ? active.messages : []);
  };

  const handleStatusUpdate = async (recordId, status) => {
    try {
      const response = await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/distributions/records/${recordId}/status`,
        { status },
        { headers: getHeaders() }
      );
      if (response.data.success) {
        alert("Task status updated successfully!");
        fetchSmartPlanner();
        fetchProductivityStats();
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update task status: " + (err.response?.data?.message || err.message));
    }
  };

  const activeSession = sessions.find(s => s._id === activeSessionId);

  return (
    <div className="w-full flex flex-col gap-6 animate-in fade-in duration-300">
      {/* Search / Session alerts bar */}
      {error && (
        <div className="p-4 bg-rose-50 dark:bg-rose-955/20 border border-rose-200 dark:border-rose-900/30 text-rose-800 dark:text-rose-450 rounded-2xl flex justify-between items-center text-xs font-bold">
          <span>{error}</span>
          <button onClick={() => setError("")} className="text-rose-500 hover:text-rose-700 cursor-pointer font-black">✕</button>
        </div>
      )}

      {/* Grid Layout Orchestrator */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Row 1 Left: Sidebar Conversation List */}
        <div className="lg:col-span-1 h-full lg:sticky lg:top-24">
          <CopilotSidebar
            sessions={sessions}
            activeSessionId={activeSessionId}
            onSelectSession={handleSelectSession}
            onCreateNewSession={handleCreateNewSession}
            onRenameSession={handleRenameSession}
            onDeleteSession={handleDeleteSession}
            onTogglePinSession={handleTogglePinSession}
            loading={sessionsLoading}
          />
        </div>

        {/* Row 1 Center-Right: Chat Assistant */}
        <div className="lg:col-span-3">
          <CopilotChat
            messages={messages}
            onSendMessage={handleSendMessage}
            currentUserName={agentData?.name}
            sending={chatSending}
            activeSessionTitle={activeSession?.title}
          />
        </div>

        {/* Row 2: Daily Focus and Smart Recommendations */}
        <div className="lg:col-span-2">
          <DailyFocusPanel summaryData={summaryData} loading={focusLoading} />
        </div>
        <div className="lg:col-span-2">
          <SmartRecommendations
            plannerData={plannerData}
            onNavigateTab={onNavigateTab}
            onStatusUpdate={handleStatusUpdate}
            loading={plannerLoading}
          />
        </div>

        {/* Row 3: Priority Board and Productivity Snapshot */}
        <div className="lg:col-span-3">
          <TaskPriorityBoard
            plannerData={plannerData}
            onNavigateTab={onNavigateTab}
            onStatusUpdate={handleStatusUpdate}
            loading={plannerLoading}
          />
        </div>
        <div className="lg:col-span-1">
          <ProductivitySnapshot
            analytics={analytics}
            gamification={gamification}
            coaching={coaching}
            loading={statsLoading}
          />
        </div>
      </div>
    </div>
  );
}

export default CopilotWorkspace;
