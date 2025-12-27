"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";

import ScenarioPlanner from "./ScenarioPlanner";
import ForecastComparisonCard from "./ForecastComparisonCard";
import SimulationResultsPanel from "./SimulationResultsPanel";
import SimulationHistoryTable from "./SimulationHistoryTable";
import StrategicRecommendations from "./StrategicRecommendations";
import ScenarioRankingBoard from "./ScenarioRankingBoard";

export default function SimulationDashboard() {
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [strategicScenarios, setStrategicScenarios] = useState([]);
  const [baseline, setBaseline] = useState({
    operationalHealth: 80,
    slaCompliance: 90,
    workforceCapacity: 75,
    productivity: 80,
    riskScore: 30
  });

  const [simulated, setSimulated] = useState(null);
  const [results, setResults] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchHistory = async () => {
    setHistoryLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/simulation/history`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) {
        setHistory(res.data.data || []);
      }
    } catch (err) {
      console.error("Error fetching simulation history:", err);
    } finally {
      setHistoryLoading(false);
    }
  };

  const fetchBaselineAndStrategic = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/simulation/strategic`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) {
        if (res.data.baseline) {
          setBaseline(res.data.baseline);
        }
        if (res.data.data) {
          setStrategicScenarios(res.data.data);
        }
      }
    } catch (err) {
      console.error("Error fetching baseline and strategic scenarios:", err);
    }
  };

  useEffect(() => {
    fetchBaselineAndStrategic();
    fetchHistory();
  }, []);

  const handleSimulate = async (scenarioConfig) => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/simulation/run`,
        scenarioConfig,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        const scenario = res.data.data;
        setSimulated(scenario.predictedMetrics);
        setResults({
          recommendationScore: scenario.recommendationScore,
          costImpact: scenario.costImpact,
          slaImpact: scenario.slaImpact,
          productivityImpact: scenario.productivityImpact,
          riskReduction: scenario.riskReduction
        });
        setSuccess("Simulation calculation finished. Custom scenario added to history.");
        setTimeout(() => setSuccess(""), 4000);
        // Refresh history
        fetchHistory();
      }
    } catch (err) {
      console.error("Simulation run failure:", err);
      setError("Failed to run scenario simulation: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    if (!confirm("Are you sure you want to clear all simulation history logs?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/simulation/clear`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess("Simulation history logs cleared successfully.");
      setTimeout(() => setSuccess(""), 4000);
      setHistory([]);
    } catch (err) {
      console.error("Error clearing simulation history:", err);
      setError("Failed to clear simulation history: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/25 rounded-2xl text-xs font-black text-rose-600 dark:text-rose-455 uppercase tracking-wider">
          ⚠️ {error}
        </div>
      )}

      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl text-xs font-black text-emerald-600 dark:text-emerald-450 uppercase tracking-wider">
          ✓ {success}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Planner Left */}
        <div className="xl:col-span-5 h-full">
          <ScenarioPlanner onSimulate={handleSimulate} loading={loading} />
        </div>

        {/* Results Right */}
        <div className="xl:col-span-7 space-y-6">
          <ForecastComparisonCard 
            baseline={baseline} 
            simulated={simulated || baseline} 
          />
          
          {results && (
            <SimulationResultsPanel results={results} />
          )}
        </div>
      </div>

      {/* Strategic Advisor Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <StrategicRecommendations scenarios={strategicScenarios} loading={loading} />
        </div>
        <div className="lg:col-span-1">
          <ScenarioRankingBoard scenarios={[...strategicScenarios, ...history]} loading={loading || historyLoading} />
        </div>
      </div>

      {/* History */}
      <SimulationHistoryTable 
        history={history} 
        loading={historyLoading} 
        onClearHistory={handleClearHistory} 
      />
    </div>
  );
}
