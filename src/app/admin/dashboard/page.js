"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import axios from "axios";
import { countryCodes } from "../../../utils/countryCodes";
import KPICard from "../../../components/dashboard/KPICard";
import SectionCard from "../../../components/dashboard/SectionCard";
import DashboardHeader from "../../../components/dashboard/DashboardHeader";
import ThemeToggle from "../../../components/common/ThemeToggle";
import DataTable from "../../../components/table/DataTable";
import FilterBar from "../../../components/table/FilterBar";
import ActiveFilterChips from "../../../components/table/ActiveFilterChips";
import SavedFilterPresets from "../../../components/table/SavedFilterPresets";
import dynamic from "next/dynamic";
import PerformanceCard from "../../../components/analytics/PerformanceCard";
import LeaderboardTable from "../../../components/analytics/LeaderboardTable";
import AnalyticsFilters from "../../../components/analytics/AnalyticsFilters";
import ReportFilters from "../../../components/reports/ReportFilters";
import ReportCard from "../../../components/reports/ReportCard";
import ReportHistoryTable from "../../../components/reports/ReportHistoryTable";
import NotificationCenter from "../../../components/notifications/NotificationCenter";
import ActivityTimeline from "../../../components/notifications/ActivityTimeline";
import TablePagination from "../../../components/table/TablePagination";
import { io } from "socket.io-client";
import AuditFilters from "../../../components/audit/AuditFilters";
import AuditHistoryTable from "../../../components/audit/AuditHistoryTable";
import AuditDetailsDrawer from "../../../components/audit/AuditDetailsDrawer";
import SLAStatusCard from "../../../components/tasks/SLAStatusCard";
import WorkloadSummaryCard from "../../../components/workload/WorkloadSummaryCard";
import WorkloadDistributionChart from "../../../components/workload/WorkloadDistributionChart";
import ReassignmentDrawer from "../../../components/workload/ReassignmentDrawer";
import PerformanceScoreCard from "../../../components/performance/PerformanceScoreCard";
import PerformanceTrendChart from "../../../components/performance/PerformanceTrendChart";
import CoachingInsights from "../../../components/performance/CoachingInsights";
import RiskScoreCard from "../../../components/predictions/RiskScoreCard";
import RiskDistributionChart from "../../../components/predictions/RiskDistributionChart";
import RiskInsightsPanel from "../../../components/predictions/RiskInsightsPanel";

const AIInsightsPanel = dynamic(() => import("../../../components/ai/AIInsightsPanel"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading AI Insights...</div>
});
const AICoachingCard = dynamic(() => import("../../../components/ai/AICoachingCard"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Agent Coaching...</div>
});
const ExecutiveSummaryCard = dynamic(() => import("../../../components/ai/ExecutiveSummaryCard"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Executive Summary...</div>
});

const AutomationMetricsCard = dynamic(() => import("../../../components/automation/AutomationMetricsCard"), {
  ssr: false,
  loading: () => <div className="h-24 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Automation Metrics...</div>
});
const AutomationRuleCard = dynamic(() => import("../../../components/automation/AutomationRuleCard"), { ssr: false });
const AutomationRuleBuilder = dynamic(() => import("../../../components/automation/AutomationRuleBuilder"), { ssr: false });
const ScheduledReportsTable = dynamic(() => import("../../../components/automation/ScheduledReportsTable"), { ssr: false });
const AutomationHistoryList = dynamic(() => import("../../../components/automation/AutomationHistoryList"), { ssr: false });

const ExecutiveKPIGrid = dynamic(() => import("../../../components/executive/ExecutiveKPIGrid"), {
  ssr: false,
  loading: () => <div className="h-24 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse" />
});
const BusinessHealthScore = dynamic(() => import("../../../components/executive/BusinessHealthScore"), { ssr: false });
const OperationalRiskMatrix = dynamic(() => import("../../../components/executive/OperationalRiskMatrix"), { ssr: false });
const ExecutiveTrendCharts = dynamic(() => import("../../../components/executive/ExecutiveTrendCharts"), { ssr: false });
const DepartmentPerformanceTable = dynamic(() => import("../../../components/executive/DepartmentPerformanceTable"), { ssr: false });
const ExecutiveActionCenter = dynamic(() => import("../../../components/executive/ExecutiveActionCenter"), { ssr: false });
const ExecutiveInsightsPanel = dynamic(() => import("../../../components/executive/ExecutiveInsightsPanel"), { ssr: false });

const OperationsWarRoom = dynamic(() => import("../../../components/command-center/OperationsWarRoom"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Operations War Room...</div>
});

const OptimizationDashboard = dynamic(() => import("../../../components/optimization/OptimizationDashboard"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Workforce Optimization...</div>
});

const ResourceDashboard = dynamic(() => import("../../../components/resources/ResourceDashboard"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Resource Management...</div>
});

const SecurityDashboard = dynamic(() => import("../../../components/security/SecurityDashboard"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Security Center...</div>
});

const SuccessionDashboard = dynamic(() => import("../../../components/succession/SuccessionDashboard"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Succession Planning...</div>
});

const SimulationDashboard = dynamic(() => import("../../../components/simulation/SimulationDashboard"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Digital Twin Simulator...</div>
});

const NetworkDashboard = dynamic(() => import("../../../components/network/NetworkDashboard"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Network Intelligence...</div>
});

const WorkforceIntelligenceDashboard = dynamic(() => import("../../../components/workforce-intelligence/WorkforceIntelligenceDashboard"), {
  ssr: false,
  loading: () => <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 animate-pulse flex items-center justify-center font-bold text-xs text-gray-400">Loading Workforce Intelligence...</div>
});

const PerformanceChart = dynamic(() => import("../../../components/analytics/PerformanceChart"), {
  ssr: false,
  loading: () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-pulse">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 h-96"></div>
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 h-96"></div>
    </div>
  ),
});

function AdminDashboardContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "overview");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  // Dashboard statistics
  const [dashboardStats, setDashboardStats] = useState({
    totalDistributions: 0,
    totalRecords: 0,
    completedRecords: 0,
    pendingRecords: 0,
    inProgressRecords: 0,
    failedRecords: 0,
    activeAgents: 0,
    totalAgents: 0,
    avgRecordsPerAgent: 0,
    recentActivity: [],
  });
  
  // Agents data
  const [agents, setAgents] = useState([]);
  const [showAddAgent, setShowAddAgent] = useState(false);
  const [agentForm, setAgentForm] = useState({
    name: "",
    email: "",
    countryCode: "+1",
    phone: "",
    password: "",
    department: "General Operations",
    team: "Default Team",
  });

  // File upload data
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [distributions, setDistributions] = useState([]);

  // URL state queries & local filters
  const [agentFilters, setAgentFilters] = useState({
    status: searchParams.get("agent_status") || "",
    search: searchParams.get("agent_search") || "",
  });

  const [distributionFilters, setDistributionFilters] = useState({
    status: searchParams.get("dist_status") || "",
    agentId: searchParams.get("dist_agentId") || "",
    from: searchParams.get("dist_from") || "",
    to: searchParams.get("dist_to") || "",
    search: searchParams.get("dist_search") || "",
  });

  const [analyticsData, setAnalyticsData] = useState({
    topPerformers: [],
    completionMetrics: {},
    averageCompletionRate: 0,
    activeAgents: 0,
    totalTasksCompleted: 0,
  });
  const [analyticsLoading, setAnalyticsLoading] = useState(false);

  // Agent Performance Scorecard system state
  const [performanceData, setPerformanceData] = useState({
    topPerformers: [],
    improvementNeeded: [],
    teamAverageScore: 0,
    scoreDistribution: {},
    agents: []
  });
  const [performanceLoading, setPerformanceLoading] = useState(false);
  const [analyticsSubTab, setAnalyticsSubTab] = useState("overview"); // "overview" | "scorecards" | "predictions"
  const [selectedAgentId, setSelectedAgentId] = useState("");

  // Predictive SLA Risk Analysis state
  const [riskData, setRiskData] = useState({
    globalMetrics: {
      totalRisk: 0,
      criticalRisksCount: 0,
      upcomingSLABreaches: 0
    },
    scoreDistribution: {},
    agents: []
  });
  const [riskLoading, setRiskLoading] = useState(false);

  // AI Operations Coaching Assistant states
  const [aiInsightsData, setAiInsightsData] = useState(null);
  const [aiInsightsLoading, setAiInsightsLoading] = useState(false);
  const [aiExecData, setAiExecData] = useState(null);
  const [aiExecLoading, setAiExecLoading] = useState(false);

  const [workloadData, setWorkloadData] = useState([]);
  const [workloadLoading, setWorkloadLoading] = useState(false);
  const [workloadHealthFilter, setWorkloadHealthFilter] = useState("all");
  const [reassignDrawerOpen, setReassignDrawerOpen] = useState(false);
  const [selectedSourceAgentId, setSelectedSourceAgentId] = useState("");
  const [selectedDistributionId, setSelectedDistributionId] = useState("");
  const [selectedRecordIds, setSelectedRecordIds] = useState([]);

  const [analyticsFilters, setAnalyticsFilters] = useState({
    period: searchParams.get("an_period") || "30d",
    fromDate: searchParams.get("an_from") || "",
    toDate: searchParams.get("an_to") || "",
  });

  const [reports, setReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [reportsFilters, setReportsFilters] = useState({
    reportType: searchParams.get("rep_type") || "",
    period: searchParams.get("rep_period") || "30d",
    fromDate: searchParams.get("rep_from") || "",
    toDate: searchParams.get("rep_to") || "",
  });
  const [generatingReport, setGeneratingReport] = useState(false);
  const [generateType, setGenerateType] = useState("analytics");
  const [generatePeriod, setGeneratePeriod] = useState("30d");
  const [generateFrom, setGenerateFrom] = useState("");
  const [generateTo, setGenerateTo] = useState("");

  // Automation Center states
  const [automationRules, setAutomationRules] = useState([]);
  const [automationMetrics, setAutomationMetrics] = useState(null);
  const [automationHistory, setAutomationHistory] = useState([]);
  const [automationLoading, setAutomationLoading] = useState(false);
  const [isRuleBuilderOpen, setIsRuleBuilderOpen] = useState(false);
  const [editingRule, setEditingRule] = useState(null);

  // Executive Command Center states
  const [executiveData, setExecutiveData] = useState(null);
  const [executiveLoading, setExecutiveLoading] = useState(false);

  const [activities, setActivities] = useState([]);
  const [activitiesLoading, setActivitiesLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [lastViewedActivity, setLastViewedActivity] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activityPage, setActivityPage] = useState(1);
  const [activitySearch, setActivitySearch] = useState("");
  const [activityTotal, setActivityTotal] = useState(0);
  const [activityLimit, setActivityLimit] = useState(15);

  // Audit logs state
  const [auditLogs, setAuditLogs] = useState([]);
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditTotal, setAuditTotal] = useState(0);
  const [auditPage, setAuditPage] = useState(parseInt(searchParams.get("aud_page")) || 1);
  const [auditLimit, setAuditLimit] = useState(15);
  const [selectedAuditLog, setSelectedAuditLog] = useState(null);
  const [isAuditDrawerOpen, setIsAuditDrawerOpen] = useState(false);
  const [auditFilters, setAuditFilters] = useState({
    actionType: searchParams.get("aud_action") || "",
    entityType: searchParams.get("aud_entity") || "",
    from: searchParams.get("aud_from") || "",
    to: searchParams.get("aud_to") || "",
    search: searchParams.get("aud_search") || "",
  });

  const slaStats = useMemo(() => {
    let onTrack = 0;
    let approaching = 0;
    let overdue = 0;

    distributions.forEach((dist) => {
      dist.agents?.forEach((agent) => {
        agent.records?.forEach((record) => {
          const status = record.slaStatus || "on_track";
          if (status === "on_track") {
            onTrack++;
          } else if (status === "approaching_deadline") {
            approaching++;
          } else if (status === "overdue") {
            overdue++;
          }
        });
      });
    });

    return { onTrack, approaching, overdue };
  }, [distributions]);

  const syncFiltersToURL = (tab, filters, nextTab = null) => {
    const params = new URLSearchParams(window.location.search);
    params.set("tab", nextTab || activeTab);

    if (tab === "agents") {
      if (filters.status) params.set("agent_status", filters.status); else params.delete("agent_status");
      if (filters.search) params.set("agent_search", filters.search); else params.delete("agent_search");
    } else if (tab === "distributions") {
      if (filters.status) params.set("dist_status", filters.status); else params.delete("dist_status");
      if (filters.agentId) params.set("dist_agentId", filters.agentId); else params.delete("dist_agentId");
      if (filters.from) params.set("dist_from", filters.from); else params.delete("dist_from");
      if (filters.to) params.set("dist_to", filters.to); else params.delete("dist_to");
      if (filters.search) params.set("dist_search", filters.search); else params.delete("dist_search");
    } else if (tab === "analytics") {
      if (filters.period) params.set("an_period", filters.period); else params.delete("an_period");
      if (filters.fromDate) params.set("an_from", filters.fromDate); else params.delete("an_from");
      if (filters.toDate) params.set("an_to", filters.toDate); else params.delete("an_to");
    } else if (tab === "reports") {
      if (filters.reportType) params.set("rep_type", filters.reportType); else params.delete("rep_type");
      if (filters.period) params.set("rep_period", filters.period); else params.delete("rep_period");
      if (filters.fromDate) params.set("rep_from", filters.fromDate); else params.delete("rep_from");
      if (filters.toDate) params.set("rep_to", filters.toDate); else params.delete("rep_to");
    } else if (tab === "activity") {
      if (filters.page) params.set("act_page", filters.page); else params.delete("act_page");
      if (filters.search) params.set("act_search", filters.search); else params.delete("act_search");
    } else if (tab === "audit") {
      if (filters.actionType) params.set("aud_action", filters.actionType); else params.delete("aud_action");
      if (filters.entityType) params.set("aud_entity", filters.entityType); else params.delete("aud_entity");
      if (filters.from) params.set("aud_from", filters.from); else params.delete("aud_from");
      if (filters.to) params.set("aud_to", filters.to); else params.delete("aud_to");
      if (filters.search) params.set("aud_search", filters.search); else params.delete("aud_search");
      if (filters.page) params.set("aud_page", filters.page); else params.delete("aud_page");
    }

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Synchronize state with URL parameters (for sharing and back/forward browser navigation)
  useEffect(() => {
    const tabParam = searchParams.get("tab") || "overview";
    if (tabParam !== activeTab) {
      setActiveTab(tabParam);
    }

    const dist_status = searchParams.get("dist_status") || "";
    const dist_agentId = searchParams.get("dist_agentId") || "";
    const dist_from = searchParams.get("dist_from") || "";
    const dist_to = searchParams.get("dist_to") || "";
    const dist_search = searchParams.get("dist_search") || "";

    setDistributionFilters((prev) => {
      if (
        prev.status !== dist_status ||
        prev.agentId !== dist_agentId ||
        prev.from !== dist_from ||
        prev.to !== dist_to ||
        prev.search !== dist_search
      ) {
        return {
          status: dist_status,
          agentId: dist_agentId,
          from: dist_from,
          to: dist_to,
          search: dist_search,
        };
      }
      return prev;
    });

    const agent_status = searchParams.get("agent_status") || "";
    const agent_search = searchParams.get("agent_search") || "";

    setAgentFilters((prev) => {
      if (prev.status !== agent_status || prev.search !== agent_search) {
        return {
          status: agent_status,
          search: agent_search,
        };
      }
      return prev;
    });

    const an_period = searchParams.get("an_period") || "30d";
    const an_from = searchParams.get("an_from") || "";
    const an_to = searchParams.get("an_to") || "";

    setAnalyticsFilters((prev) => {
      if (
        prev.period !== an_period ||
        prev.fromDate !== an_from ||
        prev.toDate !== an_to
      ) {
        return {
          period: an_period,
          fromDate: an_from,
          toDate: an_to,
        };
      }
      return prev;
    });

    const rep_type = searchParams.get("rep_type") || "";
    const rep_period = searchParams.get("rep_period") || "30d";
    const rep_from = searchParams.get("rep_from") || "";
    const rep_to = searchParams.get("rep_to") || "";

    setReportsFilters((prev) => {
      if (
        prev.reportType !== rep_type ||
        prev.period !== rep_period ||
        prev.fromDate !== rep_from ||
        prev.toDate !== rep_to
      ) {
        return {
          reportType: rep_type,
          period: rep_period,
          fromDate: rep_from,
          toDate: rep_to,
        };
      }
      return prev;
    });

    const act_page = parseInt(searchParams.get("act_page")) || 1;
    const act_search = searchParams.get("act_search") || "";

    if (act_page !== activityPage) setActivityPage(act_page);
    if (act_search !== activitySearch) setActivitySearch(act_search);

    const aud_action = searchParams.get("aud_action") || "";
    const aud_entity = searchParams.get("aud_entity") || "";
    const aud_from = searchParams.get("aud_from") || "";
    const aud_to = searchParams.get("aud_to") || "";
    const aud_search = searchParams.get("aud_search") || "";
    const aud_page = parseInt(searchParams.get("aud_page")) || 1;

    setAuditFilters((prev) => {
      if (
        prev.actionType !== aud_action ||
        prev.entityType !== aud_entity ||
        prev.from !== aud_from ||
        prev.to !== aud_to ||
        prev.search !== aud_search
      ) {
        return {
          actionType: aud_action,
          entityType: aud_entity,
          from: aud_from,
          to: aud_to,
          search: aud_search,
        };
      }
      return prev;
    });

    if (aud_page !== auditPage) setAuditPage(aud_page);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    // Check authentication and load stats
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (!token || user.role !== "admin") {
      router.push("/admin/login");
      return;
    }

    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    loadDashboardStats();
  }, [router]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      loadAgents(agentFilters);
    }
  }, [agentFilters]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      loadDistributions(distributionFilters);
    }
  }, [distributionFilters]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      loadAnalyticsData(analyticsFilters);
    }
  }, [analyticsFilters]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && activeTab === "reports") {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      loadReportsHistory(reportsFilters);
    }
  }, [reportsFilters, activeTab]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!token || user.role !== "admin") return;

    const socket = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000", {
      auth: { token }
    });

    socket.emit("join", { userId: user._id || user.id, role: user.role });

    socket.on("newUpdatedActivity", (populatedLog) => {
      console.log("🔔 Socket activity log received:", populatedLog);
      setActivities((prev) => [populatedLog, ...prev]);
      
      // We check if Notification panel is open. If closed, increment unread count.
      setUnreadCount((count) => count + 1);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      loadActivities(activityPage, activitySearch);
    }
  }, [activityPage, activitySearch, activityLimit]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && activeTab === "audit") {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      loadAuditLogs(auditPage, auditFilters);
    }
  }, [auditPage, auditFilters, auditLimit, activeTab]);

  const loadAuditLogs = async (page = 1, filters = {}) => {
    setAuditLoading(true);
    try {
      const token = localStorage.getItem("token");
      const params = new URLSearchParams();
      params.append("page", page.toString());
      params.append("limit", auditLimit.toString());
      if (filters.actionType) params.append("actionType", filters.actionType);
      if (filters.entityType) params.append("entityType", filters.entityType);
      if (filters.from) params.append("from", filters.from);
      if (filters.to) params.append("to", filters.to);
      if (filters.search) params.append("search", filters.search);

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/audit?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        const { logs, pagination } = response.data.data;
        setAuditLogs(logs || []);
        setAuditTotal(pagination.total || 0);
      }
    } catch (error) {
      console.error("Error loading audit logs:", error);
    } finally {
      setAuditLoading(false);
    }
  };

  const handleAuditFiltersChange = (newFilters) => {
    setAuditFilters(newFilters);
    setAuditPage(1);
    syncFiltersToURL("audit", { ...newFilters, page: 1 });
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && activeTab === "workload") {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      loadWorkloadData();
    }
  }, [activeTab]);

  const loadAutomationData = async () => {
    setAutomationLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };
      const [rulesRes, metricsRes, historyRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/automation`, { headers }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/automation/analytics`, { headers }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/automation/history`, { headers })
      ]);
      if (rulesRes.data.success) {
        setAutomationRules(rulesRes.data.rules || []);
      }
      if (metricsRes.data.success) {
        setAutomationMetrics(metricsRes.data.analytics || null);
      }
      if (historyRes.data.success) {
        setAutomationHistory(historyRes.data.history || []);
      }
    } catch (err) {
      console.error("Error loading automation data:", err);
      setError("Failed to load automation records: " + (err.response?.data?.message || err.message));
    } finally {
      setAutomationLoading(false);
    }
  };

  const handleToggleRule = async (rule) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/api/automation/${rule._id}`,
        { isEnabled: !rule.isEnabled },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setSuccess(`Rule "${rule.name}" ${!rule.isEnabled ? "enabled" : "paused"} successfully!`);
        loadAutomationData();
      }
    } catch (err) {
      console.error("Error toggling rule:", err);
      setError("Failed to update rule status: " + (err.response?.data?.message || err.message));
    }
  };

  const handleSaveRule = async (ruleData) => {
    try {
      const token = localStorage.getItem("token");
      let response;
      if (editingRule) {
        response = await axios.put(
          `${process.env.NEXT_PUBLIC_API_URL}/api/automation/${editingRule._id}`,
          ruleData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/automation`,
          ruleData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      if (response.data.success) {
        setSuccess(editingRule ? "Automation rule updated successfully!" : "Automation rule created successfully!");
        setIsRuleBuilderOpen(false);
        setEditingRule(null);
        loadAutomationData();
      }
    } catch (err) {
      console.error("Error saving rule:", err);
      setError("Failed to save rule: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteRule = async (rule) => {
    if (!confirm(`Are you sure you want to delete the automation rule "${rule.name}"?`)) return;
    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/api/automation/${rule._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setSuccess("Automation rule deleted successfully!");
        loadAutomationData();
      }
    } catch (err) {
      console.error("Error deleting rule:", err);
      setError("Failed to delete rule: " + (err.response?.data?.message || err.message));
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && activeTab === "automation") {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      loadAutomationData();
    }
  }, [activeTab]);

  const loadExecutiveData = async () => {
    setExecutiveLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/executive/dashboard`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setExecutiveData(response.data.data);
      }
    } catch (err) {
      console.error("Error loading executive dashboard data:", err);
      setError("Failed to load executive metrics: " + (err.response?.data?.message || err.message));
    } finally {
      setExecutiveLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && activeTab === "executive") {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      loadExecutiveData();
    }
  }, [activeTab]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && activeTab === "analytics") {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      if (analyticsSubTab === "predictions") {
        loadRiskData();
      } else if (analyticsSubTab === "ai") {
        loadAIInsightsData();
        loadAIExecData();
        loadPerformanceData();
      } else {
        loadPerformanceData();
      }
    }
  }, [activeTab, analyticsSubTab]);

  const loadAIInsightsData = async () => {
    setAiInsightsLoading(true);
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/ai/insights`);
      if (response.data.success) {
        setAiInsightsData(response.data);
      }
    } catch (err) {
      console.error("Error loading AI insights:", err);
    } finally {
      setAiInsightsLoading(false);
    }
  };

  const loadAIExecData = async () => {
    setAiExecLoading(true);
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/ai/executive-summary`);
      if (response.data.success) {
        setAiExecData(response.data);
      }
    } catch (err) {
      console.error("Error loading AI executive summary:", err);
    } finally {
      setAiExecLoading(false);
    }
  };

  const loadWorkloadData = async () => {
    setWorkloadLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/analytics/workload`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      if (response.data.success) {
        setWorkloadData(response.data.agentMetrics || []);
      }
    } catch (err) {
      console.error("Error loading workload analytics:", err);
      setError("Error loading workload analytics: " + (err.response?.data?.message || err.message));
    } finally {
      setWorkloadLoading(false);
    }
  };

  const loadPerformanceData = async () => {
    setPerformanceLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/analytics/performance`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      if (response.data.success) {
        setPerformanceData({
          topPerformers: response.data.topPerformers || [],
          improvementNeeded: response.data.improvementNeeded || [],
          teamAverageScore: response.data.teamAverageScore || 0,
          scoreDistribution: response.data.scoreDistribution || {},
          agents: response.data.agents || []
        });
        
        if (response.data.agents && response.data.agents.length > 0) {
          setSelectedAgentId((prevId) => {
            const exists = response.data.agents.some(a => a.agentId === prevId);
            return exists ? prevId : response.data.agents[0].agentId;
          });
        }
      }
    } catch (err) {
      console.error("Error loading performance analytics:", err);
      setError("Error loading performance analytics: " + (err.response?.data?.message || err.message));
    } finally {
      setPerformanceLoading(false);
    }
  };

  const loadRiskData = async () => {
    setRiskLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/analytics/risk`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      if (response.data.success) {
        setRiskData({
          globalMetrics: response.data.globalMetrics || { totalRisk: 0, criticalRisksCount: 0, upcomingSLABreaches: 0 },
          scoreDistribution: response.data.scoreDistribution || {},
          agents: response.data.agents || []
        });
        
        if (response.data.agents && response.data.agents.length > 0) {
          setSelectedAgentId((prevId) => {
            const exists = response.data.agents.some(a => a.agentId === prevId);
            return exists ? prevId : response.data.agents[0].agentId;
          });
        }
      }
    } catch (err) {
      console.error("Error loading risk predictions:", err);
      setError("Error loading risk predictions: " + (err.response?.data?.message || err.message));
    } finally {
      setRiskLoading(false);
    }
  };

  const loadAgents = async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      if (filters.status) params.append("status", filters.status);
      if (filters.search) params.append("search", filters.search);

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/agents?${params.toString()}`
      );
      if (response.data.success) {
        setAgents(response.data.agents);
      }
    } catch (error) {
      console.error("Error loading agents:", error);
    }
  };

  const loadDistributions = async (filters = {}) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const params = new URLSearchParams();
      if (filters.status) params.append("status", filters.status);
      if (filters.agentId) params.append("agentId", filters.agentId);
      if (filters.from) params.append("from", filters.from);
      if (filters.to) params.append("to", filters.to);
      if (filters.search) params.append("search", filters.search);
      params.append("limit", "100");

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/distributions?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("API Response:", response.data);

      if (response.data.success) {
        const distributionsData =
          response.data.data?.distributions || response.data.data || [];

        console.log("Distributions Data:", distributionsData);

        if (Array.isArray(distributionsData)) {
          setDistributions(distributionsData);
        } else {
          console.error(
            "Distributions data is not an array:",
            distributionsData
          );
          setDistributions([]);
          setError("Invalid data format received from server");
        }
      } else {
        setError("Failed to load distributions");
        setDistributions([]);
      }
    } catch (error) {
      console.error("Error loading distributions:", error);
      setError(
        "Error loading distributions: " +
          (error.response?.data?.message || error.message)
      );
      setDistributions([]);
    } finally {
      setLoading(false);
    }
  };

  const loadAnalyticsData = async (filters) => {
    setAnalyticsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const params = new URLSearchParams();
      
      let fromStr = filters.fromDate;
      let toStr = filters.toDate;
      
      if (filters.period === "7d") {
        const d = new Date();
        d.setDate(d.getDate() - 7);
        fromStr = d.toISOString().split("T")[0];
        toStr = new Date().toISOString().split("T")[0];
      } else if (filters.period === "30d") {
        const d = new Date();
        d.setDate(d.getDate() - 30);
        fromStr = d.toISOString().split("T")[0];
        toStr = new Date().toISOString().split("T")[0];
      }

      if (fromStr) params.append("from", fromStr);
      if (toStr) params.append("to", toStr);

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/analytics/agents?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setAnalyticsData({
          topPerformers: response.data.topPerformers || [],
          completionMetrics: response.data.completionMetrics || {},
          averageCompletionRate: response.data.averageCompletionRate || 0,
          activeAgents: response.data.activeAgents || 0,
          totalTasksCompleted: response.data.totalTasksCompleted || 0,
        });
      }
    } catch (error) {
      console.error("Error loading analytics data:", error);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  const loadReportsHistory = async () => {
    setReportsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/reports`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setReports(response.data.reports || []);
      }
    } catch (error) {
      console.error("Error loading reports history:", error);
      setError("Error loading reports history: " + (error.response?.data?.message || error.message));
    } finally {
      setReportsLoading(false);
    }
  };

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    setGeneratingReport(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");
      let fromStr = generateFrom;
      let toStr = generateTo;

      if (generatePeriod === "7d") {
        const d = new Date();
        d.setDate(d.getDate() - 7);
        fromStr = d.toISOString().split("T")[0];
        toStr = new Date().toISOString().split("T")[0];
      } else if (generatePeriod === "30d") {
        const d = new Date();
        d.setDate(d.getDate() - 30);
        fromStr = d.toISOString().split("T")[0];
        toStr = new Date().toISOString().split("T")[0];
      } else if (generatePeriod === "month") {
        const start = new Date();
        start.setDate(1);
        fromStr = start.toISOString().split("T")[0];
        toStr = new Date().toISOString().split("T")[0];
      }

      const params = new URLSearchParams();
      params.append("type", generateType);
      if (fromStr) params.append("from", fromStr);
      if (toStr) params.append("to", toStr);

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/reports/generate?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setSuccess("Report generated and saved to history successfully!");
        setReports((prev) => [response.data.report, ...prev]);
      }
    } catch (error) {
      console.error("Error generating report:", error);
      setError("Error generating report: " + (error.response?.data?.message || error.message));
    } finally {
      setGeneratingReport(false);
    }
  };

  const downloadReportJSON = (report) => {
    const payload = report.data || report;
    const jsonContent = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${payload.reportType}_report_${new Date(payload.generatedAt).getTime()}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadReportCSV = (report) => {
    const payload = report.data || report;
    const { reportType, generatedAt, dateRange, summaryMetrics, statusBreakdown, topPerformers } = payload;
    
    const rows = [];
    
    // Header
    rows.push(["Report Type", reportType.toUpperCase()]);
    rows.push(["Generated At", new Date(generatedAt).toLocaleString()]);
    rows.push(["Date Range", `${dateRange?.from ? new Date(dateRange.from).toLocaleDateString() : "All Time"} - ${dateRange?.to ? new Date(dateRange.to).toLocaleDateString() : "All Time"}`]);
    rows.push([]);
    
    // Summary Metrics
    rows.push(["Summary Metrics"]);
    rows.push(["Metric", "Value"]);
    rows.push(["Total Tasks Completed", summaryMetrics?.totalTasksCompleted || 0]);
    rows.push(["Active Agents", summaryMetrics?.activeAgents || 0]);
    rows.push(["Avg Completion Rate", `${summaryMetrics?.averageCompletionRate || 0}%`]);
    rows.push(["Avg Tasks per Agent", summaryMetrics?.averageTasksPerAgent || 0]);
    rows.push([]);
    
    // Status Breakdown
    rows.push(["Status Breakdown"]);
    rows.push(["Status", "Count"]);
    rows.push(["Completed", statusBreakdown?.completed || 0]);
    rows.push(["Pending", statusBreakdown?.pending || 0]);
    rows.push(["In Progress", statusBreakdown?.inProgress || 0]);
    rows.push(["Failed", statusBreakdown?.failed || 0]);
    rows.push(["Total", statusBreakdown?.total || 0]);
    rows.push([]);
    
    // Leaderboard
    if (topPerformers && topPerformers.length > 0) {
      rows.push(["Agent Leaderboard"]);
      rows.push(["Rank", "Agent Name", "Email", "Assigned Tasks", "Completed Tasks", "Pending Tasks", "In Progress Tasks", "Failed Tasks", "Completion Rate"]);
      topPerformers.forEach((agent) => {
        rows.push([
          agent.rank,
          agent.name,
          agent.email,
          agent.assignedTasks,
          agent.completedTasks,
          agent.pendingTasks,
          agent.inProgressTasks,
          agent.failedTasks,
          `${agent.completionRate}%`
        ]);
      });
    }
    
    const csvContent = rows.map(row => row.map(cell => {
      const stringVal = cell === null || cell === undefined ? "" : String(cell);
      return `"${stringVal.replace(/"/g, '""')}"`;
    }).join(",")).join("\n");
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${reportType}_report_${new Date(generatedAt).getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      if (reportsFilters.reportType && report.reportType !== reportsFilters.reportType) {
        return false;
      }
      
      const genDate = new Date(report.generatedAt);
      const now = new Date();
      
      if (reportsFilters.period === "7d") {
        const d = new Date();
        d.setDate(d.getDate() - 7);
        if (genDate < d) return false;
      } else if (reportsFilters.period === "30d") {
        const d = new Date();
        d.setDate(d.getDate() - 30);
        if (genDate < d) return false;
      } else if (reportsFilters.period === "month") {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        if (genDate < startOfMonth) return false;
      } else if (reportsFilters.period === "custom") {
        if (reportsFilters.fromDate) {
          const from = new Date(reportsFilters.fromDate);
          from.setHours(0, 0, 0, 0);
          if (genDate < from) return false;
        }
        if (reportsFilters.toDate) {
          const to = new Date(reportsFilters.toDate);
          to.setHours(23, 59, 59, 999);
          if (genDate > to) return false;
        }
      }
      return true;
    });
  }, [reports, reportsFilters]);

  const loadActivities = async (page = 1, search = "") => {
    setActivitiesLoading(true);
    try {
      const token = localStorage.getItem("token");
      const params = new URLSearchParams();
      params.append("page", page.toString());
      params.append("limit", activityLimit.toString());
      if (search) params.append("search", search);

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/activity?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        const { logs, pagination } = response.data.data;
        setActivities(logs || []);
        setActivityTotal(pagination.total || 0);

        const lastViewed = localStorage.getItem("lastViewedActivity");
        setLastViewedActivity(lastViewed);
        
        if (lastViewed) {
          const lastViewedDate = new Date(lastViewed);
          const newUnreads = (logs || []).filter(
            (log) => new Date(log.createdAt) > lastViewedDate
          ).length;
          setUnreadCount(newUnreads);
        } else {
          setUnreadCount((logs || []).length);
        }
      }
    } catch (error) {
      console.error("Error loading activity logs:", error);
    } finally {
      setActivitiesLoading(false);
    }
  };

  const handleOpenNotifications = () => {
    setShowNotifications(true);
    const nowStr = new Date().toISOString();
    localStorage.setItem("lastViewedActivity", nowStr);
    setLastViewedActivity(nowStr);
    setUnreadCount(0);
  };

  const handleMarkAllNotificationsRead = () => {
    const nowStr = new Date().toISOString();
    localStorage.setItem("lastViewedActivity", nowStr);
    setLastViewedActivity(nowStr);
    setUnreadCount(0);
    setSuccess("All notifications marked as read!");
  };

  const loadDashboardStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const distributionsResponse = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/distributions?limit=100`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const agentsResponse = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/agents`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const distributionsList =
        distributionsResponse.data.data?.distributions || [];
      const agentsList = agentsResponse.data.agents || [];

      let totalRecords = 0;
      let completedRecords = 0;
      let pendingRecords = 0;
      let inProgressRecords = 0;
      let failedRecords = 0;
      let recentActivity = [];

      distributionsList.forEach((dist) => {
        totalRecords += dist.totalRecords || 0;

        dist.agents?.forEach((agent) => {
          agent.records?.forEach((record) => {
            switch (record.status) {
              case "completed":
                completedRecords++;
                break;
              case "pending":
                pendingRecords++;
                break;
              case "in-progress":
                inProgressRecords++;
                break;
              case "failed":
                failedRecords++;
                break;
            }
          });
        });

        recentActivity.push({
          type: "distribution",
          action: "File uploaded",
          fileName: dist.fileName,
          recordCount: dist.totalRecords,
          date: dist.createdAt,
          status: dist.status,
        });
      });

      recentActivity.sort((a, b) => new Date(b.date) - new Date(a.date));
      recentActivity = recentActivity.slice(0, 10);

      setDashboardStats({
        totalDistributions: distributionsList.length,
        totalRecords,
        completedRecords,
        pendingRecords,
        inProgressRecords,
        failedRecords,
        activeAgents: agentsList.filter((a) => a.isActive).length,
        totalAgents: agentsList.length,
        avgRecordsPerAgent:
          agentsList.length > 0 ? Math.round(totalRecords / agentsList.length) : 0,
        recentActivity,
      });
    } catch (error) {
      console.error("Error loading dashboard stats:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    delete axios.defaults.headers.common["Authorization"];
    router.push("/");
  };

  const handleAddAgent = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/agents`,
        agentForm
      );
      if (response.data.success) {
        setSuccess("Agent added successfully!");
        setAgentForm({
          name: "",
          email: "",
          countryCode: "+1",
          phone: "",
          password: "",
          department: "General Operations",
          team: "Default Team",
        });
        setShowAddAgent(false);
        loadAgents(agentFilters);
        loadDashboardStats();
      }
    } catch (error) {
      setError(error.response?.data?.message || "Error adding agent");
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleDeleteAgent = async (agentId) => {
    if (!confirm("Are you sure you want to delete this agent?")) return;

    try {
      const response = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/api/agents/${agentId}`
      );
      if (response.data.success) {
        setSuccess("Agent deleted successfully!");
        loadAgents(agentFilters);
        loadDashboardStats();
      }
    } catch (error) {
      setError(error.response?.data?.message || "Error deleting agent");
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const viewDistribution = (distributionId) => {
    router.push(`/admin/distributions/${distributionId}`);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const deleteDistribution = async (distributionId) => {
    if (!confirm("Are you sure you want to delete this distribution?")) return;

    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/api/distributions/${distributionId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setSuccess("Distribution deleted successfully");
        loadDistributions(distributionFilters);
        loadDashboardStats();
      }
    } catch (error) {
      setError(
        "Error deleting distribution: " +
          (error.response?.data?.message || error.message)
      );
    }
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!uploadedFile) {
      setError("Please select a file");
      return;
    }

    if (agents.length === 0) {
      setError("At least one active agent is required for distribution.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("file", uploadedFile);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/distributions/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percentCompleted);
          },
        }
      );

      if (response.data.success) {
        setSuccess(
          `File uploaded and distributed successfully! ${response.data.data.totalRecords} records distributed among ${response.data.data.agentsCount} agents.`
        );
        setUploadedFile(null);
        setUploadProgress(0);
        loadDistributions(distributionFilters);
        loadDashboardStats();

        const fileInput = document.getElementById("file-upload");
        if (fileInput) fileInput.value = "";
      } else {
        setError(
          "Upload failed: " + (response.data.message || "Unknown error")
        );
      }
    } catch (error) {
      console.error("Upload error:", error);
      setError(error.response?.data?.message || "Error uploading file");
      setUploadProgress(0);
    } finally {
      setLoading(false);
    }
  };

  // Reusable Column Schemas utilizing Memoization to prevent redundant calculations
  const agentColumns = useMemo(() => [
    { header: "Name", key: "name", sortable: true },
    { header: "Email", key: "email", sortable: true },
    { 
      header: "Phone Number", 
      key: "phone", 
      sortable: false, 
      render: (row) => row.mobile || `${row.countryCode}${row.phone}` 
    },
    { 
      header: "Status", 
      key: "isActive", 
      sortable: true,
      render: (row) => (
        <span
          className={`inline-flex px-2.5 py-0.5 text-xs font-bold rounded-full border ${
            row.isActive
              ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border-green-100 dark:border-green-900/30"
              : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-100 dark:border-red-900/30"
          }`}
        >
          {row.isActive ? "active" : "inactive"}
        </span>
      )
    },
    {
      header: "Actions",
      key: "actions",
      sortable: false,
      render: (row) => (
        <button
          onClick={() => handleDeleteAgent(row._id)}
          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 bg-red-50 dark:bg-red-950/30 hover:bg-red-100/50 dark:hover:bg-red-950/50 px-3 py-1.5 rounded-lg transition-colors border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
        >
          Delete
        </button>
      )
    }
  ], [handleDeleteAgent]);

  const distributionColumns = useMemo(() => [
    { 
      header: "Upload Date", 
      key: "createdAt", 
      sortable: true,
      render: (row) => new Date(row.createdAt).toLocaleDateString()
    },
    { header: "File Name", key: "fileName", sortable: true },
    { header: "Distributed Records", key: "totalRecords", sortable: true },
    { 
      header: "Assigned Agents", 
      key: "agents", 
      sortable: false,
      render: (row) => row.agents?.length || 0 
    },
    { 
      header: "Uploader", 
      key: "uploadedBy.name", 
      sortable: true,
      render: (row) => row.uploadedBy?.name || "System" 
    },
    { 
      header: "Status", 
      key: "status", 
      sortable: true,
      render: (row) => (
        <span
          className={`inline-flex px-2.5 py-0.5 text-xs font-bold rounded-full border ${
            row.status === "completed"
              ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border-green-100 dark:border-green-900/30"
              : row.status === "processing"
              ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400 border-yellow-100 dark:border-yellow-900/30"
              : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-100 dark:border-red-900/30"
          }`}
        >
          {row.status}
        </span>
      )
    },
    {
      header: "Actions",
      key: "actions",
      sortable: false,
      render: (row) => (
        <div className="flex gap-2">
          <button
            onClick={() => viewDistribution(row._id)}
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-950/50 px-3 py-1.5 rounded-lg transition-colors border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
          >
            View details
          </button>
          <button
            onClick={() => deleteDistribution(row._id)}
            className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 bg-red-50 dark:bg-red-950/30 hover:bg-red-100/50 dark:hover:bg-red-950/50 px-3 py-1.5 rounded-lg transition-colors border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
          >
            Delete
          </button>
        </div>
      )
    }
  ], [deleteDistribution, viewDistribution]);

  const TabButton = ({ id, label, count = null }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        const params = new URLSearchParams(window.location.search);
        params.set("tab", id);
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
      }}
      className={`px-5 py-2.5 font-semibold text-sm rounded-xl transition-all duration-200 border ${
        activeTab === id
          ? "bg-blue-600 text-white shadow-md shadow-blue-500/15 border-blue-600"
          : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 border-gray-200 dark:border-gray-800"
      }`}
    >
      {label}
      {count !== null && (
        <span
          className={`ml-2 px-2 py-0.5 rounded-full text-xs font-bold ${
            activeTab === id ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-50 flex flex-col font-sans">
      {/* Global Top Navigation */}
      <div className="bg-white/90 dark:bg-gray-900/90 border-b border-gray-200/80 dark:border-gray-800/80 sticky top-0 z-30 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="h-9 w-9 bg-blue-600 rounded-xl flex items-center justify-center mr-3 shadow-md shadow-blue-500/20">
                <svg
                  className="h-5 w-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                Distribution System
              </span>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 hover:text-red-700 hover:bg-red-50/50 dark:hover:bg-red-950/20 rounded-xl transition-all duration-200 border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
              >
                <svg
                  className="h-4.5 w-4.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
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
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-800 dark:text-red-400 rounded-2xl relative shadow-sm transition-all animate-in fade-in slide-in-from-top-2">
            <div className="flex justify-between items-start">
              <span className="text-sm font-medium">{error}</span>
              <button
                onClick={() => setError("")}
                className="ml-4 text-red-600 dark:text-red-400 hover:text-red-850 dark:hover:text-red-300 focus:outline-none"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/30 text-green-800 dark:text-green-400 rounded-2xl relative shadow-sm transition-all animate-in fade-in slide-in-from-top-2">
            <div className="flex justify-between items-start">
              <span className="text-sm font-medium">{success}</span>
              <button
                onClick={() => setSuccess("")}
                className="ml-4 text-green-600 dark:text-green-400 hover:text-green-850 dark:hover:text-green-300 focus:outline-none"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Dashboard Title Header */}
        <DashboardHeader
          unreadCount={unreadCount}
          onNotificationClick={handleOpenNotifications}
          title={
            activeTab === "overview"
              ? "Dashboard Overview"
              : activeTab === "command-center"
              ? "Operations War Room"
              : activeTab === "executive"
              ? "Executive Command Center"
              : activeTab === "optimization"
              ? "Workforce Capacity Planning"
              : activeTab === "resources"
              ? "Resource Management & Multi-Team Allocations"
              : activeTab === "security"
              ? "Enterprise Security Center & Access Governance"
              : activeTab === "agents"
              ? "Agent Management"
              : activeTab === "upload"
              ? "Upload & Distribute"
              : activeTab === "distributions"
              ? "Distribution History"
              : activeTab === "analytics"
              ? "Agent Performance Analytics"
              : activeTab === "workload"
              ? "Workload Balancing & Analytics"
              : activeTab === "reports"
              ? "Reports & Exports Dashboard"
              : activeTab === "automation"
              ? "Workflow Automation & Scheduled Tasks"
              : activeTab === "audit"
              ? "Administrator Audit Trail"
              : activeTab === "succession"
              ? "Succession Planning & Leadership Pipeline"
              : activeTab === "simulation"
              ? "Workforce Digital Twin & Simulator"
              : activeTab === "network"
              ? "Organizational Network Intelligence (ONI)"
              : activeTab === "workforce-intelligence"
              ? "Workforce Intelligence & Recommendations"
              : "System Activity Logs"
          }
          subtitle={
            activeTab === "overview"
              ? "Real-time key performance indicators, status allocations, and recent upload logs."
              : activeTab === "command-center"
              ? "Real-time system monitoring, automated alert correlation, incident response lifecycle, and notes board."
              : activeTab === "executive"
              ? "High-level organizational visibility, operational health monitoring, and AI-generated strategic insights."
              : activeTab === "optimization"
              ? "Proactively plan staffing requirements, run simulations, audit optimization deltas, and audit team capacity benchmarks."
              : activeTab === "resources"
              ? "Manage team members, audit utilization indices, run smart cross-team reallocations, and trace allocation plan logs."
              : activeTab === "security"
              ? "Monitor access governance, track authentication events, configure role template permissions, and run vulnerability scans."
              : activeTab === "agents"
              ? "Register, monitor, edit, and delete task agents participating in the system."
              : activeTab === "upload"
              ? "Import task files in Excel/CSV formats and automatically partition allocations to active agents."
              : activeTab === "distributions"
              ? "Access paginated summaries of past distributed workloads."
              : activeTab === "analytics"
              ? "Analyze agent productivity, task completion rates, workload metrics, and leaderboard rankings."
              : activeTab === "workload"
              ? "Identify overloaded agent queues, trigger task reassignments, and balance system operations."
              : activeTab === "reports"
              ? "Generate, download, and manage system performance reports."
              : activeTab === "automation"
              ? "Configure rules to automatically handle SLA risks, overdue queues, and schedule periodic reports."
              : activeTab === "audit"
              ? "View structural database state differencing snapshots, IP access locations, and administrator action logs."
              : activeTab === "succession"
              ? "Identify high-potential agents, leadership pipelines, succession tiers, and career roadmaps."
              : activeTab === "simulation"
              ? "Configure operational adjustments, run digital twin simulations, and forecast capacity/SLA trends."
              : activeTab === "network"
              ? "Analyze cross-department interaction strength, key network influencers, knowledge silos, and isolated nodes."
              : activeTab === "workforce-intelligence"
              ? "Consolidated workforce recommendations, critical operational risk analysis, and strategic intelligence briefing."
              : "Track administrative updates, upload status changes, and system modifications."
          }
        />

        {/* Tab Selection Row */}
        <div className="flex space-x-3 mb-8 overflow-x-auto pb-2 scrollbar-none">
          <TabButton id="overview" label="Dashboard Overview" />
          <TabButton id="command-center" label="Operations War Room" />
          <TabButton id="executive" label="Executive Command Center" />
          <TabButton id="optimization" label="Workforce Optimization" />
          <TabButton id="resources" label="Resource Management" />
          <TabButton id="security" label="Security Center" />
          <TabButton id="agents" label="Agents" count={agents.length} />
          <TabButton id="upload" label="Upload & Distribute" />
          <TabButton id="distributions" label="Distribution History" count={distributions.length} />
          <TabButton id="analytics" label="Analytics" />
          <TabButton id="workload" label="Workload Analytics" count={workloadData.length > 0 ? workloadData.length : null} />
          <TabButton id="reports" label="Reports" count={reports.length} />
          <TabButton id="automation" label="Automation Center" count={automationRules.length > 0 ? automationRules.length : null} />
          <TabButton id="activity" label="Activity" />
          <TabButton id="audit" label="Audit Trail" count={auditTotal > 0 ? auditTotal : null} />
          <TabButton id="succession" label="Succession Planning" />
          <TabButton id="simulation" label="Twin Simulation" />
          <TabButton id="network" label="Network Intelligence" />
          <TabButton id="workforce-intelligence" label="Workforce Intelligence" />
        </div>

        {/* Tab Content Components */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <KPICard
                title="Total Distributions"
                value={dashboardStats.totalDistributions}
                icon={
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                }
                subtitle="All time files uploaded"
              />

              <KPICard
                title="Total Records"
                value={dashboardStats.totalRecords}
                icon={
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                }
                subtitle="Aggregated records in system"
              />

              <KPICard
                title="Active Agents"
                value={dashboardStats.activeAgents}
                icon={
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                }
                subtitle={`Out of ${dashboardStats.totalAgents} registered agents`}
              />

              <KPICard
                title="Avg Records / Agent"
                value={dashboardStats.avgRecordsPerAgent}
                icon={
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                }
                subtitle="Equated agent load standard"
              />
            </div>

            {/* SLA Status Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <SLAStatusCard
                title="On Track Tasks"
                value={slaStats.onTrack}
                status="on_track"
                loading={loading}
              />
              <SLAStatusCard
                title="Approaching Deadline"
                value={slaStats.approaching}
                status="approaching_deadline"
                loading={loading}
              />
              <SLAStatusCard
                title="Overdue Tasks"
                value={slaStats.overdue}
                status="overdue"
                loading={loading}
              />
            </div>

            {/* Split Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Record Status Overview Card */}
              <SectionCard
                title="Record Status Overview"
                description="Status categorization of all records distributed across the system."
              >
                <div className="space-y-5">
                  {[
                    { label: "Completed", count: dashboardStats.completedRecords, color: "bg-green-500", text: "text-green-800 dark:text-green-400", bg: "bg-green-100 dark:bg-green-950/20" },
                    { label: "In Progress", count: dashboardStats.inProgressRecords, color: "bg-blue-500", text: "text-blue-800 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-950/20" },
                    { label: "Pending", count: dashboardStats.pendingRecords, color: "bg-yellow-500", text: "text-yellow-800 dark:text-yellow-400", bg: "bg-yellow-100 dark:bg-yellow-950/20" },
                    { label: "Failed", count: dashboardStats.failedRecords, color: "bg-red-500", text: "text-red-800 dark:text-red-400", bg: "bg-red-100 dark:bg-red-950/20" }
                  ].map((status) => {
                    const percentage = dashboardStats.totalRecords > 0
                      ? Math.round((status.count / dashboardStats.totalRecords) * 100)
                      : 0;
                    return (
                      <div key={status.label} className="space-y-1.5">
                        <div className="flex justify-between items-center text-sm font-semibold">
                          <span className="text-gray-700 dark:text-gray-300">{status.label}</span>
                          <span className="text-gray-900 dark:text-white">
                            {status.count} <span className="text-gray-400 dark:text-gray-500 font-medium">({percentage}%)</span>
                          </span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                          <div
                            className={`${status.color} h-2 rounded-full transition-all duration-500`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SectionCard>

              {/* Recent Activity Card */}
              <SectionCard
                title="Recent Activity"
                description="Log timeline of recent distributions and uploads."
              >
                <div className="space-y-4 max-h-72 overflow-y-auto scrollbar-none pr-1">
                  {dashboardStats.recentActivity.length > 0 ? (
                    dashboardStats.recentActivity.map((activity, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-3.5 p-3.5 bg-gray-50/50 dark:bg-gray-950/40 hover:bg-gray-50 dark:hover:bg-gray-800/30 border border-gray-100 dark:border-gray-800/60 rounded-xl transition-all duration-200"
                      >
                        <div className="flex-shrink-0">
                          <div className="w-9 h-9 bg-blue-50 dark:bg-blue-950/40 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex-grow min-w-0">
                          <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                            {activity.action}
                          </p>
                          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 truncate mt-0.5">
                            {activity.fileName}
                          </p>
                          <p className="text-[11px] text-gray-400 dark:text-gray-500 font-medium mt-1">
                            {activity.recordCount} records • {new Date(activity.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex-shrink-0">
                          <span
                            className={`inline-flex px-2 py-0.5 text-xs font-bold rounded-full border ${
                              activity.status === "completed"
                                ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border-green-100 dark:border-green-900/30"
                                : "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400 border-yellow-100 dark:border-yellow-900/30"
                            }`}
                          >
                            {activity.status}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-gray-400 dark:text-gray-500 font-medium">
                      No recent activity logs available.
                    </div>
                  )}
                </div>
              </SectionCard>
            </div>

            {/* Agent Performance Card */}
            <SectionCard
              title="Agent Performance Overview"
              description="Comparative metrics detailing completion rates and records counts for each agent."
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {agents.slice(0, 6).map((agent) => {
                  let agentRecords = 0;
                  let agentCompleted = 0;

                  distributions.forEach((dist) => {
                    const agentData = dist.agents?.find(
                      (a) => (a.agentId?._id || a.agentId) === agent._id
                    );
                    if (agentData) {
                      agentRecords += agentData.assignedCount || 0;
                      agentCompleted +=
                        agentData.records?.filter(
                          (r) => r.status === "completed"
                        ).length || 0;
                    }
                  });

                  const completionRate =
                    agentRecords > 0
                      ? Math.round((agentCompleted / agentRecords) * 100)
                      : 0;

                  return (
                    <div
                      key={agent._id}
                      className="border border-gray-200/80 dark:border-gray-800 rounded-2xl p-5 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-sm transition-all duration-200 bg-white dark:bg-gray-900"
                    >
                      <div className="flex items-center justify-between mb-3 gap-2">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                          {agent.name}
                        </h4>
                        <span
                          className={`inline-flex px-2 py-0.5 text-xs font-bold rounded-full border ${
                            agent.isActive
                              ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border-green-100 dark:border-green-900/30"
                              : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-100 dark:border-red-900/30"
                          }`}
                        >
                          {agent.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold truncate mb-4">
                        {agent.email}
                      </p>
                      <div className="space-y-2.5">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-gray-500 dark:text-gray-400">Assigned Records</span>
                          <span className="text-gray-900 dark:text-white font-bold">{agentRecords}</span>
                        </div>
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-gray-500 dark:text-gray-400">Completed Task Count</span>
                          <span className="text-green-600 dark:text-green-400 font-bold">{agentCompleted}</span>
                        </div>
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-gray-500 dark:text-gray-400">Completion rate</span>
                          <span className="text-gray-900 dark:text-white font-bold">{completionRate}%</span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 mt-2">
                          <div
                            className="bg-green-500 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${completionRate}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionCard>
          </div>
        )}

        {activeTab === "command-center" && (
          <div className="animate-in fade-in duration-300">
            <OperationsWarRoom />
          </div>
        )}

        {activeTab === "optimization" && (
          <div className="animate-in fade-in duration-300">
            <OptimizationDashboard />
          </div>
        )}

        {activeTab === "resources" && (
          <div className="animate-in fade-in duration-300">
            <ResourceDashboard />
          </div>
        )}

        {activeTab === "security" && (
          <div className="animate-in fade-in duration-300">
            <SecurityDashboard />
          </div>
        )}

        {activeTab === "executive" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* KPI Cards Grid */}
            <ExecutiveKPIGrid metrics={executiveData?.executiveMetrics} />

            {/* Health dial & Risk heatmap split row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <BusinessHealthScore health={executiveData?.businessHealth} />
              </div>
              <div className="lg:col-span-2">
                <OperationalRiskMatrix risks={executiveData?.operationalRisks} />
              </div>
            </div>

            {/* Historical trend charts */}
            <ExecutiveTrendCharts snapshots={executiveData?.executiveSnapshots} />

            {/* Priorities action center & AI Executive Briefing split row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ExecutiveInsightsPanel insights={executiveData?.aiInsights} loading={executiveLoading} />
              </div>
              <div className="lg:col-span-1">
                <ExecutiveActionCenter actions={executiveData?.executiveActions} />
              </div>
            </div>

            {/* Department Performance breakdown */}
            <div className="space-y-4">
              <div className="flex flex-col gap-1">
                <h4 className="text-sm font-bold text-gray-850 dark:text-gray-255">Regional Department Performance</h4>
                <p className="text-xxs text-gray-550 dark:text-gray-400 font-semibold uppercase tracking-wider">Operational parameters grouped by real department and team settings</p>
              </div>
              <DepartmentPerformanceTable departments={executiveData?.departmentPerformance} loading={executiveLoading} />
            </div>
          </div>
        )}

        {activeTab === "agents" && (
          <div className="animate-in fade-in duration-300">
            <SectionCard
              title="Agent Directory"
              description="Complete list of all registered team members and user credentials."
              actions={
                <button
                  onClick={() => setShowAddAgent(!showAddAgent)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-semibold text-sm flex items-center shadow-sm transition-all duration-200 cursor-pointer"
                >
                  <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={showAddAgent ? "M20 12H4" : "M12 4v16m8-8H4"} />
                  </svg>
                  {showAddAgent ? "Close Form" : "Add Agent"}
                </button>
              }
            >
              {/* Form to Create Agent */}
              {showAddAgent && (
                <div className="mb-6 p-5 border border-gray-100 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-950/30 animate-in fade-in slide-in-from-top-2">
                  <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">Add New Agent Details</h3>
                  <form
                    onSubmit={handleAddAgent}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
                  >
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={agentForm.name}
                      onChange={(e) => setAgentForm({ ...agentForm, name: e.target.value })}
                      className="px-3.5 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-medium"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={agentForm.email}
                      onChange={(e) => setAgentForm({ ...agentForm, email: e.target.value })}
                      className="px-3.5 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-medium"
                      required
                    />
                    <select
                      value={agentForm.countryCode}
                      onChange={(e) => setAgentForm({ ...agentForm, countryCode: e.target.value })}
                      className="px-3.5 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-medium"
                      required
                    >
                      {countryCodes.map((country) => (
                        <option key={`${country.code}-${country.name}`} value={country.code}>
                          {country.flag} {country.code} - {country.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      placeholder="Phone (10-digits)"
                      value={agentForm.phone}
                      onChange={(e) => setAgentForm({ ...agentForm, phone: e.target.value })}
                      className="px-3.5 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-medium"
                      maxLength="10"
                      pattern="[0-9]{10}"
                      required
                    />
                    <input
                      type="password"
                      placeholder="Security Password"
                      value={agentForm.password}
                      onChange={(e) => setAgentForm({ ...agentForm, password: e.target.value })}
                      className="px-3.5 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-medium"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Department (e.g. Finance)"
                      value={agentForm.department}
                      onChange={(e) => setAgentForm({ ...agentForm, department: e.target.value })}
                      className="px-3.5 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-medium"
                    />
                    <input
                      type="text"
                      placeholder="Team (e.g. Alpha)"
                      value={agentForm.team}
                      onChange={(e) => setAgentForm({ ...agentForm, team: e.target.value })}
                      className="px-3.5 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-medium"
                    />
                    <div className="flex space-x-2 sm:col-span-2 lg:col-span-1">
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-grow px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:bg-green-300 font-bold text-sm shadow-sm cursor-pointer"
                      >
                        {loading ? "Adding..." : "Add Agent"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddAgent(false)}
                        className="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 font-semibold text-sm cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Advanced Filtering, Chips, and Saved Presets for Agents */}
              <div className="mt-4 mb-6 space-y-4">
                <FilterBar
                  type="agent"
                  filters={agentFilters}
                  onChange={(newFilters) => {
                    setAgentFilters(newFilters);
                    syncFiltersToURL("agents", newFilters);
                  }}
                />
                <ActiveFilterChips
                  filters={agentFilters}
                  onRemove={(key) => {
                    const newFilters = { ...agentFilters, [key]: "" };
                    setAgentFilters(newFilters);
                    syncFiltersToURL("agents", newFilters);
                  }}
                  onClearAll={() => {
                    const newFilters = { status: "", search: "" };
                    setAgentFilters(newFilters);
                    syncFiltersToURL("agents", newFilters);
                  }}
                />
                <SavedFilterPresets
                  type="agent"
                  currentFilters={agentFilters}
                  onSelect={(presetFilters) => {
                    const newFilters = { ...agentFilters, ...presetFilters };
                    setAgentFilters(newFilters);
                    syncFiltersToURL("agents", newFilters);
                  }}
                />
              </div>

              {/* Reusable DataTable Component replacing legacy table markup */}
              <DataTable
                columns={agentColumns}
                data={agents}
                loading={loading}
                emptyMessage="No agents found. Add your first agent using the action button."
                showSearch={false}
                defaultSortKey="name"
                defaultSortOrder="asc"
              />
            </SectionCard>
          </div>
        )}

        {activeTab === "upload" && (
          <div className="animate-in fade-in duration-300">
            <SectionCard
              title="Upload & Process Workloads"
              description="Import data templates to dispatch sequential and balanced queues."
            >
              <div className="mb-8 p-5 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-2xl flex items-start">
                <svg className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-blue-900 dark:text-blue-300">Format Instructions</h4>
                  <p className="text-xs text-blue-700 dark:text-blue-400 font-medium leading-relaxed">
                    Upload CSV or Microsoft Excel spreadsheets. The validation parser requires columns named exactly:
                    <strong className="underline decoration-blue-300 dark:decoration-blue-750 mx-1">FirstName</strong>,
                    <strong className="underline decoration-blue-300 dark:decoration-blue-750 mx-1">Phone</strong>, and
                    <strong className="underline decoration-blue-300 dark:decoration-blue-750 mx-1">Notes</strong>.
                    You can also optionally include <strong className="underline decoration-blue-300 dark:decoration-blue-750 mx-1">Priority</strong> (low, medium, high, critical) and <strong className="underline decoration-blue-300 dark:decoration-blue-750 mx-1">DueDate</strong> columns.
                  </p>
                  <p className="text-xs text-blue-800 dark:text-blue-300 font-bold pt-1">
                    System Configuration Status: {agents.length} active agents.
                  </p>
                </div>
              </div>

              <form onSubmit={handleFileUpload} className="space-y-6 max-w-xl">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300">Select task file</label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-6 hover:border-blue-500 dark:hover:border-blue-400 transition-colors bg-gray-50/20 dark:bg-gray-900/10 text-center relative cursor-pointer">
                    <input
                      id="file-upload"
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      onChange={(e) => setUploadedFile(e.target.files[0])}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      required
                    />
                    <svg className="h-10 w-10 text-gray-400 dark:text-gray-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300 block">
                      {uploadedFile ? uploadedFile.name : "Click or drag file to upload"}
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-550 block mt-1">
                      {uploadedFile ? `${(uploadedFile.size / 1024).toFixed(1)} KB` : "CSV, XLSX, XLS files up to 10MB"}
                    </span>
                  </div>
                </div>

                {uploadProgress > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-gray-600 dark:text-gray-400">
                      <span>Uploading Content</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || agents.length === 0}
                  className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-200 dark:disabled:bg-gray-800 disabled:text-gray-400 dark:disabled:text-gray-600 disabled:cursor-not-allowed font-bold text-sm shadow-sm transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4}></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Distributing Records...
                    </>
                  ) : (
                    <>
                      <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      Run Allocation Engine
                    </>
                  )}
                </button>
              </form>
            </SectionCard>
          </div>
        )}

        {activeTab === "distributions" && (
          <div className="animate-in fade-in duration-300">
            <SectionCard
              title="Distribution Logs"
              description="Historical compilation of uploaded task distributions."
            >
              {/* Advanced Filtering, Chips, and Saved Presets for Distributions */}
              <div className="mt-4 mb-6 space-y-4">
                <FilterBar
                  type="distribution"
                  filters={distributionFilters}
                  onChange={(newFilters) => {
                    setDistributionFilters(newFilters);
                    syncFiltersToURL("distributions", newFilters);
                  }}
                  agents={agents}
                />
                <ActiveFilterChips
                  filters={distributionFilters}
                  onRemove={(key) => {
                    const newFilters = { ...distributionFilters, [key]: "" };
                    setDistributionFilters(newFilters);
                    syncFiltersToURL("distributions", newFilters);
                  }}
                  onClearAll={() => {
                    const newFilters = { status: "", agentId: "", from: "", to: "", search: "" };
                    setDistributionFilters(newFilters);
                    syncFiltersToURL("distributions", newFilters);
                  }}
                  agents={agents}
                />
                <SavedFilterPresets
                  type="distribution"
                  currentFilters={distributionFilters}
                  onSelect={(presetFilters) => {
                    const newFilters = { ...distributionFilters, ...presetFilters };
                    setDistributionFilters(newFilters);
                    syncFiltersToURL("distributions", newFilters);
                  }}
                />
              </div>

              {/* Reusable DataTable Component replacing legacy table markup */}
              <DataTable
                columns={distributionColumns}
                data={distributions}
                loading={loading}
                emptyMessage="No task allocations distributed yet."
                showSearch={false}
                defaultSortKey="createdAt"
                defaultSortOrder="desc"
              />
            </SectionCard>
          </div>
        )}

               {activeTab === "analytics" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Sub-tab navigation */}
            <div className="flex border-b border-gray-200 dark:border-gray-800 gap-1 mb-6 overflow-x-auto">
              <button
                onClick={() => setAnalyticsSubTab("overview")}
                className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  analyticsSubTab === "overview"
                    ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
                    : "border-transparent text-gray-500 hover:text-gray-750 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                Performance Overview
              </button>
              <button
                onClick={() => setAnalyticsSubTab("scorecards")}
                className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  analyticsSubTab === "scorecards"
                    ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
                    : "border-transparent text-gray-500 hover:text-gray-750 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                Agent Scorecards
              </button>
              <button
                onClick={() => setAnalyticsSubTab("predictions")}
                className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  analyticsSubTab === "predictions"
                    ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
                    : "border-transparent text-gray-500 hover:text-gray-750 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                Predictions
              </button>
              <button
                onClick={() => setAnalyticsSubTab("ai")}
                className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  analyticsSubTab === "ai"
                    ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
                    : "border-transparent text-gray-500 hover:text-gray-750 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                AI Operations Assistant
              </button>
            </div>

            {analyticsSubTab === "overview" ? (
              <div className="space-y-8 animate-in fade-in duration-300">
                {/* Analytics Filters component */}
                <AnalyticsFilters
                  period={analyticsFilters.period}
                  fromDate={analyticsFilters.fromDate}
                  toDate={analyticsFilters.toDate}
                  onChange={(newFilters) => {
                    setAnalyticsFilters(newFilters);
                    syncFiltersToURL("analytics", newFilters);
                  }}
                />

                {/* Analytics KPI Overview Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <PerformanceCard
                    title="Total Tasks Completed"
                    value={analyticsData.totalTasksCompleted}
                    icon={
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    }
                    trend="Completed workloads"
                    trendType="up"
                    loading={analyticsLoading}
                  />

                  <PerformanceCard
                    title="Active Agents"
                    value={analyticsData.activeAgents}
                    icon={
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    }
                    trend="Agents with status active"
                    trendType="neutral"
                    loading={analyticsLoading}
                  />

                  <PerformanceCard
                    title="Avg Completion Rate"
                    value={`${analyticsData.averageCompletionRate}%`}
                    icon={
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    }
                    trend="Overall success percentage"
                    trendType={analyticsData.averageCompletionRate >= 70 ? "up" : "neutral"}
                    loading={analyticsLoading}
                  />

                  <PerformanceCard
                    title="Pending Tasks"
                    value={analyticsData.completionMetrics?.pending || 0}
                    icon={
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    }
                    trend="Unfinished record queues"
                    trendType="neutral"
                    loading={analyticsLoading}
                  />
                </div>

                {/* Performance Charts (SVG visualizers) */}
                <PerformanceChart
                  topPerformers={analyticsData.topPerformers}
                  completionMetrics={analyticsData.completionMetrics}
                  loading={analyticsLoading}
                />

                {/* Leaderboard Rankings Table */}
                <SectionCard
                  title="Agent Performance Leaderboard"
                  description="Ranked overview of all active agents based on workload completion rate and capacity."
                >
                  <LeaderboardTable data={analyticsData.topPerformers} loading={analyticsLoading} />
                </SectionCard>
              </div>
            ) : analyticsSubTab === "scorecards" ? (
              <div className="space-y-8 animate-in fade-in duration-300">
                {/* Scorecards summary KPI Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Team Avg Score</span>
                      <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{performanceLoading ? "..." : `${performanceData.teamAverageScore} / 100`}</h3>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded-2xl">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Top Performers (A+/A)</span>
                      <h3 className="text-3xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight">
                        {performanceLoading ? "..." : (performanceData.scoreDistribution["A+"] || 0) + (performanceData.scoreDistribution["A"] || 0)}
                      </h3>
                    </div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-2xl">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-850 rounded-2xl p-6 shadow-sm flex items-center justify-between">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Average Performers (B)</span>
                      <h3 className="text-3xl font-black text-blue-600 dark:text-blue-400 tracking-tight">{performanceLoading ? "..." : performanceData.scoreDistribution["B"] || 0}</h3>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded-2xl">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider block">Improvement Needed</span>
                      <h3 className="text-3xl font-black text-rose-600 dark:text-rose-400 tracking-tight">{performanceLoading ? "..." : performanceData.improvementNeeded.length}</h3>
                    </div>
                    <div className="p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-2xl">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {performanceLoading && performanceData.agents.length === 0 ? (
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center shadow-sm animate-pulse">
                    <div className="h-6 w-48 bg-gray-200 dark:bg-gray-800 rounded mx-auto mb-4"></div>
                    <div className="h-4 w-72 bg-gray-200 dark:bg-gray-800 rounded mx-auto"></div>
                  </div>
                ) : performanceData.agents.length === 0 ? (
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center shadow-sm">
                    <p className="text-sm font-semibold text-gray-400 dark:text-gray-550">No agent performance scorecards recorded.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-in fade-in duration-300">
                    {/* Left: Leaderboard Column */}
                    <div className="lg:col-span-1 space-y-6">
                      <SectionCard
                        title="Scorecard Leaderboard"
                        description="Select an agent to inspect performance scorecards, coaching tips, and historical charts."
                      >
                        <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
                          {[...performanceData.agents]
                            .sort((a, b) => b.metrics.performanceScore - a.metrics.performanceScore)
                            .map((item, idx) => {
                              const isSelected = selectedAgentId === item.agentId;
                              const gradeStyles = {
                                "A+": "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30",
                                "A": "text-green-600 bg-green-50 dark:bg-green-950/20 border-green-100 dark:border-green-900/30",
                                "B": "text-blue-600 bg-blue-50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/30",
                                "C": "text-amber-600 bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900/30",
                                "D": "text-rose-600 bg-rose-50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-900/30"
                              };
                              return (
                                <div
                                  key={item.agentId}
                                  onClick={() => setSelectedAgentId(item.agentId)}
                                  className={`p-3.5 border rounded-xl flex items-center justify-between cursor-pointer transition-all duration-200 ${
                                    isSelected
                                      ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/15 shadow-sm"
                                      : "border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-700"
                                  }`}
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span className="text-xs font-bold text-gray-400 dark:text-gray-500 w-5 text-center">
                                      #{idx + 1}
                                    </span>
                                    <div className="min-w-0">
                                      <h5 className="text-xs font-bold text-gray-900 dark:text-white truncate">
                                        {item.name}
                                      </h5>
                                      <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 truncate">
                                        {item.email}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2.5 flex-shrink-0">
                                    <div className="text-right">
                                      <span className="text-xs font-black text-gray-900 dark:text-white">
                                        {item.metrics.performanceScore}
                                      </span>
                                      <span className="text-[10px] text-gray-400 dark:text-gray-500 block">
                                        Score
                                      </span>
                                    </div>
                                    <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded border ${gradeStyles[item.metrics.grade] || gradeStyles["D"]}`}>
                                      {item.metrics.grade}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      </SectionCard>
                    </div>

                    {/* Right: Selected Agent Analytics View */}
                    <div className="lg:col-span-2 space-y-6">
                      {(() => {
                        const activeAgent = performanceData.agents.find(a => a.agentId === selectedAgentId);
                        if (!activeAgent) return null;

                        const rank = [...performanceData.agents]
                          .sort((a, b) => b.metrics.performanceScore - a.metrics.performanceScore)
                          .findIndex(a => a.agentId === selectedAgentId) + 1;

                        return (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch animate-in fade-in duration-300">
                            {/* Score Card */}
                            <div className="md:col-span-2">
                              <PerformanceScoreCard
                                agent={activeAgent}
                                rank={rank}
                                totalAgents={performanceData.agents.length}
                              />
                            </div>

                            {/* Trend Chart */}
                            <div className="md:col-span-1">
                              <PerformanceTrendChart agent={activeAgent} />
                            </div>

                            {/* Coaching Insights */}
                            <div className="md:col-span-1">
                              <CoachingInsights agent={activeAgent} />
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                )}
              </div>
            ) : analyticsSubTab === "predictions" ? (
              <div className="space-y-8 animate-in fade-in duration-300">
                {/* Risk summary KPI Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-gray-450 dark:text-gray-555 uppercase tracking-wider block">Team Avg Risk Index</span>
                      <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{riskLoading ? "..." : `${riskData.globalMetrics.totalRisk} / 100`}</h3>
                    </div>
                    <div className="p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-2xl">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex items-center justify-between">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-gray-455 dark:text-gray-550 uppercase tracking-wider block">Critical Risks</span>
                      <h3 className="text-3xl font-black text-rose-600 dark:text-rose-400 tracking-tight">{riskLoading ? "..." : riskData.globalMetrics.criticalRisksCount}</h3>
                    </div>
                    <div className="p-3 bg-rose-100 dark:bg-rose-950/40 text-rose-650 dark:text-rose-455 rounded-2xl">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-900 border border-gray-205 dark:border-gray-850 rounded-2xl p-6 shadow-sm flex items-center justify-between">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-gray-450 dark:text-gray-555 uppercase tracking-wider block">Impending SLA Breaches</span>
                      <h3 className="text-3xl font-black text-amber-600 dark:text-amber-450 tracking-tight">{riskLoading ? "..." : riskData.globalMetrics.upcomingSLABreaches}</h3>
                    </div>
                    <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-2xl">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {riskLoading && riskData.agents.length === 0 ? (
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center shadow-sm animate-pulse">
                    <div className="h-6 w-48 bg-gray-200 dark:bg-gray-800 rounded mx-auto mb-4"></div>
                    <div className="h-4 w-72 bg-gray-200 dark:bg-gray-800 rounded mx-auto"></div>
                  </div>
                ) : riskData.agents.length === 0 ? (
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center shadow-sm">
                    <p className="text-sm font-semibold text-gray-400 dark:text-gray-550">No agent risk profiles recorded.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-in fade-in duration-300">
                    {/* Left: Leaderboard Column */}
                    <div className="lg:col-span-1 space-y-6">
                      <SectionCard
                        title="Risk Leaderboard"
                        description="Select an agent to view real-time risk calculations, SVG charts, and predictive warnings."
                      >
                        <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
                          {[...riskData.agents]
                            .sort((a, b) => b.metrics.riskScore - a.metrics.riskScore)
                            .map((item, idx) => {
                              const isSelected = selectedAgentId === item.agentId;
                              const categoryColors = {
                                "Critical Risk": "text-rose-600 bg-rose-50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-900/30",
                                "High Risk": "text-amber-600 bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900/30",
                                "Medium Risk": "text-blue-600 bg-blue-50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/30",
                                "Low Risk": "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30"
                              };
                              return (
                                <div
                                  key={item.agentId}
                                  onClick={() => setSelectedAgentId(item.agentId)}
                                  className={`p-3.5 border rounded-xl flex items-center justify-between cursor-pointer transition-all duration-200 ${
                                    isSelected
                                      ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/15 shadow-sm"
                                      : "border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-700"
                                  }`}
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span className="text-xs font-bold text-gray-400 dark:text-gray-500 w-5 text-center">
                                      #{idx + 1}
                                    </span>
                                    <div className="min-w-0">
                                      <h5 className="text-xs font-bold text-gray-900 dark:text-white truncate">
                                        {item.name}
                                      </h5>
                                      <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 truncate">
                                        {item.email}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2.5 flex-shrink-0">
                                    <div className="text-right">
                                      <span className="text-xs font-black text-gray-900 dark:text-white">
                                        {item.metrics.riskScore}
                                      </span>
                                      <span className="text-[10px] text-gray-400 dark:text-gray-550 block">
                                        Risk
                                      </span>
                                    </div>
                                    <span className={`px-2 py-0.5 text-[9px] font-extrabold rounded border ${categoryColors[item.metrics.riskCategory] || categoryColors["Low Risk"]}`}>
                                      {item.metrics.riskCategory.split(' ')[0]}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      </SectionCard>
                    </div>

                    {/* Right: Selected Agent Analytics View */}
                    <div className="lg:col-span-2 space-y-6">
                      {(() => {
                        const activeAgent = riskData.agents.find(a => a.agentId === selectedAgentId);
                        if (!activeAgent) return null;

                        const rank = [...riskData.agents]
                          .sort((a, b) => b.metrics.riskScore - a.metrics.riskScore)
                          .findIndex(a => a.agentId === selectedAgentId) + 1;

                        return (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch animate-in fade-in duration-300">
                            {/* Risk Score Card */}
                            <div className="md:col-span-2">
                              <RiskScoreCard
                                agent={activeAgent}
                                rank={rank}
                                totalAgents={riskData.agents.length}
                              />
                            </div>

                            {/* Risk Distribution Chart */}
                            <div className="md:col-span-2">
                              <RiskDistributionChart
                                agent={activeAgent}
                                scoreDistribution={riskData.scoreDistribution}
                              />
                            </div>

                            {/* Risk Insights Panel */}
                            <div className="md:col-span-2">
                              <RiskInsightsPanel agent={activeAgent} />
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start animate-in fade-in duration-300">
                {/* Left: Strategic Briefing and Insights */}
                <div className="xl:col-span-2 space-y-8">
                  <ExecutiveSummaryCard
                    data={aiExecData}
                    loading={aiExecLoading}
                  />
                  <AIInsightsPanel
                    data={aiInsightsData}
                    loading={aiInsightsLoading}
                  />
                </div>

                {/* Right: Agent Specific Coaching */}
                <div className="xl:col-span-1">
                  <AICoachingCard
                    agents={performanceData.agents}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "workload" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Workload Summary Metric Board */}
            <WorkloadSummaryCard metrics={workloadData} loading={workloadLoading} />

            {/* Distribution Visualizer Chart */}
            <WorkloadDistributionChart metrics={workloadData} loading={workloadLoading} />

            {/* Detailed Workload Management Grid */}
            <SectionCard
              title="Workload Management & Reallocation"
              description="Monitor individual health indices and trigger bulk workload rebalancing."
              actions={
                <select
                  value={workloadHealthFilter}
                  onChange={(e) => setWorkloadHealthFilter(e.target.value)}
                  className="text-xs font-semibold border border-gray-250 dark:border-gray-800 rounded-xl px-3 py-2 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
                >
                  <option value="all">All Health Statuses</option>
                  <option value="Healthy">Healthy Only</option>
                  <option value="Moderate">Moderate Only</option>
                  <option value="Overloaded">Overloaded Only</option>
                </select>
              }
            >
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                  <thead className="bg-gray-50 dark:bg-gray-950/40">
                    <tr>
                      <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Agent Name</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Active / Total Tasks</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">Overdue</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">Critical</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Health Score</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                    {(workloadHealthFilter === "all" ? workloadData : workloadData.filter(item => item.status === workloadHealthFilter)).map((agent) => (
                      <tr key={agent.agentId} className="hover:bg-gray-50/50 dark:hover:bg-gray-950/20 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-bold text-gray-900 dark:text-white">{agent.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-gray-550 dark:text-gray-400">{agent.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-gray-900 dark:text-white">
                          {agent.activeTasks} <span className="text-gray-400 font-medium">/ {agent.totalAssigned}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-bold text-rose-600 dark:text-rose-450">{agent.overdueTasks}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-bold text-purple-650 dark:text-purple-400">{agent.criticalTasks}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-bold">
                          <span className={`inline-flex px-2 py-0.5 rounded-lg text-xs font-bold ${
                            agent.healthScore >= 80 ? "text-emerald-700 bg-emerald-50 dark:bg-emerald-950/20" :
                            agent.healthScore >= 50 ? "text-amber-700 bg-amber-50 dark:bg-amber-950/20" :
                            "text-rose-700 bg-rose-50 dark:bg-rose-950/20"
                          }`}>
                            {agent.healthScore}%
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2.5 py-0.5 text-[10px] font-bold rounded-full border uppercase tracking-wider ${
                            agent.status === "Healthy" ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border-green-100 dark:border-green-900/30" :
                            agent.status === "Moderate" ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-450 border-yellow-100 dark:border-yellow-900/30" :
                            "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-100 dark:border-red-900/30"
                          }`}>
                            {agent.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs">
                          <button
                            type="button"
                            disabled={agent.activeTasks === 0}
                            onClick={() => {
                              setSelectedSourceAgentId(agent.agentId);
                              setSelectedDistributionId("");
                              setSelectedRecordIds([]);
                              setReassignDrawerOpen(true);
                            }}
                            className="text-blue-650 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-bold bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-950/50 px-3 py-1.5 rounded-lg transition-all duration-200 border border-transparent hover:border-blue-100 dark:hover:border-blue-900/30 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                          >
                            Reassign Work
                          </button>
                        </td>
                      </tr>
                    ))}
                    {(workloadHealthFilter === "all" ? workloadData : workloadData.filter(item => item.status === workloadHealthFilter)).length === 0 && (
                      <tr>
                        <td colSpan="8" className="px-6 py-12 text-center text-xs font-semibold text-gray-400 dark:text-gray-550">
                          No agent workloads match the filter criteria.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Generate Report Control Panel */}
            <SectionCard
              title="Generate New Report"
              description="Compile distribution database aggregates, active statuses, and agent capacities into an exportable document."
            >
              <form onSubmit={handleGenerateReport} className="grid grid-cols-1 md:grid-cols-4 gap-5 items-end">
                {/* Select Report Type */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Report Type</label>
                  <select
                    value={generateType}
                    onChange={(e) => setGenerateType(e.target.value)}
                    className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-3 bg-gray-50/50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
                  >
                    <option value="analytics">Analytics Summary</option>
                    <option value="leaderboard">Performance Leaderboard</option>
                    <option value="performance">Agent Performance Detail</option>
                  </select>
                </div>

                {/* Select Preset Period */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Date Period</label>
                  <select
                    value={generatePeriod}
                    onChange={(e) => {
                      setGeneratePeriod(e.target.value);
                      if (e.target.value !== "custom") {
                        setGenerateFrom("");
                        setGenerateTo("");
                      }
                    }}
                    className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-3 bg-gray-50/50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
                  >
                    <option value="7d">Last 7 Days</option>
                    <option value="30d">Last 30 Days</option>
                    <option value="month">Current Month</option>
                    <option value="custom">Custom Date Range</option>
                  </select>
                </div>

                {/* Custom Pickers */}
                {generatePeriod === "custom" ? (
                  <>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">From</label>
                      <input
                        type="date"
                        value={generateFrom}
                        onChange={(e) => setGenerateFrom(e.target.value)}
                        className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">To</label>
                      <input
                        type="date"
                        value={generateTo}
                        onChange={(e) => setGenerateTo(e.target.value)}
                        className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
                        required
                      />
                    </div>
                  </>
                ) : (
                  <div className="md:col-span-2" />
                )}

                {/* Action Button */}
                <div className="md:col-span-4 flex justify-end mt-2">
                  <button
                    type="submit"
                    disabled={generatingReport}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {generatingReport ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4}></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Compiling report...
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Generate Report
                      </>
                    )}
                  </button>
                </div>
              </form>
            </SectionCard>

            {/* Reports List and Local History Section */}
            <div className="space-y-6">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Report History Logs</h3>
                <p className="text-xs text-gray-550 dark:text-gray-400 font-semibold">
                  Access generated snapshot reports and download copies in CSV or JSON formats.
                </p>
              </div>

              {/* History Search & Presets Filters Component */}
              <ReportFilters
                filters={reportsFilters}
                onChange={(newFilters) => {
                  setReportsFilters(newFilters);
                  syncFiltersToURL("reports", newFilters);
                }}
              />

              {/* Grid of Report Cards (recent reports up to 4 items for quick access) */}
              {filteredReports.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-300">
                  {filteredReports.slice(0, 4).map((rep) => (
                    <ReportCard
                      key={rep._id}
                      report={rep}
                      onDownloadJSON={downloadReportJSON}
                      onDownloadCSV={downloadReportCSV}
                    />
                  ))}
                </div>
              )}

              {/* Detailed Report History DataTable */}
              <SectionCard
                title="All Snapshot Records"
                description="List of all generated summaries in database storage."
              >
                <ReportHistoryTable
                  reports={filteredReports}
                  loading={reportsLoading}
                  onDownloadJSON={downloadReportJSON}
                  onDownloadCSV={downloadReportCSV}
                />
              </SectionCard>
            </div>
          </div>
        )}

        {activeTab === "automation" && (
          <div className="space-y-10 animate-in fade-in duration-300">
            {/* Metrics Row */}
            <AutomationMetricsCard metrics={automationMetrics} loading={automationLoading} />

            {/* AI Recommendations Panel (Enterprise Manual Approval Flow) */}
            <div className="space-y-5">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">AI-Recommended Operations Rules</h3>
                </div>
                <p className="text-xs text-gray-550 dark:text-gray-400 font-semibold">
                  Intelligent rules suggested by the AI Operations Coaching Assistant. Approve recommended rules to activate immediately.
                </p>
              </div>

              {[
                {
                  name: "AI Recommended: SLA Risk Alert",
                  triggerType: "SLA_RISK",
                  condition: { field: "slaRisk", operator: "==", value: "Critical Risk" },
                  action: { type: "CREATE_ALERT", params: { message: "Critical SLA Breach Risk detected. Operations review requested." } }
                },
                {
                  name: "AI Recommended: Capacity Overload Monitor",
                  triggerType: "WORKLOAD_THRESHOLD",
                  condition: { field: "activeTasks", operator: ">", value: 15 },
                  action: { type: "CREATE_ALERT", params: { message: "Agent capacity exceeded normal queue threshold." } }
                },
                {
                  name: "AI Recommended: Weekly Analytics Report",
                  triggerType: "WEEKLY_REPORT",
                  condition: null,
                  action: { type: "GENERATE_REPORT", params: { reportType: "analytics" } }
                }
              ].filter(
                (rec) => !automationRules.some(r => r.triggerType === rec.triggerType && r.condition?.field === rec.condition?.field && r.condition?.value === rec.condition?.value)
              ).length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      name: "AI Recommended: SLA Risk Alert",
                      triggerType: "SLA_RISK",
                      condition: { field: "slaRisk", operator: "==", value: "Critical Risk" },
                      action: { type: "CREATE_ALERT", params: { message: "Critical SLA Breach Risk detected. Operations review requested." } },
                      description: "Alerts administrative leads instantly when predictive engine flags a critical SLA breach likelihood."
                    },
                    {
                      name: "AI Recommended: Capacity Overload Monitor",
                      triggerType: "WORKLOAD_THRESHOLD",
                      condition: { field: "activeTasks", operator: ">", value: 15 },
                      action: { type: "CREATE_ALERT", params: { message: "Agent capacity exceeded normal queue threshold." } },
                      description: "Fires notification warning when active agent workload task depth exceeds 15 assigned files."
                    },
                    {
                      name: "AI Recommended: Weekly Analytics Report",
                      triggerType: "WEEKLY_REPORT",
                      condition: null,
                      action: { type: "GENERATE_REPORT", params: { reportType: "analytics" } },
                      description: "Triggers fully consolidated operational analytics reporting automatically every Friday evening."
                    }
                  ].filter(
                    (rec) => !automationRules.some(r => r.triggerType === rec.triggerType && r.condition?.field === rec.condition?.field && r.condition?.value === rec.condition?.value)
                  ).map((rec, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-br from-indigo-50/40 to-blue-50/20 dark:from-gray-900/60 dark:to-gray-905/30 border border-blue-150/40 dark:border-gray-800 rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow transition-all duration-300"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 text-[9px] font-extrabold bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 rounded-full border border-blue-200 dark:border-blue-900/50 uppercase tracking-wider">
                            AI Recommendation
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white">{rec.name}</h4>
                        <p className="text-xxs text-gray-500 dark:text-gray-400 font-semibold leading-relaxed">{rec.description}</p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-gray-150/40 dark:border-gray-800/60 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">
                          {rec.triggerType.replace(/_/g, " ")}
                        </span>
                        <button
                          onClick={() => handleSaveRule(rec)}
                          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xxs font-bold shadow transition-all hover:-translate-y-0.5 cursor-pointer"
                        >
                          Approve & Activate
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-emerald-50/25 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 p-5 rounded-2xl text-center shadow-sm">
                  <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-400">
                    ✓ All AI-recommended operational rules have been approved and activated!
                  </p>
                </div>
              )}
            </div>

            {/* Active Triggers & Rule Configurations */}
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Active Rule Triggers</h3>
                  <p className="text-xs text-gray-550 dark:text-gray-400 font-semibold">
                    Manage status toggles, execution schedules, and parameters for all active operational triggers.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingRule(null);
                    setIsRuleBuilderOpen(true);
                  }}
                  className="px-4.5 py-2.5 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-950 rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer flex items-center gap-1.5"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                  Create Custom Rule
                </button>
              </div>

              {automationRules.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {automationRules.map((rule) => (
                    <AutomationRuleCard
                      key={rule._id}
                      rule={rule}
                      onToggle={handleToggleRule}
                      onEdit={(r) => {
                        setEditingRule(r);
                        setIsRuleBuilderOpen(true);
                      }}
                      onDelete={handleDeleteRule}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-10 text-center shadow-sm">
                  <p className="text-sm font-semibold text-gray-450 dark:text-gray-500">
                    No custom rules defined yet. Create a custom rule to start automating operations.
                  </p>
                </div>
              )}
            </div>

            {/* Scheduled Report Generators */}
            <div className="space-y-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Consolidated Report Schedules</h3>
                <p className="text-xs text-gray-550 dark:text-gray-400 font-semibold">
                  List of time-scheduled briefing rules that automatically output PDF and Excel exports.
                </p>
              </div>
              <ScheduledReportsTable rules={automationRules} loading={automationLoading} />
            </div>

            {/* History Logs */}
            <div className="space-y-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Rule Execution Audit Log</h3>
                <p className="text-xs text-gray-550 dark:text-gray-400 font-semibold">
                  Audit trail recording every automated trigger fired, runtime duration, payloads, and errors.
                </p>
              </div>
              <AutomationHistoryList history={automationHistory} loading={automationLoading} />
            </div>

            {/* Builder Dialog Drawer */}
            <AutomationRuleBuilder
              isOpen={isRuleBuilderOpen}
              onClose={() => {
                setIsRuleBuilderOpen(false);
                setEditingRule(null);
              }}
              onSave={handleSaveRule}
              editingRule={editingRule}
            />
          </div>
        )}

        {activeTab === "activity" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-grow max-w-md">
                <input
                  type="text"
                  placeholder="Search activity logs..."
                  value={activitySearch}
                  onChange={(e) => {
                    setActivitySearch(e.target.value);
                    setActivityPage(1);
                    syncFiltersToURL("activity", { page: 1, search: e.target.value });
                  }}
                  className="w-full text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl pl-9 pr-4 py-3 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
                />
                <span className="absolute left-3.5 top-3.5 text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
              </div>
              
              <button
                onClick={() => loadActivities(activityPage, activitySearch)}
                className="px-4 py-2.5 bg-gray-150 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700/80 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 transition-all cursor-pointer flex items-center gap-1.5 self-end md:self-auto"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18" />
                </svg>
                Refresh Log
              </button>
            </div>

            <SectionCard
              title="System Activity Timeline"
              description="A chronological record of system modifications and administrative logs."
            >
              <ActivityTimeline logs={activities} loading={activitiesLoading} />
              
              {!activitiesLoading && activities.length > 0 && (
                <div className="border-t border-gray-100 dark:border-gray-800/80 pt-5 mt-6">
                  <TablePagination
                    currentPage={activityPage}
                    totalPages={Math.ceil(activityTotal / activityLimit)}
                    onPageChange={(p) => {
                      setActivityPage(p);
                      syncFiltersToURL("activity", { page: p, search: activitySearch });
                    }}
                    pageSize={activityLimit}
                    onPageSizeChange={(size) => {
                      setActivityLimit(size);
                      setActivityPage(1);
                      syncFiltersToURL("activity", { page: 1, search: activitySearch });
                    }}
                    totalRecords={activityTotal}
                  />
                </div>
              )}
            </SectionCard>
          </div>
        )}

        {activeTab === "audit" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Audit Filters */}
            <AuditFilters
              filters={auditFilters}
              onChange={handleAuditFiltersChange}
            />

            {/* Audit History DataTable container */}
            <SectionCard
              title="Action History Logs"
              description="A list of historical actions, database changes, and system operations."
            >
              <AuditHistoryTable
                logs={auditLogs}
                loading={auditLoading}
                onLogClick={(log) => {
                  setSelectedAuditLog(log);
                  setIsAuditDrawerOpen(true);
                }}
              />

              {!auditLoading && auditLogs.length > 0 && (
                <div className="border-t border-gray-150 dark:border-gray-800/80 pt-5 mt-6">
                  <TablePagination
                    currentPage={auditPage}
                    totalPages={Math.ceil(auditTotal / auditLimit)}
                    onPageChange={(p) => {
                      setAuditPage(p);
                      syncFiltersToURL("audit", { ...auditFilters, page: p });
                    }}
                    pageSize={auditLimit}
                    onPageSizeChange={(size) => {
                      setAuditLimit(size);
                      setAuditPage(1);
                      syncFiltersToURL("audit", { ...auditFilters, page: 1 });
                    }}
                    totalRecords={auditTotal}
                  />
                </div>
              )}
            </SectionCard>
          </div>
        )}

        {activeTab === "succession" && (
          <div className="animate-in fade-in duration-300">
            <SuccessionDashboard />
          </div>
        )}

        {activeTab === "simulation" && (
          <div className="animate-in fade-in duration-300">
            <SimulationDashboard />
          </div>
        )}

        {activeTab === "network" && (
          <div className="animate-in fade-in duration-300">
            <NetworkDashboard />
          </div>
        )}

        {activeTab === "workforce-intelligence" && (
          <div className="animate-in fade-in duration-300">
            <WorkforceIntelligenceDashboard />
          </div>
        )}
      </div>

      <NotificationCenter
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        activities={activities.slice(0, 15)}
        lastViewed={lastViewedActivity}
        onMarkAllRead={handleMarkAllNotificationsRead}
        loading={activitiesLoading}
      />

      <AuditDetailsDrawer
        isOpen={isAuditDrawerOpen}
        onClose={() => {
          setIsAuditDrawerOpen(false);
          setSelectedAuditLog(null);
        }}
        log={selectedAuditLog}
      />

      <ReassignmentDrawer
        isOpen={reassignDrawerOpen}
        onClose={() => setReassignDrawerOpen(false)}
        agents={agents}
        distributions={distributions}
        initialSourceAgentId={selectedSourceAgentId}
        initialDistributionId={selectedDistributionId}
        initialRecordIds={selectedRecordIds}
        onSuccess={async () => {
          await loadWorkloadData();
          loadDashboardStats();
        }}
      />
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    }>
      <AdminDashboardContent />
    </Suspense>
  );
}
