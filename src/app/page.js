"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import ThemeToggle from "../components/common/ThemeToggle";

export default function HomePage() {
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Attempt automatic session restoration
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    
    if (token && user.role) {
      if (user.role === "admin") {
        router.push("/admin/dashboard");
        return;
      } else if (user.role === "agent") {
        router.push("/agent/dashboard");
        return;
      }
    }

    // Load dynamic statistics from public route
    loadStats();
  }, [router]);

  const loadStats = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/distributions/public-stats`
      );
      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (err) {
      console.warn("Could not load public statistics, using mock fallback values.");
      setStats({
        activeAgents: 12,
        tasksManaged: 4320,
        reportsGenerated: 25,
        slaCompliance: 98
      });
    } finally {
      setLoading(false);
    }
  };

  const FeatureCard = ({ title, description, icon }) => (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col gap-4 text-left">
      <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1.5">{title}</h4>
        <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed font-semibold">{description}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-50 flex flex-col font-sans transition-colors duration-200">
      
      {/* Top Navigation Bar */}
      <nav className="bg-white/90 dark:bg-gray-900/90 border-b border-gray-200/80 dark:border-gray-800/80 sticky top-0 z-30 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/20">
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                Distributer
              </span>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <button
                onClick={() => router.push("/agent/login")}
                className="hidden sm:inline-flex px-4 py-2 text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                aria-label="Navigate to Agent Workspace"
              >
                Agent Console
              </button>
              <button
                onClick={() => router.push("/admin/login")}
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-500/10 transition-colors cursor-pointer"
                aria-label="Navigate to Admin Login"
              >
                Admin Access
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Header Section */}
      <header className="relative py-20 lg:py-28 overflow-hidden text-center max-w-4xl mx-auto px-4">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 dark:bg-blue-500/5 rounded-full blur-3xl -z-10" />
        
        <div className="space-y-6">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-900/30 uppercase tracking-wider">
            Smart Lead Distribution Platform
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">
            Automate workload dispatches. <br />
            Monitor <span className="text-blue-600 dark:text-blue-400">SLA performance</span> live.
          </h1>
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 font-semibold max-w-2xl mx-auto leading-relaxed">
            Distributer matches custom CSV/Excel spreadsheets, segments entries, and assigns queues to active agents based on custom load allocation rules.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => router.push("/admin/login")}
              className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-blue-500/15 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              aria-label="Get started as administrator"
            >
              Get Started (Admin)
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button
              onClick={() => router.push("/agent/login")}
              className="w-full sm:w-auto px-8 py-3.5 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-850 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-800 rounded-2xl font-bold text-sm shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              aria-label="Access your agent dashboard"
            >
              Agent Workspace
            </button>
          </div>
        </div>
      </header>

      {/* Dynamic Statistics Panel with skeleton loaders */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-20">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-sm text-center">
          <h3 className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-8">Platform Activity Logs</h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              // Skeleton loaders
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-3 animate-pulse">
                  <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded-lg w-2/3 mx-auto"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded-lg w-1/2 mx-auto"></div>
                </div>
              ))
            ) : (
              // Live Stats
              <>
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">{stats?.activeAgents || 0}</div>
                  <p className="text-xs font-bold text-gray-450 dark:text-gray-550 uppercase tracking-wider">Active Agents</p>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">{(stats?.tasksManaged || 0).toLocaleString()}+</div>
                  <p className="text-xs font-bold text-gray-450 dark:text-gray-550 uppercase tracking-wider">Tasks Managed</p>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">{stats?.reportsGenerated || 0}</div>
                  <p className="text-xs font-bold text-gray-450 dark:text-gray-550 uppercase tracking-wider">Reports Generated</p>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight">{stats?.slaCompliance || 100}%</div>
                  <p className="text-xs font-bold text-gray-450 dark:text-gray-550 uppercase tracking-wider">SLA Compliance</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-24 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 dark:text-white">Built for modern operation teams</h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-450 font-semibold">Automate leads dispatches without compromise</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            title="SLA Compliance Monitoring"
            description="Automatic alarms flag entries exceeding 24h, 72h, or 7-day deadlines with LEVEL 1/2/3 labels."
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <FeatureCard
            title="Prioritized Workspace"
            description="Agents view a focused queue matching active workloads sorted by criticality and nearest deadline."
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            }
          />
          <FeatureCard
            title="Comprehensive Audit Trails"
            description="Database updates log automatically, saving snapshots of previous/new states, IP data, and user agents."
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
          />
          <FeatureCard
            title="Theme-Aware Interface"
            description="Seamlessly transitions styles, background hues, card details, and buttons from light modes to premium dark layouts."
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            }
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-205 dark:border-gray-800 py-8 text-center text-xs text-gray-500 font-semibold mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>© 2026 Distributer Inc. All rights reserved.</span>
          <span className="flex items-center gap-4">
            <a href="#" className="hover:text-blue-600">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600">Terms of Use</a>
          </span>
        </div>
      </footer>

    </div>
  );
}
