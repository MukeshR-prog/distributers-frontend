"use client";

import React, { useState } from "react";

export default function AllocationPlanner({ teams, onCreatePlan }) {
  const [title, setTitle] = useState("");
  const [sourceTeamId, setSourceTeamId] = useState("");
  const [targetTeamId, setTargetTeamId] = useState("");
  const [taskCount, setTaskCount] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !sourceTeamId || !targetTeamId) return;

    const source = teams.find(t => t._id === sourceTeamId);
    const target = teams.find(t => t._id === targetTeamId);
    const expectedImpact = `Move ${taskCount} tasks from ${source?.name} to ${target?.name}, reducing source team utilization rate and stabilizing SLA queues.`;

    onCreatePlan({
      title,
      sourceTeamId,
      targetTeamId,
      taskCount,
      expectedImpact
    });

    setTitle("");
    setSourceTeamId("");
    setTargetTeamId("");
    setTaskCount(5);
  };

  const getProjectedImpact = () => {
    if (!sourceTeamId || !targetTeamId) return null;
    const source = teams.find(t => t._id === sourceTeamId);
    const target = teams.find(t => t._id === targetTeamId);

    if (!source || !target) return null;

    // Simulated delta projections
    const sourceDeltaUtil = Math.round((taskCount / (source.members?.length || 1) / 15) * 100);
    const targetDeltaUtil = Math.round((taskCount / (target.members?.length || 1) / 15) * 100);

    return {
      sourceNewUtil: Math.max(0, source.utilizationRate - sourceDeltaUtil),
      targetNewUtil: Math.min(100, target.utilizationRate + targetDeltaUtil),
      projectedSLAGain: Math.min(15, Math.round(taskCount * 0.8))
    };
  };

  const projections = getProjectedImpact();

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
        <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          Allocation Planner
        </h2>
        <p className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase tracking-widest mt-0.5">
          Propose cross-team task allocations and preview projected load deltas
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase block">Plan Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Q4 Task Rebalancing"
              className="w-full text-xs font-semibold bg-gray-50 dark:bg-gray-950/20 border border-gray-250 dark:border-gray-800 text-gray-850 dark:text-gray-150 p-2.5 rounded-xl outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase block">Source Team</label>
              <select
                value={sourceTeamId}
                onChange={(e) => setSourceTeamId(e.target.value)}
                className="w-full text-xs font-bold bg-gray-50 dark:bg-gray-950/20 border border-gray-250 dark:border-gray-800 text-gray-800 dark:text-gray-150 p-2.5 rounded-xl outline-none"
              >
                <option value="">-- Select --</option>
                {teams.map(t => (
                  <option key={t._id} value={t._id}>{t.name} ({t.utilizationRate}%)</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase block">Target Team</label>
              <select
                value={targetTeamId}
                onChange={(e) => setTargetTeamId(e.target.value)}
                className="w-full text-xs font-bold bg-gray-50 dark:bg-gray-950/20 border border-gray-250 dark:border-gray-800 text-gray-800 dark:text-gray-150 p-2.5 rounded-xl outline-none"
              >
                <option value="">-- Select --</option>
                {teams.map(t => (
                  <option key={t._id} value={t._id}>{t.name} ({t.utilizationRate}%)</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xxs font-black uppercase text-gray-400">
              <span>Transfer Task Size</span>
              <span className="text-gray-850 dark:text-gray-200">{taskCount} tasks</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              value={taskCount}
              onChange={(e) => setTaskCount(Number(e.target.value))}
              className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          <button
            type="submit"
            disabled={!title.trim() || !sourceTeamId || !targetTeamId}
            className="w-full bg-indigo-650 hover:bg-indigo-700 text-white font-extrabold text-xxs py-3 rounded-xl transition-all uppercase tracking-wider shadow-sm cursor-pointer disabled:opacity-50"
          >
            Create Allocation Plan
          </button>
        </form>

        {/* Projected Impact Preview */}
        <div className="border border-gray-100 dark:border-gray-850 bg-gray-50/20 dark:bg-gray-950/10 rounded-2xl p-5 flex flex-col justify-center min-h-[220px]">
          {projections ? (
            <div className="space-y-4">
              <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest block">Projected Allocation Deltas</span>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xxs font-semibold">
                  <span className="text-gray-400">Source Team Load Shift</span>
                  <span className="text-rose-600 dark:text-rose-400">
                    {teams.find(t => t._id === sourceTeamId)?.utilizationRate}% → {projections.sourceNewUtil}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-xxs font-semibold">
                  <span className="text-gray-400">Target Team Load Shift</span>
                  <span className="text-indigo-600 dark:text-indigo-400">
                    {teams.find(t => t._id === targetTeamId)?.utilizationRate}% → {projections.targetNewUtil}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-xxs font-semibold border-t border-gray-100 dark:border-gray-850 pt-2.5">
                  <span className="text-gray-400">Estimated SLA Gain</span>
                  <span className="text-emerald-600 dark:text-emerald-400">+{projections.projectedSLAGain}% SLA improvement probability</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full text-center flex flex-col items-center justify-center text-xs text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest p-4">
              <svg className="w-10 h-10 mb-2.5 text-gray-300 dark:text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              Select source and target teams to calculate load shift deltas
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
