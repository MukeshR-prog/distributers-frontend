"use client";

import React from "react";
import TableSearch from "./TableSearch";

/**
 * FilterBar Component
 * Renders filter dropdowns, date pickers, and a debounced search input.
 */
export default function FilterBar({
  type,
  filters = {},
  onChange,
  agents = []
}) {
  const handleFilterChange = (key, value) => {
    onChange({
      ...filters,
      [key]: value
    });
  };

  if (type === "agent") {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-4 items-end">
        {/* Search Filter */}
        <div className="flex flex-col space-y-1.5 w-full md:w-80">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Search</label>
          <TableSearch
            value={filters.search || ""}
            onSearch={(val) => handleFilterChange("search", val)}
            placeholder="Search agents by name, email..."
          />
        </div>

        {/* Status Filter */}
        <div className="flex flex-col space-y-1.5 w-full md:w-64">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</label>
          <select
            value={filters.status || ""}
            onChange={(e) => handleFilterChange("status", e.target.value)}
            className="w-full text-sm font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
          >
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>
    );
  }

  // Otherwise, it's distribution
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
      {/* Search Filter */}
      <div className="flex flex-col space-y-1.5 w-full">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Search</label>
        <TableSearch
          value={filters.search || ""}
          onSearch={(val) => handleFilterChange("search", val)}
          placeholder="Search by file name..."
        />
      </div>

      {/* Status Filter */}
      <div className="flex flex-col space-y-1.5 w-full">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</label>
        <select
          value={filters.status || ""}
          onChange={(e) => handleFilterChange("status", e.target.value)}
          className="w-full text-sm font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
        >
          <option value="">All Statuses</option>
          <option value="completed">Completed</option>
          <option value="processing">Processing</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {/* Agent Filter */}
      <div className="flex flex-col space-y-1.5 w-full">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Assigned Agent</label>
        <select
          value={filters.agentId || ""}
          onChange={(e) => handleFilterChange("agentId", e.target.value)}
          className="w-full text-sm font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
        >
          <option value="">All Agents</option>
          {agents.map((agent) => (
            <option key={agent._id} value={agent._id}>
              {agent.name}
            </option>
          ))}
        </select>
      </div>

      {/* Date Range Start */}
      <div className="flex flex-col space-y-1.5 w-full">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">From Date</label>
        <input
          type="date"
          value={filters.from || ""}
          onChange={(e) => handleFilterChange("from", e.target.value)}
          className="w-full text-sm font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-955 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
        />
      </div>

      {/* Date Range End */}
      <div className="flex flex-col space-y-1.5 w-full">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">To Date</label>
        <input
          type="date"
          value={filters.to || ""}
          onChange={(e) => handleFilterChange("to", e.target.value)}
          className="w-full text-sm font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-955 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
        />
      </div>
    </div>
  );
}
