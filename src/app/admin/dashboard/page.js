"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { countryCodes } from "../../../utils/countryCodes";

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

      console.log("API Response:", response.data); // Debug line

      if (response.data.success) {
        // Handle the nested data structure
        const distributionsData =
          response.data.data?.distributions || response.data.data || [];

        console.log("Distributions Data:", distributionsData); // Debug line

        // Ensure it's an array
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
      console.error("Error response:", error.response?.data);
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

      // Get distribution stats
      const statsResponse = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/distributions/stats`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Get all distributions for detailed analysis
      const distributionsResponse = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/distributions?limit=100`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Get agent stats
      const agentsResponse = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/agents`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Calculate detailed statistics
      const distributions =
        distributionsResponse.data.data?.distributions || [];
      const agents = agentsResponse.data.agents || [];

      let totalRecords = 0;
      let completedRecords = 0;
      let pendingRecords = 0;
      let inProgressRecords = 0;
      let failedRecords = 0;
      let recentActivity = [];

      distributions.forEach((dist) => {
        totalRecords += dist.totalRecords || 0;

        // Count records by status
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

        // Recent activity
        recentActivity.push({
          type: "distribution",
          action: "File uploaded",
          fileName: dist.fileName,
          recordCount: dist.totalRecords,
          date: dist.createdAt,
          status: dist.status,
        });
      });

      // Sort recent activity by date
      recentActivity.sort((a, b) => new Date(b.date) - new Date(a.date));
      recentActivity = recentActivity.slice(0, 10); // Keep only last 10

      setDashboardStats({
        totalDistributions: distributions.length,
        totalRecords,
        completedRecords,
        pendingRecords,
        inProgressRecords,
        failedRecords,
        activeAgents: agents.filter((a) => a.isActive).length,
        totalAgents: agents.length,
        avgRecordsPerAgent:
          agents.length > 0 ? Math.round(totalRecords / agents.length) : 0,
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
      }
    } catch (error) {
      setError(error.response?.data?.message || "Error deleting agent");
    }
  };
  const viewDistribution = (distributionId) => {
    // Navigate to distribution details page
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
        loadDistributions(); // Reload the list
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

    if (agents.length <= 5) {
      setError(
        "Exactly more than equal to 5 agents are required for distribution. Current agents: " +
          agents.length
      );
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(""); // Clear previous messages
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

      console.log("Upload response:", response.data); // Add this debug line

      if (response.data.success) {
        console.log("Setting success message"); // Add this debug line
        setSuccess(
          `File uploaded and distributed successfully! ${response.data.data.totalRecords} records distributed among ${response.data.data.agentsCount} agents.`
        );
        setUploadedFile(null);
        setUploadProgress(0);
        loadDistributions();

        // Reset file input
        const fileInput = document.getElementById("file-upload");
        if (fileInput) fileInput.value = "";
      } else {
        console.log("Response not successful:", response.data); // Add this debug line
        setError(
          "Upload failed: " + (response.data.message || "Unknown error")
        );
      }
    } catch (error) {
      console.error("Upload error:", error); // Add this debug line
      setError(error.response?.data?.message || "Error uploading file");
      setUploadProgress(0);
    } finally {
      setLoading(false);
    }
  };

  const TabButton = ({ id, label, count = null }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-6 py-3 font-medium text-sm rounded-lg transition-colors ${
        activeTab === id
          ? "bg-blue-600 text-white shadow-md"
          : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
      }`}
    >
      {label}
      {count !== null && (
        <span
          className={`ml-2 px-2 py-1 rounded-full text-xs ${
            activeTab === id ? "bg-blue-500" : "bg-gray-200"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 ">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <svg
                  className="h-5 w-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">
                Admin Dashboard
              </h1>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg
                className="h-4 w-4 mr-2"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success/Error Messages */}
        {/* Success/Error Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg relative">
            <div className="flex justify-between items-start">
              <span>{error}</span>
              <button
                onClick={() => setError("")}
                className="ml-4 text-red-700 hover:text-red-900 focus:outline-none"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg relative">
            <div className="flex justify-between items-start">
              <span>{success}</span>
              <button
                onClick={() => setSuccess("")}
                className="ml-4 text-green-700 hover:text-green-900 focus:outline-none"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}
        {/* Tabs */}
        <div className="flex space-x-4 mb-8 overflow-x-auto hide-scrollbar">
          <TabButton id="overview" label="Dashboard Overview" />
          <TabButton id="agents" label="Agents" count={agents.length} />
          <TabButton id="upload" label="Upload & Distribute" />
          <TabButton
            id="distributions"
            label="Distribution History"
            count={distributions.length}
          />
        </div>

        {/* Tab Content */}
        {/* Dashboard Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-8 ">
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <svg
                      className="h-6 w-6 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Total Distributions
                    </p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {dashboardStats.totalDistributions}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <svg
                      className="h-6 w-6 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Total Records
                    </p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {dashboardStats.totalRecords}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <svg
                      className="h-6 w-6 text-purple-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Active Agents
                    </p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {dashboardStats.activeAgents}
                    </p>
                    <p className="text-xs text-gray-500">
                      of {dashboardStats.totalAgents} total
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center">
                  <div className="p-3 bg-yellow-100 rounded-lg">
                    <svg
                      className="h-6 w-6 text-yellow-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Avg Records/Agent
                    </p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {dashboardStats.avgRecordsPerAgent}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Record Status Chart */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Record Status Overview
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-600">Completed</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-900 mr-2">
                        {dashboardStats.completedRecords}
                      </span>
                      <span className="text-xs text-gray-500">
                        (
                        {dashboardStats.totalRecords > 0
                          ? Math.round(
                              (dashboardStats.completedRecords /
                                dashboardStats.totalRecords) *
                                100
                            )
                          : 0}
                        %)
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{
                        width: `${
                          dashboardStats.totalRecords > 0
                            ? (dashboardStats.completedRecords /
                                dashboardStats.totalRecords) *
                              100
                            : 0
                        }%`,
                      }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-600">In Progress</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-900 mr-2">
                        {dashboardStats.inProgressRecords}
                      </span>
                      <span className="text-xs text-gray-500">
                        (
                        {dashboardStats.totalRecords > 0
                          ? Math.round(
                              (dashboardStats.inProgressRecords /
                                dashboardStats.totalRecords) *
                                100
                            )
                          : 0}
                        %)
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{
                        width: `${
                          dashboardStats.totalRecords > 0
                            ? (dashboardStats.inProgressRecords /
                                dashboardStats.totalRecords) *
                              100
                            : 0
                        }%`,
                      }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-600">Pending</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-900 mr-2">
                        {dashboardStats.pendingRecords}
                      </span>
                      <span className="text-xs text-gray-500">
                        (
                        {dashboardStats.totalRecords > 0
                          ? Math.round(
                              (dashboardStats.pendingRecords /
                                dashboardStats.totalRecords) *
                                100
                            )
                          : 0}
                        %)
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-500 h-2 rounded-full"
                      style={{
                        width: `${
                          dashboardStats.totalRecords > 0
                            ? (dashboardStats.pendingRecords /
                                dashboardStats.totalRecords) *
                              100
                            : 0
                        }%`,
                      }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-600">Failed</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-900 mr-2">
                        {dashboardStats.failedRecords}
                      </span>
                      <span className="text-xs text-gray-500">
                        (
                        {dashboardStats.totalRecords > 0
                          ? Math.round(
                              (dashboardStats.failedRecords /
                                dashboardStats.totalRecords) *
                                100
                            )
                          : 0}
                        %)
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-red-500 h-2 rounded-full"
                      style={{
                        width: `${
                          dashboardStats.totalRecords > 0
                            ? (dashboardStats.failedRecords /
                                dashboardStats.totalRecords) *
                              100
                            : 0
                        }%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Recent Activity
                </h3>
                <div className="space-y-4 max-h-80 overflow-y-auto hide-scrollbar" style={{
    scrollbarWidth: 'none',
    msOverflowStyle: 'none',
    WebkitScrollbar: { display: 'none' }
  }}>
                  {dashboardStats.recentActivity.length > 0 ? (
                    dashboardStats.recentActivity.map((activity, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <svg
                              className="w-4 h-4 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            {activity.action}
                          </p>
                          <p className="text-sm text-gray-600">
                            {activity.fileName}
                          </p>
                          <p className="text-xs text-gray-500">
                            {activity.recordCount} records •{" "}
                            {new Date(activity.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex-shrink-0">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              activity.status === "completed"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {activity.status}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-8">
                      No recent activity
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Agent Performance Overview */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Agent Performance Overview
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {agents.slice(0, 6).map((agent, index) => {
                  // Calculate agent statistics from distributions
                  let agentRecords = 0;
                  let agentCompleted = 0;

                  distributions.forEach((dist) => {
                    const agentData = dist.agents?.find(
                      (a) => a.agentId?._id === agent._id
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
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium text-gray-900">
                          {agent.name}
                        </h4>
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            agent.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {agent.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">
                        {agent.email}
                      </p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-600">
                            Assigned Records
                          </span>
                          <span className="font-medium">{agentRecords}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-600">Completed</span>
                          <span className="font-medium">{agentCompleted}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-600">Completion Rate</span>
                          <span className="font-medium">{completionRate}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                          <div
                            className="bg-green-500 h-1.5 rounded-full"
                            style={{ width: `${completionRate}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
        {activeTab === "agents" && (
          <div className="bg-white rounded-lg shadow-sm ">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-lg font-medium text-gray-900">
                Agent Management
              </h2>
              <button
                onClick={() => setShowAddAgent(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
              >
                <svg
                  className="h-4 w-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add Agent
              </button>
            </div>

            {/* Add Agent Form */}
            {showAddAgent && (
              <div className="p-6 border-b bg-gray-50">
                <form
                  onSubmit={handleAddAgent}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
                >
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={agentForm.name}
                    onChange={(e) =>
                      setAgentForm({ ...agentForm, name: e.target.value })
                    }
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={agentForm.email}
                    onChange={(e) =>
                      setAgentForm({ ...agentForm, email: e.target.value })
                    }
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <select
                    value={agentForm.countryCode}
                    onChange={(e) =>
                      setAgentForm({
                        ...agentForm,
                        countryCode: e.target.value,
                      })
                    }
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    {countryCodes.map((country) => (
                      <option
                        key={`${country.code}-${country.name}`}
                        value={country.code}
                      >
                        {country.flag} {country.code} - {country.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    placeholder="Phone (1234567890)"
                    value={agentForm.phone}
                    onChange={(e) =>
                      setAgentForm({ ...agentForm, phone: e.target.value })
                    }
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    maxLength="10"
                    pattern="[0-9]{10}"
                    required
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={agentForm.password}
                    onChange={(e) =>
                      setAgentForm({ ...agentForm, password: e.target.value })
                    }
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <div className="flex space-x-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-green-300"
                    >
                      {loading ? "Adding..." : "Add"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddAgent(false)}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Agents List */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Phone
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {agents.map((agent) => (
                    <tr key={agent._id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {agent.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {agent.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {agent.mobile || `${agent.countryCode}${agent.phone}`}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            agent.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {agent.isActive ? "active" : "inactive"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => handleDeleteAgent(agent._id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {agents.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No agents found. Add your first agent to get started.
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "upload" && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-6">
              Upload and Distribute Files
            </h2>

            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start">
                <svg
                  className="h-5 w-5 text-blue-600 mt-0.5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div>
                  <h3 className="text-sm font-medium text-blue-800">
                    File Format Requirements
                  </h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Upload CSV or Excel files with columns: FirstName, Phone,
                    Notes
                  </p>
                  <p className="text-sm text-blue-700">
                    Note: Exactly 5 agents are required for distribution.
                    Current agents: <strong>{agents.length}</strong>
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleFileUpload} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select File (CSV or Excel)
                </label>
                <input
                  id="file-upload"
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  onChange={(e) => setUploadedFile(e.target.files[0])}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  required
                />
              </div>

              {uploadProgress > 0 && (
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Upload Progress</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || agents.length <= 5}
                className="w-full md:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Uploading and Distributing...
                  </>
                ) : (
                  <>
                    <svg
                      className="h-5 w-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                    Upload and Distribute
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {activeTab === "distributions" && (
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b">
              <h2 className="text-lg font-medium text-gray-900">
                Distribution History
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Filename
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total Records
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Agents
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {/* Replace the distributions.map() with this safer version */}
                  {Array.isArray(distributions) && distributions.length > 0 ? (
                    distributions.map((distribution) => (
                      <tr key={distribution._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(
                            distribution.createdAt
                          ).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {distribution.fileName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {distribution.totalRecords}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {distribution.agents?.length || 0}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {distribution.uploadedBy?.name || "N/A"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              distribution.status === "completed"
                                ? "bg-green-100 text-green-800"
                                : distribution.status === "processing"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {distribution.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => viewDistribution(distribution._id)}
                            className="text-blue-600 hover:text-blue-900 mr-3"
                          >
                            View
                          </button>
                          <button
                            onClick={() => deleteDistribution(distribution._id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-6 py-4 text-center text-sm text-gray-500"
                      >
                        {loading ? "Loading..." : "No distributions found"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {distributions.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No distributions found. Upload your first file to get started.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
