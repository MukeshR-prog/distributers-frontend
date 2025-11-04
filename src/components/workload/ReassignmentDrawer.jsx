"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import axios from "axios";

export default function ReassignmentDrawer({
  isOpen,
  onClose,
  agents = [],
  distributions = [],
  initialSourceAgentId = "",
  initialDistributionId = "",
  initialRecordIds = [],
  onSuccess
}) {
  const [sourceAgentId, setSourceAgentId] = useState(initialSourceAgentId);
  const [distributionId, setDistributionId] = useState(initialDistributionId);
  const [selectedRecordIds, setSelectedRecordIds] = useState(initialRecordIds);
  const [targetAgentId, setTargetAgentId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const drawerRef = useRef(null);
  const firstInputRef = useRef(null);

  // Synced states when initial values change
  useEffect(() => {
    setSourceAgentId(initialSourceAgentId);
  }, [initialSourceAgentId]);

  useEffect(() => {
    setDistributionId(initialDistributionId);
  }, [initialDistributionId]);

  useEffect(() => {
    setSelectedRecordIds(initialRecordIds);
  }, [initialRecordIds]);

  // Reset fields when drawer opens/closes
  useEffect(() => {
    if (isOpen) {
      setError("");
      setSuccess("");
      setTargetAgentId("");
      if (!initialSourceAgentId) {
        setSourceAgentId("");
        setDistributionId("");
        setSelectedRecordIds([]);
      }
      // Keyboard focus management
      setTimeout(() => {
        if (firstInputRef.current) firstInputRef.current.focus();
      }, 100);
    }
  }, [isOpen, initialSourceAgentId]);

  // Escape key handler to close drawer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Filter distributions containing the selected source agent
  const agentDistributions = useMemo(() => {
    if (!sourceAgentId) return [];
    return distributions.filter(dist => 
      dist.agents?.some(a => (a.agentId?._id || a.agentId || '').toString() === sourceAgentId.toString())
    );
  }, [distributions, sourceAgentId]);

  // Find records of the source agent within the selected distribution
  const recordsList = useMemo(() => {
    if (!sourceAgentId || !distributionId) return [];
    const dist = distributions.find(d => d._id === distributionId);
    if (!dist) return [];
    const agentData = dist.agents?.find(a => (a.agentId?._id || a.agentId || '').toString() === sourceAgentId.toString());
    return agentData?.records || [];
  }, [distributions, sourceAgentId, distributionId]);

  // Handle record selection toggles
  const handleRecordToggle = (recordId) => {
    setSelectedRecordIds(prev => 
      prev.includes(recordId) 
        ? prev.filter(id => id !== recordId) 
        : [...prev, recordId]
    );
  };

  const handleSelectAllRecords = () => {
    if (selectedRecordIds.length === recordsList.length) {
      setSelectedRecordIds([]);
    } else {
      setSelectedRecordIds(recordsList.map(r => r._id));
    }
  };

  const handleReassignSubmit = async (e) => {
    e.preventDefault();
    if (selectedRecordIds.length === 0) {
      setError("Please select at least one record to reassign.");
      return;
    }
    if (!targetAgentId) {
      setError("Please select a target agent.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/distributions/${distributionId}/reassign`,
        {
          recordIds: selectedRecordIds,
          sourceAgentId,
          targetAgentId
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        setSuccess(`${selectedRecordIds.length} records reassigned successfully!`);
        if (onSuccess) {
          await onSuccess();
        }
        setTimeout(() => {
          onClose();
        }, 1200);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error reassigning tasks");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 dark:bg-black/85 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
        {/* Drawer Panel */}
        <div 
          ref={drawerRef}
          className="w-screen max-w-md bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 shadow-2xl flex flex-col transform transition-transform duration-300 translate-x-0"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-250 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/50">
            <div>
              <h2 id="drawer-title" className="text-base font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                Workload Reassignment
              </h2>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-0.5">
                Reallocate tasks from overloaded agents to maintain SLAs.
              </p>
            </div>
            <button
              onClick={onClose}
              ref={firstInputRef}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg p-1"
              aria-label="Close panel"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleReassignSubmit} className="flex-grow flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-6">
              {error && (
                <div className="p-3.5 bg-red-50 dark:bg-red-955/20 border border-red-200 dark:border-red-900/30 text-red-800 dark:text-red-400 rounded-xl text-xs font-semibold">
                  {error}
                </div>
              )}
              {success && (
                <div className="p-3.5 bg-green-50 dark:bg-green-955/20 border border-green-200 dark:border-green-900/30 text-green-800 dark:text-green-400 rounded-xl text-xs font-semibold">
                  {success}
                </div>
              )}

              {/* 1. Source Agent Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Source Agent (From)
                </label>
                <select
                  disabled={!!initialSourceAgentId}
                  value={sourceAgentId}
                  onChange={(e) => {
                    setSourceAgentId(e.target.value);
                    setDistributionId("");
                    setSelectedRecordIds([]);
                  }}
                  className="w-full text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-3 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-blue-500/10 cursor-pointer"
                  required
                >
                  <option value="">Select source agent...</option>
                  {agents.map(agent => (
                    <option key={agent._id || agent.agentId} value={agent._id || agent.agentId}>
                      {agent.name} ({agent.email})
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. Distribution Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Distribution Context
                </label>
                <select
                  disabled={!!initialDistributionId || !sourceAgentId}
                  value={distributionId}
                  onChange={(e) => {
                    setDistributionId(e.target.value);
                    setSelectedRecordIds([]);
                  }}
                  className="w-full text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-3 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-blue-500/10 cursor-pointer"
                  required
                >
                  <option value="">Select distribution context...</option>
                  {agentDistributions.map(dist => (
                    <option key={dist._id} value={dist._id}>
                      {dist.fileName} ({new Date(dist.createdAt).toLocaleDateString()})
                    </option>
                  ))}
                </select>
              </div>

              {/* 3. Record Selection Checkbox List */}
              {distributionId && (
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                      Select Tasks ({selectedRecordIds.length} / {recordsList.length})
                    </label>
                    {recordsList.length > 0 && (
                      <button
                        type="button"
                        onClick={handleSelectAllRecords}
                        className="text-xs font-bold text-blue-600 dark:text-blue-450 hover:underline cursor-pointer"
                      >
                        {selectedRecordIds.length === recordsList.length ? "Deselect All" : "Select All"}
                      </button>
                    )}
                  </div>
                  
                  <div className="border border-gray-200 dark:border-gray-800 rounded-xl max-h-48 overflow-y-auto p-3 space-y-2 bg-gray-50/30 dark:bg-gray-950/20 scrollbar-thin">
                    {recordsList.map(record => (
                      <label 
                        key={record._id}
                        className={`flex items-start gap-3 p-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                          selectedRecordIds.includes(record._id)
                            ? "bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900/30 text-blue-800 dark:text-blue-400"
                            : "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedRecordIds.includes(record._id)}
                          onChange={() => handleRecordToggle(record._id)}
                          className="mt-0.5 accent-blue-600 cursor-pointer"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold truncate">{record.firstName}</p>
                          <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate mt-0.5">
                            Phone: {record.phone} • Status: {record.status} • Priority: {record.priority}
                          </p>
                        </div>
                      </label>
                    ))}
                    {recordsList.length === 0 && (
                      <p className="text-center py-8 text-xs font-semibold text-gray-450 dark:text-gray-550">
                        No records found for this agent context.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* 4. Target Agent Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Target Agent (To)
                </label>
                <select
                  disabled={!sourceAgentId}
                  value={targetAgentId}
                  onChange={(e) => setTargetAgentId(e.target.value)}
                  className="w-full text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-3 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-blue-500/10 cursor-pointer"
                  required
                >
                  <option value="">Select target agent...</option>
                  {agents
                    .filter(a => (a._id || a.agentId || '').toString() !== (sourceAgentId || '').toString())
                    .map(agent => (
                      <option key={agent._id || agent.agentId} value={agent._id || agent.agentId}>
                        {agent.name} ({agent.email})
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-gray-250 dark:border-gray-800 px-6 py-5 bg-gray-50/50 dark:bg-gray-900/50 flex justify-end gap-3.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 bg-gray-150 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700/80 text-gray-700 dark:text-gray-300 rounded-xl font-bold text-xs transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || selectedRecordIds.length === 0 || !targetAgentId}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-xl font-bold text-xs shadow-md transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4}></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Reassigning...
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                    Confirm Reassignment
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
