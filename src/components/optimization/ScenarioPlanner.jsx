"use client";

import React, { useState } from "react";
import axios from "axios";

export default function ScenarioPlanner({ setError }) {
  const [addedAgents, setAddedAgents] = useState(0);
  const [removedAgents, setRemovedAgents] = useState(0);
  const [automationIncreasePct, setAutomationIncreasePct] = useState(0);
  const [reassignedTasksCount, setReassignedTasksCount] = useState(0);

  const [loading, setLoading] = useState(false);
  const [simResults, setSimResults] = useState(null);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/optimization/simulate`,
        {
          addedAgents,
          removedAgents,
          automationIncreasePct,
          reassignedTasksCount
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSimResults(res.data.data);
    } catch (err) {
      console.error("Simulation run failure:", err);
      if (setError) setError("Failed to run scenario simulation: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const getDeltaBadgeColor = (val, invert = false) => {
    if (val === 0) return "text-gray-400 dark:text-gray-500";
    const isPositive = val > 0;
    const isGood = invert ? !isPositive : isPositive;
    return isGood ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400";
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
        <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          Scenario Planning Simulator
        </h2>
        <p className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase tracking-widest mt-0.5">
          Simulate workforce adjustments to predict utilization and SLA changes
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sliders Configuration */}
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xxs font-black uppercase text-gray-400">
              <span>Add Staff Agents</span>
              <span className="text-gray-800 dark:text-gray-200">{addedAgents} agents</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={addedAgents}
              onChange={(e) => setAddedAgents(Number(e.target.value))}
              className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xxs font-black uppercase text-gray-400">
              <span>Remove Overloaded Agents</span>
              <span className="text-gray-800 dark:text-gray-200">{removedAgents} agents</span>
            </div>
            <input
              type="range"
              min="0"
              max="5"
              value={removedAgents}
              onChange={(e) => setRemovedAgents(Number(e.target.value))}
              className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xxs font-black uppercase text-gray-400">
              <span>Increase Automation Coverage</span>
              <span className="text-gray-800 dark:text-gray-200">+{automationIncreasePct}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={automationIncreasePct}
              onChange={(e) => setAutomationIncreasePct(Number(e.target.value))}
              className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xxs font-black uppercase text-gray-400">
              <span>Reassign Tasks Between Teams</span>
              <span className="text-gray-800 dark:text-gray-200">{reassignedTasksCount} tasks</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={reassignedTasksCount}
              onChange={(e) => setReassignedTasksCount(Number(e.target.value))}
              className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          <button
            onClick={handleSimulate}
            disabled={loading}
            className="w-full bg-indigo-650 hover:bg-indigo-700 text-white font-extrabold text-xxs py-3 rounded-xl transition-all uppercase tracking-wider shadow-sm cursor-pointer disabled:opacity-50"
          >
            {loading ? "Calculating outcomes..." : "Simulate Workforce Changes"}
          </button>
        </div>

        {/* Prediction Outputs */}
        <div className="border border-gray-100 dark:border-gray-850 bg-gray-50/20 dark:bg-gray-950/10 rounded-2xl p-5 flex flex-col justify-center min-h-[220px]">
          {simResults ? (
            <div className="space-y-4">
              <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest block mb-2">Simulated Prediction Deltas</span>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-xl p-3.5 shadow-sm text-center">
                  <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">SLA Improvement</span>
                  <span className={`text-xl font-black ${getDeltaBadgeColor(simResults.predictedSLAImprovement)}`}>
                    {simResults.predictedSLAImprovement >= 0 ? "+" : ""}{simResults.predictedSLAImprovement}%
                  </span>
                </div>

                <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-xl p-3.5 shadow-sm text-center">
                  <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">Utilization Shift</span>
                  <span className={`text-xl font-black ${getDeltaBadgeColor(simResults.predictedUtilizationChange, true)}`}>
                    {simResults.predictedUtilizationChange >= 0 ? "+" : ""}{simResults.predictedUtilizationChange}%
                  </span>
                </div>

                <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-xl p-3.5 shadow-sm text-center">
                  <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">Risk Reduction</span>
                  <span className={`text-xl font-black ${getDeltaBadgeColor(simResults.predictedRiskReduction)}`}>
                    {simResults.predictedRiskReduction >= 0 ? "-" : "+"}{Math.abs(simResults.predictedRiskReduction)} pts
                  </span>
                </div>

                <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-xl p-3.5 shadow-sm text-center">
                  <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">Capacity Gain</span>
                  <span className={`text-xl font-black ${getDeltaBadgeColor(simResults.estimatedCapacityGain)}`}>
                    {simResults.estimatedCapacityGain >= 0 ? "+" : ""}{simResults.estimatedCapacityGain}%
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full text-center flex flex-col items-center justify-center text-xs text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest p-4">
              <svg className="w-10 h-10 mb-2.5 text-gray-300 dark:text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Adjust variables and click simulate to preview operational impacts
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
