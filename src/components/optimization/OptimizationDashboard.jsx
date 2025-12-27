"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter, usePathname } from "next/navigation";

import CapacityPlanner from "./CapacityPlanner";
import WorkloadForecastChart from "./WorkloadForecastChart";
import CapacityHeatmap from "./CapacityHeatmap";
import ScenarioPlanner from "./ScenarioPlanner";
import OptimizationRecommendations from "./OptimizationRecommendations";
import OptimizationTrendPanel from "./OptimizationTrendPanel";

export default function OptimizationDashboard() {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [capacityMetrics, setCapacityMetrics] = useState(null);
  const [utilizationMetrics, setUtilizationMetrics] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [forecasts, setForecasts] = useState(null);
  const [snapshotsList, setSnapshotsList] = useState([]);
  const [impactData, setImpactData] = useState({ list: [], successRate: 100, totalApplied: 0 });

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/optimization/dashboard`);
      const payload = res.data.data;

      setCapacityMetrics(payload.capacityMetrics);
      setUtilizationMetrics(payload.utilizationMetrics || []);
      setRecommendations(payload.recommendations || []);
      setForecasts(payload.forecasts);
      setSnapshotsList(payload.snapshotsList || []);
      setImpactData(payload.impactSnapshots || { list: [], successRate: 100, totalApplied: 0 });

      setError("");
    } catch (err) {
      console.error("[OptimizationDashboard] Error fetching:", err);
      setError("Failed to load optimization metrics: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleApplyRecommendation = async (rec) => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/optimization/recommendations/${rec.id}/apply`,
        {
          recommendationType: rec.recommendationType,
          expectedImpact: rec.expectedImpact
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setSuccess(`Recommendation applied successfully: tracking delta progress...`);
      setTimeout(() => setSuccess(""), 4000);

      // Refresh list
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/optimization/dashboard`);
      setImpactData(res.data.data.impactSnapshots);
    } catch (err) {
      console.error("Apply recommendations failure:", err);
      setError("Failed to apply recommendation: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
          ))}
        </div>
        <div className="h-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl animate-pulse" />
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

      {/* Twin Simulator Banner */}
      <div className="p-5 bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-pink-500/10 border border-indigo-500/20 dark:border-indigo-500/30 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-3.5">
          <div className="p-3 bg-indigo-500/15 text-indigo-650 dark:text-indigo-400 rounded-2xl flex-shrink-0">
            <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">Digital Twin Simulator Workspace</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold leading-relaxed mt-0.5">
              Run custom hiring, staff downsizing, automation coverage, and department workload shift simulations to preview operational metrics before applying them.
            </p>
          </div>
        </div>
        <button
          onClick={() => router.replace(`${pathname}?tab=simulation`)}
          className="px-5 py-2.5 bg-indigo-650 hover:bg-indigo-700 text-white rounded-2xl font-bold text-xs shadow-md transition-all whitespace-nowrap self-start md:self-auto cursor-pointer"
        >
          Launch Twin Simulator
        </button>
      </div>

      <CapacityPlanner capacityMetrics={capacityMetrics} />

      <WorkloadForecastChart forecasts={forecasts} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ScenarioPlanner setError={setError} />
        <OptimizationRecommendations 
          recommendations={recommendations} 
          onApply={handleApplyRecommendation}
        />
      </div>

      <CapacityHeatmap utilizationMetrics={utilizationMetrics} />

      <OptimizationTrendPanel snapshotsList={snapshotsList} />

      {/* Impact Snapshot tracker */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
          <div>
            <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
              Optimization Impact Snapshot Log
            </h3>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-0.5">
              Effectiveness auditing of applied optimization recommendations
            </p>
          </div>

          <div className="flex items-center gap-4 text-right self-start sm:self-auto">
            <div>
              <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold block uppercase">Success Rate</span>
              <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">{impactData.successRate}%</span>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold block uppercase">Total Tracked</span>
              <span className="text-xs font-black text-gray-800 dark:text-gray-200">{impactData.totalApplied} applied</span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800 text-[10px] font-black uppercase text-gray-400 tracking-wider">
                <th className="pb-3 pr-4">Applied At</th>
                <th className="pb-3 px-4">Type</th>
                <th className="pb-3 px-4">Expected Target Delta</th>
                <th className="pb-3 px-4">Actual Verification Result</th>
                <th className="pb-3 pl-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 font-semibold text-gray-700 dark:text-gray-200">
              {impactData.list?.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-6 text-center text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest">
                    No applied recommendations logged for tracking
                  </td>
                </tr>
              ) : (
                impactData.list?.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50/20 dark:hover:bg-gray-850/10">
                    <td className="py-3.5 pr-4 font-bold text-gray-400 dark:text-gray-500">
                      {new Date(item.generatedAt).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 font-black uppercase text-indigo-650 dark:text-indigo-400">
                      {item.recommendationType}
                    </td>
                    <td className="py-3.5 px-4 break-words">
                      {item.expectedImpact}
                    </td>
                    <td className="py-3.5 px-4 break-words font-medium text-gray-500">
                      {item.actualImpact}
                    </td>
                    <td className="py-3.5 pl-4 text-right">
                      <span className={`px-2 py-0.5 rounded border text-[8px] font-extrabold uppercase tracking-wider ${
                        item.status === "completed"
                          ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                          : "bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400 border-orange-500/20 animate-pulse"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
