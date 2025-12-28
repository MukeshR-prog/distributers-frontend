"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter, usePathname } from "next/navigation";
import LeadershipScoreCard from "./LeadershipScoreCard";
import SuccessionPipeline from "./SuccessionPipeline";
import HighPotentialGrid from "./HighPotentialGrid";
import LeadershipDevelopmentPlan from "./LeadershipDevelopmentPlan";

export default function SuccessionDashboard() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeSubTab, setActiveSubTab] = useState("pipeline"); // "pipeline" | "hipo" | "directory"
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [stats, setStats] = useState({
    totalCandidates: 0,
    tierCounts: {
      'Strategic Successor': 0,
      'High Potential': 0,
      'Leadership Ready': 0,
      'Emerging Leader': 0
    },
    averageLeadershipScore: 0,
    averageReadinessScore: 0,
    recentCandidates: []
  });
  const [candidates, setCandidates] = useState([]);
  const [pipelines, setPipelines] = useState({
    teamLeadPipeline: [],
    mentorPipeline: [],
    departmentLeadPipeline: [],
    executivePipeline: []
  });
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const [statsRes, candidatesRes, pipelineRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/succession/dashboard`, { headers }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/succession/candidates`, { headers }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/succession/pipeline`, { headers })
      ]);

      if (statsRes.data.success) {
        setStats(statsRes.data.data);
      }
      if (candidatesRes.data.success) {
        const list = candidatesRes.data.data || [];
        setCandidates(list);
        if (list.length > 0 && !selectedCandidate) {
          setSelectedCandidate(list[0]);
        }
      }
      if (pipelineRes.data.success) {
        setPipelines(pipelineRes.data.data);
      }
    } catch (err) {
      console.error("Error loading succession data:", err);
      setError("Failed to load succession planning data: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRegenerate = async () => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/succession/regenerate`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        setSuccess("Succession planning pipeline recalculated successfully!");
        setStats(prev => ({
          ...prev,
          totalCandidates: response.data.data.candidatesCount
        }));
        if (response.data.data.pipelines) {
          setPipelines(response.data.data.pipelines);
        }
        
        // Reload all metrics
        const candidatesRes = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/succession/candidates`, 
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (candidatesRes.data.success) {
          const list = candidatesRes.data.data || [];
          setCandidates(list);
          if (list.length > 0) {
            setSelectedCandidate(list[0]);
          }
        }
      }
    } catch (err) {
      console.error("Error regenerating pipeline:", err);
      setError("Failed to regenerate pipeline: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const filteredCandidates = candidates.filter(c => {
    const name = c.agentId?.name || "";
    const email = c.agentId?.email || "";
    const team = c.agentId?.team || "";
    const query = searchTerm.toLowerCase();
    return name.toLowerCase().includes(query) || email.toLowerCase().includes(query) || team.toLowerCase().includes(query);
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300 w-full text-left">
      {/* Alert Messages */}
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-800 dark:text-red-400 rounded-2xl flex justify-between items-center">
          <span className="text-xs font-semibold">{error}</span>
          <button onClick={() => setError("")} className="text-red-650 dark:text-red-400 font-bold text-sm">Dismiss</button>
        </div>
      )}
      {success && (
        <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/30 text-green-800 dark:text-green-400 rounded-2xl flex justify-between items-center">
          <span className="text-xs font-semibold">{success}</span>
          <button onClick={() => setSuccess("")} className="text-green-650 dark:text-green-455 font-bold text-sm">Dismiss</button>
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
              Simulate organizational growth, department expansion, and workforce adjustments on our Digital Twin Simulator to predict succession capacity and operational readiness before promoting.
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

      {/* KPI stats section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-6 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Pipeline Total</span>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{loading ? "..." : stats.totalCandidates}</h3>
            <span className="text-[9px] text-gray-450 dark:text-gray-500 font-semibold block">Calculated Active Agents</span>
          </div>
          <div className="p-3 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-2xl">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>

        <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-6 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest block">Avg Leadership Score</span>
            <h3 className="text-2xl font-black text-indigo-650 dark:text-indigo-400 tracking-tight">{loading ? "..." : `${stats.averageLeadershipScore} / 100`}</h3>
            <span className="text-[9px] text-gray-450 dark:text-gray-500 font-semibold block">Leadership Capability Pool</span>
          </div>
          <div className="p-3 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-2xl">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
        </div>

        <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-6 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Avg Promotion Readiness</span>
            <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-450 tracking-tight">{loading ? "..." : `${stats.averageReadinessScore}%`}</h3>
            <span className="text-[9px] text-gray-450 dark:text-gray-500 font-semibold block">Team Transition Benchmark</span>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 rounded-2xl">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
        </div>

        <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md rounded-3xl p-6 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Strategic Successors</span>
            <h3 className="text-2xl font-black text-rose-600 dark:text-rose-455 tracking-tight">{loading ? "..." : stats.tierCounts['Strategic Successor'] || 0}</h3>
            <span className="text-[9px] text-gray-450 dark:text-gray-500 font-semibold block">Immediate Replacement Ready</span>
          </div>
          <div className="p-3 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-2xl">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.253.588 1.81l-3.974 2.886a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.886a1 1 0 00-1.176 0l-3.976 2.886c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 8.72c-.778-.557-.378-1.81.588-1.81h4.907a1 1 0 00.95-.69l1.519-4.674z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Main control action header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm">
        <div className="flex border-b border-gray-100 dark:border-gray-850 gap-1 overflow-x-auto w-full md:w-auto">
          <button
            onClick={() => setActiveSubTab("pipeline")}
            className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeSubTab === "pipeline"
                ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            }`}
          >
            Succession Pipeline
          </button>
          <button
            onClick={() => setActiveSubTab("hipo")}
            className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeSubTab === "hipo"
                ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            }`}
          >
            High Potentials Grid
          </button>
          <button
            onClick={() => setActiveSubTab("directory")}
            className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeSubTab === "directory"
                ? "border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            }`}
          >
            All Candidates Directory
          </button>
        </div>

        <button
          onClick={handleRegenerate}
          disabled={loading}
          className="w-full md:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4}></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Regenerating...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H17" />
              </svg>
              Regenerate Pipeline
            </>
          )}
        </button>
      </div>

      {/* Split details panel view */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left 2 columns: main sub-tab content */}
        <div className="lg:col-span-2 space-y-8">
          {activeSubTab === "pipeline" && (
            <SuccessionPipeline 
              pipelines={pipelines} 
              onSelectCandidate={setSelectedCandidate} 
            />
          )}

          {activeSubTab === "hipo" && (
            <HighPotentialGrid 
              candidates={candidates} 
              onSelectCandidate={setSelectedCandidate} 
            />
          )}

          {activeSubTab === "directory" && (
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm text-left">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
                    Succession Directory
                  </h3>
                  <p className="text-xs text-gray-550 dark:text-gray-400">
                    Comprehensive overview of calculated leadership capacities.
                  </p>
                </div>
                <input
                  type="text"
                  placeholder="Search by name, email, or team..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-3.5 py-2 text-xs border border-gray-250 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold min-w-[240px]"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-150/15 dark:divide-gray-800/40">
                  <thead className="bg-gray-50 dark:bg-gray-950/40">
                    <tr>
                      <th className="px-6 py-3.5 text-left text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Candidate</th>
                      <th className="px-6 py-3.5 text-left text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Team</th>
                      <th className="px-6 py-3.5 text-left text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Ld Score</th>
                      <th className="px-6 py-3.5 text-left text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Readiness</th>
                      <th className="px-6 py-3.5 text-left text-[10px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest">Tier</th>
                      <th className="px-6 py-3.5 text-left text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Target Role</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-150/15 dark:divide-gray-800/40">
                    {filteredCandidates.map((c) => {
                      const name = c.agentId?.name || "Unknown Agent";
                      const email = c.agentId?.email || "Unknown Email";
                      const team = c.agentId?.team || "Default Team";
                      const isSelected = selectedCandidate?._id === c._id;

                      return (
                        <tr 
                          key={c._id}
                          onClick={() => setSelectedCandidate(c)}
                          className={`cursor-pointer transition-colors ${
                            isSelected 
                              ? 'bg-blue-500/[0.03] hover:bg-blue-500/[0.05]' 
                              : 'hover:bg-gray-50/50 dark:hover:bg-gray-950/20'
                          }`}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-col text-left">
                              <span className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                                {name}
                                {c.isInfluencerRecommended && (
                                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 border border-indigo-500/20 animate-pulse">
                                    ⚡ Lead Rec
                                  </span>
                                )}
                              </span>
                              <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{email}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-gray-550 dark:text-gray-400">{team}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-xs font-bold text-gray-900 dark:text-white">{c.leadershipScore}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-xs font-bold text-gray-900 dark:text-white">{c.readinessScore}%</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-0.5 text-[9px] font-black rounded-md border ${
                              c.successionTier === 'Strategic Successor' ? 'text-rose-600 bg-rose-500/10 border-rose-500/20' :
                              c.successionTier === 'High Potential' ? 'text-amber-600 bg-amber-500/10 border-amber-500/20' :
                              c.successionTier === 'Leadership Ready' ? 'text-indigo-600 bg-indigo-500/10 border-indigo-500/20' :
                              'text-teal-600 bg-teal-500/10 border-teal-500/20'
                            }`}>
                              {c.successionTier}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-xs font-bold text-indigo-650 dark:text-indigo-400">Future {c.targetRole}</td>
                        </tr>
                      );
                    })}
                    {filteredCandidates.length === 0 && (
                      <tr>
                        <td colSpan="6" className="px-6 py-12 text-center text-xs font-semibold text-gray-400 dark:text-gray-550">
                          No candidates found matching the search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right 1 column: selected candidate detailed analysis cards */}
        <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24">
          <LeadershipScoreCard
            leadershipScore={selectedCandidate?.leadershipScore || 0}
            successionTier={selectedCandidate?.successionTier || "Emerging Leader"}
            readinessScore={selectedCandidate?.readinessScore || 0}
            influenceScore={selectedCandidate?.influenceScore}
            isInfluencerRecommended={selectedCandidate?.isInfluencerRecommended}
          />
          <LeadershipDevelopmentPlan 
            candidate={selectedCandidate} 
          />
        </div>
      </div>
    </div>
  );
}
