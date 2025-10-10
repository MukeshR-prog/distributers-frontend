"use client";

import React, { useState, useEffect } from "react";

/**
 * SavedFilterPresets Component
 * Manages predefined and custom filter shortcuts. Stores user configurations in localStorage.
 */
export default function SavedFilterPresets({
  type,
  currentFilters = {},
  onSelect,
}) {
  const [presets, setPresets] = useState([]);
  const [presetName, setPresetName] = useState("");

  const storageKey = type === "agent" ? "agent_filter_presets" : "distribution_filter_presets";

  // Preloaded system presets
  const systemPresets = type === "agent" 
    ? [
        { id: "sys-active", name: "Active Agents", filters: { status: "active" } },
        { id: "sys-inactive", name: "Inactive Agents", filters: { status: "inactive" } }
      ]
    : [
        { id: "sys-completed", name: "Completed Tasks", filters: { status: "completed" } },
        { id: "sys-processing", name: "Pending Tasks", filters: { status: "processing" } },
        { 
          id: "sys-weekly", 
          name: "Weekly Review", 
          filters: { from: "last_7_days", to: "today" } 
        }
      ];

  // Load custom presets on mount
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        setPresets(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading presets:", e);
      }
    }
  }, [storageKey]);

  // Save current filter state as a new custom preset
  const handleSavePreset = (e) => {
    e.preventDefault();
    if (!presetName.trim()) return;

    // Check if any filters are actually set
    const hasFilters = Object.values(currentFilters).some(val => val !== undefined && val !== null && val !== "");
    if (!hasFilters) {
      alert("Please select some filters before saving a preset.");
      return;
    }

    const newPreset = {
      id: "custom-" + Date.now(),
      name: presetName.trim(),
      filters: { ...currentFilters }
    };

    const updated = [...presets, newPreset];
    setPresets(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
    setPresetName("");
  };

  // Delete custom preset
  const handleDeletePreset = (id, e) => {
    e.stopPropagation();
    const updated = presets.filter(p => p.id !== id);
    setPresets(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  // Apply preset with dynamic date calculations (last_7_days and today)
  const handleApplyPreset = (preset) => {
    const resolvedFilters = { ...preset.filters };

    if (resolvedFilters.from === "last_7_days") {
      const d = new Date();
      d.setDate(d.getDate() - 7);
      resolvedFilters.from = d.toISOString().split("T")[0];
    }
    if (resolvedFilters.to === "today") {
      resolvedFilters.to = new Date().toISOString().split("T")[0];
    }

    onSelect(resolvedFilters);
  };

  const allPresets = [...systemPresets, ...presets];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">Filter Presets</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400">Save or select a group of filters to apply instantly.</p>
        </div>

        {/* Save Current Filters Form */}
        <form onSubmit={handleSavePreset} className="flex gap-2 items-center">
          <input
            type="text"
            placeholder="Preset name (e.g. Weekly Review)"
            value={presetName}
            onChange={(e) => setPresetName(e.target.value)}
            className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 bg-gray-50/50 dark:bg-gray-955 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200 w-full sm:w-56"
          />
          <button
            type="submit"
            className="px-3.5 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-bold text-xs shadow-sm transition-all duration-200 cursor-pointer flex-shrink-0"
          >
            Save Preset
          </button>
        </form>
      </div>

      {/* Preset Buttons Grid */}
      <div className="flex flex-wrap gap-2">
        {allPresets.map((preset) => {
          const isSystem = preset.id.startsWith("sys-");
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleApplyPreset(preset)}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-xl transition-all duration-200 border cursor-pointer bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/40 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-850 hover:border-gray-300 dark:hover:border-gray-700"
            >
              <span>{preset.name}</span>
              {!isSystem && (
                <span
                  onClick={(e) => handleDeletePreset(preset.id, e)}
                  className="p-0.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                  title="Delete preset"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
