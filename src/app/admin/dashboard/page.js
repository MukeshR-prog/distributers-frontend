"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { countryCodes } from "../../../utils/countryCodes";
import KPICard from "../../../components/dashboard/KPICard";
import SectionCard from "../../../components/dashboard/SectionCard";
import DashboardHeader from "../../../components/dashboard/DashboardHeader";
import ThemeToggle from "../../../components/common/ThemeToggle";

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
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
  });

  // File upload data
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [distributions, setDistributions] = useState([]);

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (!token || user.role !== "admin") {
      router.push("/admin/login");
      return;
    }

    // Set authorization header
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    // Load initial data
    loadAgents();
    loadDistributions();
    loadDashboardStats();
  }, [router]);

  const loadAgents = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/agents`);
      if (response.data.success) {
        setAgents(response.data.agents);
      }
    } catch (error) {
      console.error("Error loading agents:", error);
    }
  };

  const loadDistributions = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/distributions`,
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
        });
        setShowAddAgent(false);
        loadAgents();
        loadDashboardStats();
      }
    } catch (error) {
      setError(error.response?.data?.message || "Error adding agent");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAgent = async (agentId) => {
    if (!confirm("Are you sure you want to delete this agent?")) return;

    try {
      const response = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/api/agents/${agentId}`
      );
      if (response.data.success) {
        setSuccess("Agent deleted successfully!");
        loadAgents();
        loadDashboardStats();
      }
    } catch (error) {
      setError(error.response?.data?.message || "Error deleting agent");
    }
  };

  const viewDistribution = (distributionId) => {
    router.push(`/admin/distributions/${distributionId}`);
  };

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
        loadDistributions();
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
        loadDistributions();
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

  const TabButton = ({ id, label, count = null }) => (
    <button
      onClick={() => setActiveTab(id)}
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
                className="ml-4 text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 focus:outline-none"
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
                className="ml-4 text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 focus:outline-none"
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
          title={
            activeTab === "overview"
              ? "Dashboard Overview"
              : activeTab === "agents"
              ? "Agent Management"
              : activeTab === "upload"
              ? "Upload & Distribute"
              : "Distribution History"
          }
          subtitle={
            activeTab === "overview"
              ? "Real-time key performance indicators, status allocations, and recent upload logs."
              : activeTab === "agents"
              ? "Register, monitor, edit, and delete task agents participating in the system."
              : activeTab === "upload"
              ? "Import task files in Excel/CSV formats and automatically partition allocations to active agents."
              : "Access paginated summaries of past distributed workloads."
          }
        />

        {/* Tab Selection Row */}
        <div className="flex space-x-3 mb-8 overflow-x-auto pb-2 scrollbar-none">
          <TabButton id="overview" label="Dashboard Overview" />
          <TabButton id="agents" label="Agents" count={agents.length} />
          <TabButton id="upload" label="Upload & Distribute" />
          <TabButton id="distributions" label="Distribution History" count={distributions.length} />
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

        {activeTab === "agents" && (
          <div className="animate-in fade-in duration-300">
            <SectionCard
              title="Agent Directory"
              description="Complete list of all registered team members and user credentials."
              actions={
                <button
                  onClick={() => setShowAddAgent(!showAddAgent)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-semibold text-sm flex items-center shadow-sm transition-all duration-200"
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
                    <div className="flex space-x-2 sm:col-span-2 lg:col-span-1">
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-grow px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:bg-green-300 font-bold text-sm shadow-sm"
                      >
                        {loading ? "Adding..." : "Add Agent"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddAgent(false)}
                        className="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 font-semibold text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Agents List Table */}
              <div className="overflow-x-auto -mx-6">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                  <thead className="bg-gray-50/50 dark:bg-gray-800/30">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Phone Number
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800/50">
                    {agents.map((agent) => (
                      <tr key={agent._id} className="hover:bg-gray-50/40 dark:hover:bg-gray-800/20 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white">
                          {agent.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 font-semibold">
                          {agent.email}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 font-semibold">
                          {agent.mobile || `${agent.countryCode}${agent.phone}`}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-0.5 text-xs font-bold rounded-full border ${
                              agent.isActive
                                ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border-green-100 dark:border-green-900/30"
                                : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-100 dark:border-red-900/30"
                            }`}
                          >
                            {agent.isActive ? "active" : "inactive"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold">
                          <button
                            onClick={() => handleDeleteAgent(agent._id)}
                            className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 bg-red-50 dark:bg-red-950/30 hover:bg-red-100/50 dark:hover:bg-red-950/50 px-3 py-1.5 rounded-lg transition-colors border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {agents.length === 0 && (
                  <div className="text-center py-12 text-gray-400 dark:text-gray-500 font-medium">
                    No agents found. Add your first agent using the action button.
                  </div>
                )}
              </div>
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
              <div className="overflow-x-auto -mx-6">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                  <thead className="bg-gray-50/50 dark:bg-gray-800/30">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Upload Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        File Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Distributed Records
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Assigned Agents
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Uploader
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800/50">
                    {Array.isArray(distributions) && distributions.length > 0 ? (
                      distributions.map((distribution) => (
                        <tr key={distribution._id} className="hover:bg-gray-50/40 dark:hover:bg-gray-800/20 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-semibold">
                            {new Date(distribution.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white truncate max-w-xs">
                            {distribution.fileName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-bold text-center">
                            {distribution.totalRecords}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-bold text-center">
                            {distribution.agents?.length || 0}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 font-semibold">
                            {distribution.uploadedBy?.name || "System"}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-2.5 py-0.5 text-xs font-bold rounded-full border ${
                                distribution.status === "completed"
                                  ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border-green-100 dark:border-green-900/30"
                                  : distribution.status === "processing"
                                  ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400 border-yellow-100 dark:border-yellow-900/30"
                                  : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-100 dark:border-red-900/30"
                              }`}
                            >
                              {distribution.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold">
                            <button
                              onClick={() => viewDistribution(distribution._id)}
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-950/50 px-3 py-1.5 rounded-lg transition-colors border border-transparent hover:border-red-100 dark:hover:border-red-900/30 mr-2"
                            >
                              View details
                            </button>
                            <button
                              onClick={() => deleteDistribution(distribution._id)}
                              className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 bg-red-50 dark:bg-red-950/30 hover:bg-red-100/50 dark:hover:bg-red-950/50 px-3 py-1.5 rounded-lg transition-colors border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="px-6 py-10 text-center text-sm text-gray-400 dark:text-gray-500 font-medium">
                          {loading ? "Syncing data records..." : "No task allocations distributed yet."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          </div>
        )}
      </div>
    </div>
  );
}
