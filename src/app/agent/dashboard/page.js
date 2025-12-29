"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import dynamic from "next/dynamic";
import { io } from "socket.io-client";
import PriorityBadge from "../../../components/tasks/PriorityBadge";
import DueDateIndicator from "../../../components/tasks/DueDateIndicator";
import AgentWorkloadSummary from "../../../components/tasks/AgentWorkloadSummary";
import QuickActionsPanel from "../../../components/tasks/QuickActionsPanel";
import TaskQueueCard from "../../../components/tasks/TaskQueueCard";
import ThemeToggle from "../../../components/common/ThemeToggle";

// Import workspace components
import AgentWorkspaceHeader from "../../../components/agent/AgentWorkspaceHeader";
import DailyPlanCard from "../../../components/agent/DailyPlanCard";
import AgentRankCard from "../../../components/agent/AgentRankCard";
import ProductivityDashboard from "../../../components/agent/ProductivityDashboard";

// Import analytics components
import ProductivityScoreCard from "../../../components/agent-analytics/ProductivityScoreCard";
import ProductivityBreakdown from "../../../components/agent-analytics/ProductivityBreakdown";
import AnalyticsToolbar from "../../../components/agent-analytics/AnalyticsToolbar";
import AnalyticsEmptyState from "../../../components/agent-analytics/AnalyticsEmptyState";

// Dynamic imports for heavy analytics panels
const RankingCard = dynamic(() => import("../../../components/agent-analytics/RankingCard"), { ssr: false });
const PerformanceTrendChart = dynamic(() => import("../../../components/agent-analytics/PerformanceTrendChart"), { ssr: false });
const ImprovementInsights = dynamic(() => import("../../../components/agent-analytics/ImprovementInsights"), { ssr: false });
const PersonalBestCard = dynamic(() => import("../../../components/agent-analytics/PersonalBestCard"), { ssr: false });

// Dynamic imports for coaching panels
const CoachingSummaryCard = dynamic(() => import("../../../components/agent-ai/CoachingSummaryCard"), { ssr: false });
const StrengthsPanel = dynamic(() => import("../../../components/agent-ai/StrengthsPanel"), { ssr: false });
const ImprovementAreasPanel = dynamic(() => import("../../../components/agent-ai/ImprovementAreasPanel"), { ssr: false });
const RecommendationsPanel = dynamic(() => import("../../../components/agent-ai/RecommendationsPanel"), { ssr: false });
const GoalPlanner = dynamic(() => import("../../../components/agent-ai/GoalPlanner"), { ssr: false });
const CoachingTimeline = dynamic(() => import("../../../components/agent-ai/CoachingTimeline"), { ssr: false });
const CoachingImpactCard = dynamic(() => import("../../../components/agent-ai/CoachingImpactCard"), { ssr: false });

// Dynamic imports for achievements panels
const AgentLevelCard = dynamic(() => import("../../../components/agent-achievements/AgentLevelCard"), { ssr: false });
const StreakTracker = dynamic(() => import("../../../components/agent-achievements/StreakTracker"), { ssr: false });
const AchievementGrid = dynamic(() => import("../../../components/agent-achievements/AchievementGrid"), { ssr: false });
const RewardsTimeline = dynamic(() => import("../../../components/agent-achievements/RewardsTimeline"), { ssr: false });
const AchievementProgress = dynamic(() => import("../../../components/agent-achievements/AchievementProgress"), { ssr: false });
const SeasonLeaderboard = dynamic(() => import("../../../components/agent-achievements/SeasonLeaderboard"), { ssr: false });
const MissionTracker = dynamic(() => import("../../../components/agent-achievements/MissionTracker"), { ssr: false });
const RewardStore = dynamic(() => import("../../../components/agent-achievements/RewardStore"), { ssr: false });

// Dynamic import for Collaboration Hub
const CollaborationHub = dynamic(() => import("../../../components/collaboration/CollaborationHub"), { ssr: false });

// Dynamic import for Copilot Workspace
const CopilotWorkspace = dynamic(() => import("../../../components/copilot/CopilotWorkspace"), { ssr: false });

// Dynamic import for Learning Dashboard
const LearningDashboard = dynamic(() => import("../../../components/learning/LearningDashboard"), { ssr: false });

// Dynamic import for Career Growth Dashboard
const CareerGrowthDashboard = dynamic(() => import("../../../components/career/CareerGrowthDashboard"), { ssr: false });

// Dynamic import for Talent Marketplace Dashboard
const TalentMarketplaceDashboard = dynamic(() => import("../../../components/talent/TalentMarketplaceDashboard"), { ssr: false });

export default function AgentDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [workspaceLoading, setWorkspaceLoading] = useState(false);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [agentData, setAgentData] = useState(null);
  const [records, setRecords] = useState([]);
  const [summaryData, setSummaryData] = useState(null);
  const [workspaceData, setWorkspaceData] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);
  
  // Coaching state variables
  const [coachingData, setCoachingData] = useState(null);
  const [coachingHistory, setCoachingHistory] = useState([]);
  const [coachingLoading, setCoachingLoading] = useState(false);

  // Gamification state variables
  const [gamificationData, setGamificationData] = useState(null);
  const [achievementsData, setAchievementsData] = useState([]);
  const [milestonesData, setMilestonesData] = useState([]);
  const [gamificationLoading, setGamificationLoading] = useState(false);
  const [achievementsSubTab, setAchievementsSubTab] = useState("progress");

  // Client-side analytics response cache timestamp
  const [analyticsCacheTime, setAnalyticsCacheTime] = useState(0);

  // Navigation tab state
  const [activeTab, setActiveTab] = useState("workspace"); // "workspace" | "tasks" | "analytics" | "coaching" | "achievements"

  const workspaceMetrics = useMemo(() => workspaceData?.metrics || {}, [workspaceData]);

  // Socket.io instance state
  const [socket, setSocket] = useState(null);

  // Roadmap toggle state
  const [showComingSoon, setShowComingSoon] = useState(false);

  // Tasks search & filters
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [activeQuickFilter, setActiveQuickFilter] = useState("all"); // "all" | "critical" | "overdue"
  const [viewMode, setViewMode] = useState("queue"); // "queue" | "table"

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (!token || user.role !== "agent") {
      router.push("/agent/login");
      return;
    }

    // Set authorization header
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    setAgentData(user);

    // Initial load
    loadRecords();
    loadWorkspaceData();
  }, [router]);

  // Initialize socket connection when agent data is ready
  useEffect(() => {
    if (!agentData) return;

    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const socketInstance = io(backendUrl, {
      transports: ["websocket", "polling"],
      autoConnect: true
    });

    socketInstance.on("connect", () => {
      socketInstance.emit("join", {
        userId: agentData._id,
        role: agentData.role || "agent"
      });
      socketInstance.emit("presence-change", {
        userId: agentData._id,
        status: "online",
        activeWorkspace: "Workspace Overview"
      });
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, [agentData]);

  // Sync presence location on the server when activeTab changes
  useEffect(() => {
    if (socket && agentData) {
      let workspaceName = "Dashboard";
      if (activeTab === "workspace") workspaceName = "Workspace Overview";
      else if (activeTab === "tasks") workspaceName = "Task Queue";
      else if (activeTab === "analytics") workspaceName = "Performance Analytics";
      else if (activeTab === "coaching") workspaceName = "Coaching Insights";
      else if (activeTab === "achievements") workspaceName = "Achievements & Badges";
      else if (activeTab === "collaboration") workspaceName = "Collaboration Hub";
      else if (activeTab === "copilot") workspaceName = "AI Copilot Assistant";
      else if (activeTab === "learning") workspaceName = "Learning Center";
      else if (activeTab === "career") workspaceName = "Career Growth";
      else if (activeTab === "talent") workspaceName = "Talent Marketplace";

      socket.emit("presence-change", {
        userId: agentData._id,
        activeWorkspace: workspaceName
      });
    }
  }, [activeTab, socket, agentData]);

  // Hook to fetch analytics details when switching to analytics tab
  useEffect(() => {
    if (activeTab === "analytics") {
      loadAnalyticsData();
    } else if (activeTab === "coaching") {
      loadCoachingData();
      loadCoachingHistory();
      // Ensure metrics are loaded for impact calculations
      if (!analyticsData) {
        loadAnalyticsData();
      }
    } else if (activeTab === "achievements") {
      loadGamificationData();
    } else if (activeTab === "learning") {
      loadCoachingData();
      if (!analyticsData) {
        loadAnalyticsData();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const loadRecords = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/distributions/my-records`
      );
      if (response.data.success) {
        setRecords(response.data.records);
        setSummaryData(response.data.summary);
      }
    } catch (error) {
      setError(
        "Error loading records: " +
          (error.response?.data?.message || error.message)
      );
    } finally {
      setLoading(false);
    }
  };

  const loadWorkspaceData = async () => {
    setWorkspaceLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-workspace/workspace`
      );
      if (response.data.success) {
        setWorkspaceData(response.data);
      }
    } catch (error) {
      setError(
        "Error loading workspace analytics: " +
          (error.response?.data?.message || error.message)
      );
    } finally {
      setWorkspaceLoading(false);
    }
  };

  const loadAnalyticsData = async (force = false) => {
    const now = Date.now();
    const cacheKey = "agent_analytics_cache";
    const cacheTTL = 5 * 60 * 1000; // 5 minutes

    // Background refresh helper
    const refreshInBg = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-workspace/analytics`
        );
        if (response.data.success) {
          const tick = Date.now();
          setAnalyticsData(response.data);
          setAnalyticsCacheTime(tick);
          if (typeof window !== "undefined") {
            try {
              window.sessionStorage.setItem(cacheKey, JSON.stringify({ timestamp: tick, data: response.data }));
            } catch (e) {
              console.warn("Failed to write to sessionStorage:", e);
            }
          }
        }
      } catch (err) {
        console.warn("Background metrics refresh failed:", err.message);
      }
    };

    // Load from cache first if state is empty
    if (!force && !analyticsData && typeof window !== "undefined") {
      try {
        const cachedStr = window.sessionStorage.getItem(cacheKey);
        if (cachedStr) {
          const parsed = JSON.parse(cachedStr);
          if (parsed && parsed.timestamp && parsed.data) {
            setAnalyticsData(parsed.data);
            setAnalyticsCacheTime(parsed.timestamp);

            const isExpired = now - parsed.timestamp >= cacheTTL;
            if (isExpired) {
              // Refresh in background if expired
              refreshInBg();
            }
            return;
          }
        }
      } catch (e) {
        console.warn("sessionStorage read failed:", e);
      }
    }

    // Skip network request if state exists and is still valid
    if (!force && analyticsData && (now - analyticsCacheTime < cacheTTL)) {
      return;
    }

    setAnalyticsLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-workspace/analytics${force ? "?refresh=true" : ""}`
      );
      if (response.data.success) {
        setAnalyticsData(response.data);
        setAnalyticsCacheTime(now);
        if (typeof window !== "undefined") {
          try {
            window.sessionStorage.setItem(cacheKey, JSON.stringify({ timestamp: now, data: response.data }));
          } catch (e) {
            console.warn("Failed to write to sessionStorage:", e);
          }
        }
      }
    } catch (error) {
      setError(
        "Error loading performance analytics: " +
          (error.response?.data?.message || error.message)
      );
    } finally {
      setAnalyticsLoading(false);
    }
  };

  const loadCoachingData = async (force = false) => {
    setCoachingLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-ai/coaching`
      );
      if (response.data.success) {
        setCoachingData(response.data);
      }
    } catch (error) {
      setError(
        "Error loading coaching insights: " +
          (error.response?.data?.message || error.message)
      );
    } finally {
      setCoachingLoading(false);
    }
  };

  const loadCoachingHistory = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-ai/coaching/history`
      );
      if (response.data.success) {
        setCoachingHistory(response.data.history || []);
      }
    } catch (error) {
      console.warn("Failed to load coaching history timeline:", error.message);
    }
  };

  const handleRecommendationAction = async (recommendationId, status) => {
    try {
      setError("");
      setSuccess("");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-ai/coaching/action`,
        { recommendationId, status }
      );
      if (response.data.success) {
        setSuccess(`Recommendation marked as ${status}`);
        setCoachingData(prev => {
          if (!prev) return null;
          const updatedRecs = prev.recommendations.map(r => 
            r.id === recommendationId ? { ...r, status } : r
          );
          return { ...prev, recommendations: updatedRecs };
        });
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (error) {
      setError(
        "Error updating recommendation action: " +
          (error.response?.data?.message || error.message)
      );
    }
  };

  const loadGamificationData = async () => {
    setGamificationLoading(true);
    try {
      const [profileRes, achievementsRes, rewardsRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/gamification/profile`),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/gamification/achievements`),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/gamification/rewards`)
      ]);

      if (profileRes.data.success) {
        setGamificationData(profileRes.data);
      }
      if (achievementsRes.data.success) {
        setAchievementsData(achievementsRes.data.achievements || []);
      }
      if (rewardsRes.data.success) {
        setMilestonesData(rewardsRes.data.milestones || []);
      }

      // Ensure metrics are preloaded for trend data dependencies
      if (!analyticsData) {
        loadAnalyticsData();
      }
    } catch (error) {
      setError(
        "Error loading gamification progress: " +
          (error.response?.data?.message || error.message)
      );
    } finally {
      setGamificationLoading(false);
    }
  };

  const updateRecordStatus = async (recordId, newStatus) => {
    try {
      setError("");
      setSuccess("");
      
      const response = await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/distributions/records/${recordId}/status`,
        { status: newStatus },
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      if (response.data.success) {
        setSuccess('Record status updated successfully!');
        loadRecords(); // Reload records to reflect changes
        loadWorkspaceData(); // Reload workspace metrics & daily plan
        
        // Force update analytics metrics if loaded
        if (activeTab === "analytics" || analyticsData) {
          loadAnalyticsData(true);
        }
        
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message;
      setError('Error updating status: ' + errorMessage);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    delete axios.defaults.headers.common["Authorization"];
    router.push("/");
  };

  // Find the last active "in-progress" task for quick resumption
  const lastActiveRecord = useMemo(() => {
    const inProgress = records.filter(r => r.status === "in-progress");
    if (inProgress.length === 0) return null;
    inProgress.sort((a, b) => new Date(b.updatedAt || b.assignedAt) - new Date(a.updatedAt || a.assignedAt));
    return inProgress[0];
  }, [records]);

  // AI Learning suggestions synthesis based on performance metrics and coaching weaknesses
  const learningRecommendations = useMemo(() => {
    const recs = [];
    const productivity = analyticsData?.productivity?.score ?? workspaceMetrics.productivityScore ?? 100;
    const sla = analyticsData?.slaMetrics?.slaCompliance ?? workspaceMetrics.slaCompliance ?? 100;
    const completion = analyticsData?.completionMetrics?.completionRate ?? workspaceMetrics.completionRate ?? 100;
    const weaknesses = coachingData?.weaknesses || [];

    if (sla < 80) {
      recs.push({
        pathName: "SLA Excellence",
        reason: "Your SLA Compliance is below 80%. Master warning indicators and deadline rescue protocols to prevent breaches.",
        metric: `SLA: ${sla}%`
      });
    }

    if (productivity < 75) {
      recs.push({
        pathName: "Productivity Optimization",
        reason: "Boost your resolution score by building consistent completion habits and active streaks.",
        metric: `PROD: ${productivity}`
      });
    }

    if (completion < 70) {
      recs.push({
        pathName: "Task Management",
        reason: "Clear pending bottlenecks by learning critical prioritization rules and queue sorting.",
        metric: `RATE: ${completion}%`
      });
    }

    const hasCommWeakness = weaknesses.some(w => 
      typeof w.text === "string" 
        ? w.text.toLowerCase().includes("communication") || w.text.toLowerCase().includes("empathy") || w.text.toLowerCase().includes("client")
        : String(w).toLowerCase().includes("communication") || String(w).toLowerCase().includes("empathy") || String(w).toLowerCase().includes("client")
    );
    if (hasCommWeakness) {
      recs.push({
        pathName: "Customer Communication",
        reason: "Your AI Coach identified client interaction as an improvement area. Optimize empathetic responses.",
        metric: "AI SUGGESTED"
      });
    }

    const hasAISuggestion = weaknesses.some(w => 
      typeof w.text === "string" 
        ? w.text.toLowerCase().includes("ai") || w.text.toLowerCase().includes("copilot") || w.text.toLowerCase().includes("automation")
        : String(w).toLowerCase().includes("ai") || String(w).toLowerCase().includes("copilot") || String(w).toLowerCase().includes("automation")
    );
    if (hasAISuggestion) {
      recs.push({
        pathName: "AI Assisted Operations",
        reason: "Leverage AI Copilot templates and workspace summaries to improve resolution speed.",
        metric: "AI SUGGESTED"
      });
    }

    if (recs.length === 0) {
      recs.push({
        pathName: "Leadership Skills",
        reason: "Phenomenal metrics! You are ready to develop mentoring and escalation leadership skills.",
        metric: "CAREER FOCUS"
      });
    }

    return recs;
  }, [analyticsData, coachingData, workspaceMetrics]);

  const handleResumeLastActive = () => {
    if (lastActiveRecord) {
      setSearchTerm(lastActiveRecord.firstName);
      setStatusFilter("all");
      setActiveQuickFilter("all");
      setActiveTab("tasks"); // Switch to Tasks tab to view task card
      setSuccess(`Resumed active task for ${lastActiveRecord.firstName}!`);
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  const handleNavigateTab = useCallback((tab, name = "") => {
    setActiveTab(tab);
    if (name) {
      setSearchTerm(name);
      setStatusFilter("all");
      setActiveQuickFilter("all");
    }
  }, []);

  // Filters based on search term, status filter, and quick actions filters
  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch =
        (record.firstName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (record.phone || "").includes(searchTerm) ||
        (record.notes || "").toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || record.status === statusFilter;

      const matchesQuick =
        activeQuickFilter === "all" ||
        (activeQuickFilter === "critical" && record.priority === "critical") ||
        (activeQuickFilter === "overdue" && record.slaStatus === "overdue");

      return matchesSearch && matchesStatus && matchesQuick;
    });
  }, [records, searchTerm, statusFilter, activeQuickFilter]);

  // Priority Board queue grouping
  const activeRecords = useMemo(() => {
    return filteredRecords.filter(r => r.status === "pending" || r.status === "in-progress");
  }, [filteredRecords]);

  const overdueTasks = useMemo(() => activeRecords.filter(r => r.slaStatus === "overdue"), [activeRecords]);
  const criticalTasks = useMemo(() => activeRecords.filter(r => r.priority === "critical" && r.slaStatus !== "overdue"), [activeRecords]);
  const dueSoonTasks = useMemo(() => activeRecords.filter(r => r.slaStatus === "approaching_deadline" && r.priority !== "critical"), [activeRecords]);
  const remainingTasks = useMemo(() => activeRecords.filter(r => r.slaStatus === "on_track" && r.priority !== "critical"), [activeRecords]);

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-50 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border border-yellow-100 dark:border-yellow-900/30";
      case "in-progress":
        return "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30";
      case "completed":
        return "bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 border border-green-100 dark:border-green-900/30";
      case "cancelled":
      case "failed":
        return "bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 border border-red-100 dark:border-red-900/30";
      default:
        return "bg-gray-50 dark:bg-gray-500/10 text-gray-700 dark:text-gray-400 border border-gray-100 dark:border-gray-800";
    }
  };

  if (!agentData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center font-sans">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-sm font-semibold text-gray-550 dark:text-gray-450">Loading dashboard...</p>
        </div>
      </div>
    );
  }



  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-550 flex flex-col font-sans transition-colors duration-200">
      
      {/* Top Header */}
      <div className="bg-white/90 dark:bg-gray-900/90 border-b border-gray-200/80 dark:border-gray-800/80 sticky top-0 z-30 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="h-9 w-9 bg-green-600 rounded-xl flex items-center justify-center mr-3 shadow-md shadow-green-500/20">
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">Agent Console</h1>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Welcome, {agentData.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-red-650 hover:text-red-700 hover:bg-red-50/50 dark:hover:bg-red-950/20 rounded-xl transition-all border border-transparent hover:border-red-100 dark:hover:border-red-900/30 cursor-pointer"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow flex flex-col">
        
        {/* Success/Error Alerts */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-955/20 border border-red-200 dark:border-red-900/30 text-red-800 dark:text-red-400 rounded-2xl relative shadow-sm transition-all animate-in fade-in slide-in-from-top-2">
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold">{error}</span>
              <button onClick={() => setError("")} className="ml-4 text-red-600 dark:text-red-400 hover:text-red-850 dark:hover:text-red-300 focus:outline-none">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-955/20 border border-green-200 dark:border-green-900/30 text-green-800 dark:text-green-400 rounded-2xl relative shadow-sm transition-all animate-in fade-in slide-in-from-top-2">
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold">{success}</span>
              <button onClick={() => setSuccess("")} className="ml-4 text-green-600 dark:text-green-400 hover:text-green-850 dark:hover:text-green-300 focus:outline-none">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Tab Selection Navigation */}
        <div className="flex border-b border-gray-200 dark:border-gray-800 mb-8 self-start w-full sm:w-auto overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab("workspace")}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === "workspace"
                ? "border-green-600 text-green-700 dark:text-green-450"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Workspace Overview
          </button>
          <button
            onClick={() => setActiveTab("tasks")}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === "tasks"
                ? "border-green-600 text-green-700 dark:text-green-455"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
            </svg>
            Task Queue ({records.length})
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === "analytics"
                ? "border-green-600 text-green-700 dark:text-green-455"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
            </svg>
            Performance Analytics
          </button>
          <button
            onClick={() => setActiveTab("coaching")}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === "coaching"
                ? "border-green-600 text-green-700 dark:text-green-455"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Coaching Insights
          </button>
          <button
            onClick={() => setActiveTab("achievements")}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === "achievements"
                ? "border-green-600 text-green-700 dark:text-green-455"
                : "border-transparent text-gray-550 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0h4m-8 0H4a2 2 0 00-2 2v3a2 2 0 002 2h4m8-11H20a2 2 0 012 2v3a2 2 0 01-2 2h-4m-11 0h14" />
            </svg>
            Achievements & Badges
          </button>
          <button
            onClick={() => setActiveTab("collaboration")}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === "collaboration"
                ? "border-green-600 text-green-700 dark:text-green-455"
                : "border-transparent text-gray-555 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Collaboration Hub
          </button>
          <button
            onClick={() => setActiveTab("copilot")}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === "copilot"
                ? "border-green-600 text-green-700 dark:text-green-455"
                : "border-transparent text-gray-550 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            AI Copilot
          </button>
          <button
            onClick={() => setActiveTab("learning")}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === "learning"
                ? "border-green-600 text-green-700 dark:text-green-455"
                : "border-transparent text-gray-555 hover:text-gray-700 dark:hover:text-white"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.22 4 2.22V20" />
            </svg>
            Learning & Certifications
          </button>
          <button
            onClick={() => setActiveTab("career")}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === "career"
                ? "border-green-600 text-green-700 dark:text-green-455"
                : "border-transparent text-gray-555 hover:text-gray-700 dark:hover:text-white"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            Career Growth
          </button>
          <button
            onClick={() => setActiveTab("talent")}
            className={`py-3 px-6 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === "talent"
                ? "border-green-600 text-green-700 dark:text-green-455"
                : "border-transparent text-gray-555 hover:text-gray-700 dark:hover:text-white"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Talent Marketplace
          </button>
        </div>

        {/* Tab Contents: Workspace */}
        {activeTab === "workspace" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Workspace Welcome Banner */}
            <AgentWorkspaceHeader user={workspaceData?.user || agentData} />

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {workspaceLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-28 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
                ))
              ) : (
                <>
                  {/* Total Tasks */}
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Assigned Tasks</span>
                    <span className="text-2xl font-black text-blue-600 dark:text-blue-450 block mt-2">
                      {workspaceMetrics.totalTasks ?? 0}
                    </span>
                  </div>

                  {/* Completed Tasks */}
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Completed</span>
                    <span className="text-2xl font-black text-emerald-600 dark:text-emerald-450 block mt-2">
                      {workspaceMetrics.completedTasks ?? 0}
                    </span>
                  </div>

                  {/* Pending Tasks */}
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Pending</span>
                    <span className="text-2xl font-black text-yellow-600 dark:text-yellow-455 block mt-2">
                      {workspaceMetrics.pendingTasks ?? 0}
                    </span>
                  </div>

                  {/* SLA Overdue */}
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">SLA Overdue</span>
                    <span className={`text-2xl font-black block mt-2 ${
                      (workspaceMetrics.overdueTasks ?? 0) > 0 ? "text-rose-600 dark:text-rose-450 animate-pulse" : "text-gray-450 dark:text-gray-600"
                    }`}>
                      {workspaceMetrics.overdueTasks ?? 0}
                    </span>
                  </div>

                  {/* Critical Tasks */}
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Critical</span>
                    <span className={`text-2xl font-black block mt-2 ${
                      (workspaceMetrics.criticalTasks ?? 0) > 0 ? "text-purple-600 dark:text-purple-400 font-black" : "text-gray-455 dark:text-gray-600"
                    }`}>
                      {workspaceMetrics.criticalTasks ?? 0}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Split cards grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <DailyPlanCard 
                  tasks={workspaceData?.dailyPlan || []} 
                  onStatusChange={updateRecordStatus}
                  loading={workspaceLoading}
                />
              </div>
              <div className="lg:col-span-1">
                <AgentRankCard 
                  ranking={workspaceData?.ranking || {}} 
                  completionRate={workspaceMetrics.completionRate || 0}
                  loading={workspaceLoading}
                />
              </div>
            </div>

            {/* Weekly Productivity Charts */}
            <ProductivityDashboard 
              history={workspaceData?.productivityHistory || []} 
              loading={workspaceLoading}
            />
          </div>
        )}

        {/* Tab Contents: Tasks */}
        {activeTab === "tasks" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Workload Summary Metric Board */}
            <AgentWorkloadSummary
              total={summaryData?.total}
              pending={summaryData?.pending}
              inProgress={summaryData?.inProgress}
              completed={summaryData?.completed}
              failed={summaryData?.failed}
              slaStats={summaryData?.slaStats}
              loading={loading}
            />

            {/* Quick Actions Panel */}
            <QuickActionsPanel
              activeFilter={activeQuickFilter}
              onFilterChange={setActiveQuickFilter}
              onResumeLastActive={handleResumeLastActive}
              hasLastActive={!!lastActiveRecord}
            />

            {/* Filters and Search Bar */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1 max-w-lg">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search by name, phone, or notes..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/15 focus:border-green-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white transition-all duration-200"
                    />
                    <svg className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="flex-1 md:flex-none text-xs font-bold border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 bg-gray-50/50 dark:bg-gray-950 text-gray-850 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/10 cursor-pointer"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>

                  <button
                    onClick={loadRecords}
                    disabled={loading}
                    className="px-4 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Refresh Queue
                  </button>
                </div>
              </div>
            </div>

            {/* View Switcher Controls */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex p-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm">
                <button
                  onClick={() => setViewMode("queue")}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                    viewMode === "queue"
                      ? "bg-gray-100 dark:bg-gray-850 text-gray-900 dark:text-white"
                      : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Priority Queue
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                    viewMode === "table"
                      ? "bg-gray-100 dark:bg-gray-850 text-gray-900 dark:text-white"
                      : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4h8m-8 8h8M3 6h3m12 0h3m-9-3v18" />
                  </svg>
                  Record List Table
                </button>
              </div>
            </div>

            {/* Priority Board Columns */}
            {viewMode === "queue" && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 animate-in fade-in duration-300">
                {/* Overdue Column */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-3">
                    <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">Overdue Tasks</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border border-rose-100 dark:border-rose-900/20">{overdueTasks.length}</span>
                  </div>
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1 scrollbar-thin">
                    {overdueTasks.map(record => (
                      <TaskQueueCard key={record._id} record={record} onStatusChange={updateRecordStatus} />
                    ))}
                    {overdueTasks.length === 0 && (
                      <div className="text-center py-10 text-xs font-semibold text-gray-400 dark:text-gray-550 border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
                        No overdue tasks
                      </div>
                    )}
                  </div>
                </div>

                {/* Critical Column */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-3">
                    <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">Critical Priority</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400 border border-purple-100 dark:border-purple-900/20">{criticalTasks.length}</span>
                  </div>
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1 scrollbar-thin">
                    {criticalTasks.map(record => (
                      <TaskQueueCard key={record._id} record={record} onStatusChange={updateRecordStatus} />
                    ))}
                    {criticalTasks.length === 0 && (
                      <div className="text-center py-10 text-xs font-semibold text-gray-400 dark:text-gray-550 border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
                        No critical tasks
                      </div>
                    )}
                  </div>
                </div>

                {/* Due Soon Column */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-3">
                    <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">Due Soon</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border border-amber-100 dark:border-amber-900/20">{dueSoonTasks.length}</span>
                  </div>
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1 scrollbar-thin">
                    {dueSoonTasks.map(record => (
                      <TaskQueueCard key={record._id} record={record} onStatusChange={updateRecordStatus} />
                    ))}
                    {dueSoonTasks.length === 0 && (
                      <div className="text-center py-10 text-xs font-semibold text-gray-400 dark:text-gray-550 border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
                        No tasks due soon
                      </div>
                    )}
                  </div>
                </div>

                {/* Remaining Queue Column */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-3">
                    <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">Remaining Queue</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-900/20">{remainingTasks.length}</span>
                  </div>
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1 scrollbar-thin">
                    {remainingTasks.map(record => (
                      <TaskQueueCard key={record._id} record={record} onStatusChange={updateRecordStatus} />
                    ))}
                    {remainingTasks.length === 0 && (
                      <div className="text-center py-10 text-xs font-semibold text-gray-400 dark:text-gray-550 border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
                        Queue is empty
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Standard Records Table View */}
            {viewMode === "table" && (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm animate-in fade-in duration-300">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/50">
                  <h2 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                    Assigned Records ({filteredRecords.length})
                  </h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-850">
                    <thead className="bg-gray-50 dark:bg-gray-950/40">
                      <tr>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Phone</th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Priority</th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Due Date</th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-505 uppercase tracking-wider">SLA Status</th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Escalation</th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Notes</th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-505 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                      {filteredRecords.map((record) => (
                        <tr key={record._id} className="hover:bg-gray-50/50 dark:hover:bg-gray-950/20 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-xs font-bold text-gray-900 dark:text-white">
                            {record.firstName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-gray-550 dark:text-gray-450">
                            {record.phone}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <PriorityBadge priority={record.priority} />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <DueDateIndicator dueDate={record.dueDate} />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${
                              record.slaStatus === 'overdue' ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-450 border-rose-100 dark:border-rose-500/25' :
                              record.slaStatus === 'approaching_deadline' ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-455 border-amber-100 dark:border-amber-500/25' :
                              'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/25'
                            }`}>
                              {record.slaStatus ? record.slaStatus.replace('_', ' ') : 'on track'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {record.escalationLevel ? (
                              <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-red-500/10 text-red-550 border border-red-500/25 tracking-wider">
                                {record.escalationLevel.replace('_', ' ')}
                              </span>
                            ) : (
                              <span className="text-gray-400 dark:text-gray-500 text-xs italic font-semibold">-</span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-xs text-gray-550 dark:text-gray-400 max-w-xs truncate">
                            {record.notes}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${getStatusColor(record.status)}`}>
                              {record.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold">
                            <label htmlFor={`table-status-select-${record._id}`} className="sr-only">Update Status</label>
                            <select
                              id={`table-status-select-${record._id}`}
                              value={record.status}
                              onChange={(e) => updateRecordStatus(record._id || record.id, e.target.value)}
                              className="text-xs font-bold border border-gray-200 dark:border-gray-800 rounded-xl px-2.5 py-1.5 bg-gray-50 dark:bg-gray-955 text-gray-850 dark:text-gray-205 focus:outline-none focus:ring-2 focus:ring-green-500/10 cursor-pointer"
                            >
                              <option value="pending">Pending</option>
                              <option value="in-progress">In Progress</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                      {filteredRecords.length === 0 && (
                        <tr>
                          <td colSpan="9" className="px-6 py-12 text-center text-xs font-semibold text-gray-400 dark:text-gray-500">
                            No records match the filter/search criteria.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab Contents: Performance Analytics */}
        {activeTab === "analytics" && (
          <div className="space-y-6 animate-in fade-in duration-300 text-left">
            <AnalyticsToolbar
              onRefresh={() => loadAnalyticsData(true)}
              loading={analyticsLoading}
              lastUpdated={analyticsCacheTime}
            />

            {(records.length === 0 || records.filter(r => r.status === "completed").length === 0) ? (
              <AnalyticsEmptyState onGoToTasks={() => setActiveTab("tasks")} />
            ) : (
              <div className="space-y-6">
                {/* Score Card, Ranking, and Breakdown Responsive Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="lg:col-span-1 flex flex-col gap-6">
                    <ProductivityScoreCard
                      score={analyticsData?.productivity?.score || 0}
                      grade={analyticsData?.productivity?.grade || "D"}
                      loading={analyticsLoading}
                    />
                    <RankingCard
                      ranking={analyticsData?.ranking}
                      score={analyticsData?.productivity?.score || 0}
                      loading={analyticsLoading}
                    />
                  </div>
                  <div className="lg:col-span-2">
                    <ProductivityBreakdown
                      completionMetrics={analyticsData?.completionMetrics}
                      slaMetrics={analyticsData?.slaMetrics}
                      resolutionMetrics={analyticsData?.resolutionMetrics}
                      loading={analyticsLoading}
                    />
                  </div>
                </div>

                {/* Bottom Section: Trend Chart and Insights/Achievements */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="lg:col-span-2">
                    <PerformanceTrendChart
                      weeklyData={analyticsData?.weeklyTrend || []}
                      monthlyData={analyticsData?.monthlyTrend || []}
                      loading={analyticsLoading}
                    />
                  </div>
                  <div className="lg:col-span-1 flex flex-col gap-6">
                    <ImprovementInsights
                      improvement={analyticsData?.improvement}
                      loading={analyticsLoading}
                    />
                    <PersonalBestCard
                      personalBests={analyticsData?.personalBests}
                      loading={analyticsLoading}
                    />
                  </div>
                </div>

                {/* Collapsed Coming Soon Section */}
                <div className="bg-white/50 dark:bg-gray-900/50 border border-gray-200/80 dark:border-gray-800/80 rounded-3xl p-5 shadow-sm">
                  <button
                    onClick={() => setShowComingSoon(!showComingSoon)}
                    className="flex justify-between items-center w-full text-xs font-black uppercase tracking-wider text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors focus:outline-none cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Coming Soon (Future Roadmap Expansion)
                    </span>
                    <span>{showComingSoon ? "▼ Collapse" : "▲ Expand"}</span>
                  </button>

                  {showComingSoon && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5 animate-in slide-in-from-top-2 duration-300">
                      {/* Weekly Trends */}
                      <div className="bg-white/40 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm relative overflow-hidden group opacity-75 hover:opacity-100 transition-opacity">
                        <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Weekly Trends</span>
                        <span className="text-sm font-bold text-gray-850 dark:text-white block mt-2">Historical Analytics</span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold block mt-1">Visualize task completion metrics over time.</span>
                        <span className="absolute bottom-2 right-2 text-[8px] font-black text-green-600 dark:text-green-450 uppercase tracking-widest border border-green-500/20 px-1.5 py-0.5 rounded">Roadmap</span>
                      </div>

                      {/* Team Ranking */}
                      <div className="bg-white/40 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm relative overflow-hidden group opacity-75 hover:opacity-100 transition-opacity">
                        <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Team Ranking</span>
                        <span className="text-sm font-bold text-gray-850 dark:text-white block mt-2">Leaderboards</span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold block mt-1">Compare performance scores with workspace peers.</span>
                        <span className="absolute bottom-2 right-2 text-[8px] font-black text-green-600 dark:text-green-455 uppercase tracking-widest border border-green-500/20 px-1.5 py-0.5 rounded">Roadmap</span>
                      </div>

                      {/* AI Coaching */}
                      <div className="bg-white/40 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm relative overflow-hidden group opacity-75 hover:opacity-100 transition-opacity">
                        <span className="text-[10px] font-black text-gray-400 dark:text-gray-555 uppercase tracking-wider block">AI Coaching</span>
                        <span className="text-sm font-bold text-gray-850 dark:text-white block mt-2">Personal Advisor</span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold block mt-1">Get custom suggestions and optimization recommendations.</span>
                        <span className="absolute bottom-2 right-2 text-[8px] font-black text-green-600 dark:text-green-455 uppercase tracking-widest border border-green-500/20 px-1.5 py-0.5 rounded">Roadmap</span>
                      </div>

                      {/* Achievements */}
                      <div className="bg-white/40 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm relative overflow-hidden group opacity-75 hover:opacity-100 transition-opacity">
                        <span className="text-[10px] font-black text-gray-400 dark:text-gray-555 uppercase tracking-wider block">Achievements</span>
                        <span className="text-sm font-bold text-gray-850 dark:text-white block mt-2">Milestones & Badges</span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-550 font-semibold block mt-1">Unlock badges as you complete tasks and hit metrics.</span>
                        <span className="absolute bottom-2 right-2 text-[8px] font-black text-green-600 dark:text-green-455 uppercase tracking-widest border border-green-500/20 px-1.5 py-0.5 rounded">Roadmap</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab Contents: Coaching Insights */}
        {activeTab === "coaching" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header / Cooldown alert toolbar */}
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
                  AI Coaching Insights
                </h2>
                {coachingData && (
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold mt-1">
                    {coachingData.cooldownActive 
                      ? `Last updated: ${new Date(coachingData.lastUpdated).toLocaleTimeString()} (Serving from snapshot)`
                      : "Fresh coaching feedback generated"
                    }
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                {coachingData?.cooldownActive && (
                  <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1.5 rounded-xl">
                    Refresh cooldown active ({Math.ceil(coachingData.cooldownRemainingMs / 60000)}m)
                  </span>
                )}
                <button
                  onClick={() => loadCoachingData(true)}
                  disabled={coachingLoading || coachingData?.cooldownActive}
                  className="px-4 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-200 dark:disabled:bg-gray-850 disabled:text-gray-400 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Request Fresh Insights
                </button>
              </div>
            </div>

            {/* Grid layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch text-left">
              <div className="lg:col-span-2">
                <CoachingSummaryCard
                  summary={coachingData?.summary}
                  confidence={coachingData?.confidence}
                  focusArea={coachingData?.focusArea}
                  motivationMessage={coachingData?.motivationMessage}
                  improvement={analyticsData?.improvement}
                  loading={coachingLoading}
                />
              </div>
              <div className="lg:col-span-1">
                <CoachingImpactCard
                  recommendationsFollowed={coachingData?.recommendations?.filter(r => r.status === 'completed').length || 0}
                  goalsAchieved={(analyticsData?.slaMetrics?.slaCompliance >= 95 ? 1 : 0) + (analyticsData?.completionMetrics?.completionRate >= 80 ? 1 : 0) + (analyticsData?.ranking?.globalRank <= 3 ? 1 : 0)}
                  productivityImprovement={analyticsData?.improvement?.improvementPercent || 0}
                  rankImprovement={analyticsData?.improvement?.direction === 'up' ? (analyticsData?.improvement?.rankMovement || 0) : 0}
                  loading={coachingLoading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch text-left">
              <StrengthsPanel
                strengths={coachingData?.strengths || []}
                loading={coachingLoading}
              />
              <ImprovementAreasPanel
                weaknesses={coachingData?.weaknesses || []}
                loading={coachingLoading}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch text-left">
              <div className="lg:col-span-2">
                <RecommendationsPanel
                  recommendations={coachingData?.recommendations || []}
                  onAction={handleRecommendationAction}
                  loading={coachingLoading}
                />
              </div>
              <div className="lg:col-span-1">
                <GoalPlanner
                  goals={coachingData?.goals || []}
                  loading={coachingLoading}
                />
              </div>
            </div>

            {/* History timeline at the bottom */}
            <div className="grid grid-cols-1 gap-6 text-left">
              <CoachingTimeline
                history={coachingHistory}
                loading={coachingLoading}
              />
            </div>
          </div>
        )}        {/* Tab Contents: Achievements & Badges */}
        {activeTab === "achievements" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header Toolbar */}
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
                    Agent Gamification Center
                  </h2>
                  {gamificationData?.selectedTitle && (
                    <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-violet-100 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 tracking-wider border border-violet-200/20">
                      {gamificationData.selectedTitle}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-550 font-semibold mt-1">
                  Rise through tiers, complete milestones, and unlock points.
                </p>
              </div>
              <button
                onClick={loadGamificationData}
                disabled={gamificationLoading}
                className="px-4 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-200 dark:disabled:bg-gray-850 disabled:text-gray-400 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Sync Progression
              </button>
            </div>

            {/* Sub-tab Selection Navigation within Achievements */}
            <div className="flex border-b border-gray-200 dark:border-gray-800 mb-6 self-start w-full sm:w-auto overflow-x-auto scrollbar-none">
              {["progress", "challenges", "leaderboard", "store"].map((subTab) => (
                <button
                  key={subTab}
                  onClick={() => setAchievementsSubTab(subTab)}
                  className={`py-3 px-5 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    achievementsSubTab === subTab
                      ? "border-green-600 text-green-700 dark:text-green-455"
                      : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  }`}
                >
                  {subTab === "progress"
                    ? "My Badges & Progress"
                    : subTab === "challenges"
                    ? "Daily/Weekly Missions"
                    : subTab === "leaderboard"
                    ? "Seasonal Rankings"
                    : "Virtual Rewards Store"}
                </button>
              ))}
            </div>

            {/* Theme container overlay if user equipped a theme */}
            <div className={
              gamificationData?.selectedTheme?.toLowerCase().includes("emerald")
                ? "ring-2 ring-emerald-500/30 shadow-emerald-500/5 rounded-3xl p-3 bg-emerald-500/[0.01]"
                : gamificationData?.selectedTheme?.toLowerCase().includes("indigo")
                ? "ring-2 ring-indigo-500/30 shadow-indigo-500/5 rounded-3xl p-3 bg-indigo-500/[0.01]"
                : gamificationData?.selectedTheme?.toLowerCase().includes("fuchsia")
                ? "ring-2 ring-fuchsia-500/30 shadow-fuchsia-500/5 rounded-3xl p-3 bg-fuchsia-500/[0.01]"
                : ""
            }>
              {/* Conditional Sub-tabs Rendering */}
              {achievementsSubTab === "progress" && (
                <div className="space-y-6">
                  {/* Grid Layout for Level Card, Streaks, and Progress */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                    <div className="lg:col-span-1">
                      <AgentLevelCard
                        level={gamificationData?.level}
                        levelName={gamificationData?.levelName}
                        xp={gamificationData?.xp}
                        xpProgressPercent={gamificationData?.xpProgressPercent}
                        points={gamificationData?.points}
                        loading={gamificationLoading}
                      />
                    </div>

                    <div className="lg:col-span-1">
                      <StreakTracker
                        currentStreak={gamificationData?.currentStreak}
                        longestStreak={gamificationData?.longestStreak}
                        weeklyData={analyticsData?.weeklyTrend || []}
                        loading={gamificationLoading}
                      />
                    </div>

                    <div className="lg:col-span-1">
                      <AchievementProgress
                        achievements={achievementsData}
                        loading={gamificationLoading}
                      />
                    </div>
                  </div>

                  {/* Achievements Grid & Rewards timeline */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    <div className="lg:col-span-2 space-y-4 text-left">
                      <h3 className="text-xs font-black text-gray-550 uppercase tracking-widest pl-1">
                        Unlocked Badges & Progress
                      </h3>
                      <AchievementGrid
                        achievements={achievementsData}
                        loading={gamificationLoading}
                      />
                    </div>

                    <div className="lg:col-span-1">
                      <RewardsTimeline
                        milestones={milestonesData}
                        loading={gamificationLoading}
                      />
                    </div>
                  </div>
                </div>
              )}

              {achievementsSubTab === "challenges" && (
                <div className="animate-in fade-in duration-300">
                  <MissionTracker />
                </div>
              )}

              {achievementsSubTab === "leaderboard" && (
                <div className="animate-in fade-in duration-300">
                  <SeasonLeaderboard currentUserId={agentData?._id} />
                </div>
              )}

              {achievementsSubTab === "store" && (
                <div className="animate-in fade-in duration-300">
                  <RewardStore onProfileUpdate={loadGamificationData} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab Contents: Collaboration Hub */}
        {activeTab === "collaboration" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <CollaborationHub
              socket={socket}
              currentUserId={agentData?._id}
              currentUserName={agentData?.name}
            />
          </div>
        )}

        {/* Tab Contents: AI Copilot */}
        {activeTab === "copilot" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <CopilotWorkspace
              onNavigateTab={handleNavigateTab}
              agentData={agentData}
            />
          </div>
        )}

        {/* Tab Contents: Learning & Growth */}
        {activeTab === "learning" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <LearningDashboard 
              onProfileUpdate={loadGamificationData}
              aiRecommendations={learningRecommendations}
            />
          </div>
        )}

        {/* Tab Contents: Career Growth */}
        {activeTab === "career" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <CareerGrowthDashboard />
          </div>
        )}

        {/* Tab Contents: Talent Marketplace */}
        {activeTab === "talent" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <TalentMarketplaceDashboard />
          </div>
        )}

      </div>
    </div>
  );
}
