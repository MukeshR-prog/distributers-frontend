"use client";

import React, { useState } from "react";

export default function ScenarioPlanner({ onSimulate, loading }) {
  const [addedAgents, setAddedAgents] = useState(0);
  const [removedAgents, setRemovedAgents] = useState(0);
  const [automationIncreasePct, setAutomationIncreasePct] = useState(0);
  const [reassignedTasksCount, setReassignedTasksCount] = useState(0);
  const [expandedTeamName, setExpandedTeamName] = useState("");
  const [expandedTeamAgents, setExpandedTeamAgents] = useState(0);
  const [scenarioName, setScenarioName] = useState("Custom Operations Plan");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSimulate({
      scenarioName,
      scenarioType: addedAgents > 0 ? "HIRING" : removedAgents > 0 ? "REMOVAL" : automationIncreasePct > 0 ? "AUTOMATION" : reassignedTasksCount > 0 ? "WORKLOAD_SHIFT" : expandedTeamAgents > 0 ? "TEAM_EXPANSION" : "CUSTOM",
      addedAgents: parseInt(addedAgents),
      removedAgents: parseInt(removedAgents),
      automationIncreasePct: parseInt(automationIncreasePct),
      reassignedTasksCount: parseInt(reassignedTasksCount),
      expandedTeamName,
      expandedTeamAgents: parseInt(expandedTeamAgents)
    });
  };

  const handleReset = () => {
    setAddedAgents(0);
    setRemovedAgents(0);
    setAutomationIncreasePct(0);
    setReassignedTasksCount(0);
    setExpandedTeamName("");
    setExpandedTeamAgents(0);
    setScenarioName("Custom Operations Plan");
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm text-left h-full flex flex-col justify-between">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="border-b border-gray-150/10 dark:border-gray-800/30 pb-4">
          <h3 className="text-sm font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400">
            Scenario Settings
          </h3>
          <p className="text-xs text-gray-500 mt-1 leading-snug">
            Configure assumptions for the digital twin simulator to forecast operational performance.
          </p>
        </div>

        {/* Scenario Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">Scenario Title</label>
          <input
            type="text"
            value={scenarioName}
            onChange={(e) => setScenarioName(e.target.value)}
            className="px-3.5 py-2.5 text-xs border border-gray-250 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold"
            placeholder="e.g. Q1 Operations Adjustments"
            required
          />
        </div>

        {/* Sliders Grid */}
        <div className="space-y-4">
          {/* Added Agents */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-gray-800 dark:text-gray-300">Hire Agents</span>
              <span className="font-black text-indigo-600 dark:text-indigo-400">+{addedAgents}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={addedAgents}
              onChange={(e) => {
                setAddedAgents(e.target.value);
                if (e.target.value > 0) setRemovedAgents(0);
              }}
              className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          {/* Removed Agents */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-gray-800 dark:text-gray-300">Release Agents</span>
              <span className="font-black text-rose-600 dark:text-rose-455">-{removedAgents}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={removedAgents}
              onChange={(e) => {
                setRemovedAgents(e.target.value);
                if (e.target.value > 0) setAddedAgents(0);
              }}
              className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
            />
          </div>

          {/* Automation Increase */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-gray-800 dark:text-gray-300">Automation Shift</span>
              <span className="font-black text-teal-600 dark:text-teal-400">+{automationIncreasePct}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={automationIncreasePct}
              onChange={(e) => setAutomationIncreasePct(e.target.value)}
              className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
            />
          </div>

          {/* Reassigned Tasks Count */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-gray-800 dark:text-gray-300">Workload Reallocation</span>
              <span className="font-black text-blue-600 dark:text-blue-400">{reassignedTasksCount} tasks</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={reassignedTasksCount}
              onChange={(e) => setReassignedTasksCount(e.target.value)}
              className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          {/* Team Expansion */}
          <div className="border-t border-gray-150/10 dark:border-gray-800/30 pt-4 space-y-3">
            <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-550 block">Team Expansion</span>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-gray-500">New Team Name</label>
                <input
                  type="text"
                  placeholder="e.g. Beta"
                  value={expandedTeamName}
                  onChange={(e) => setExpandedTeamName(e.target.value)}
                  className="px-3 py-2 text-xs border border-gray-250 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-gray-500">Agent Staff Count</label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={expandedTeamAgents}
                  onChange={(e) => setExpandedTeamAgents(e.target.value)}
                  className="px-3 py-2 text-xs border border-gray-250 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-grow px-4 py-3 bg-indigo-650 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? "Simulating..." : "Run Simulator"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-3 bg-gray-150 hover:bg-gray-200 dark:bg-gray-850 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-2xl font-bold text-xs transition-all cursor-pointer"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
