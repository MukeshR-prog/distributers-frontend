"use client";

import React from "react";
import TableSearch from "../table/TableSearch";

export default function AuditFilters({ filters = {}, onChange }) {
  const handleFilterChange = (key, value) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
      {/* Search Filter */}
      <div className="flex flex-col space-y-1.5 w-full">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Search</label>
        <TableSearch
          value={filters.search || ""}
          onSearch={(val) => handleFilterChange("search", val)}
          placeholder="Search logs by user, IP..."
        />
      </div>

      {/* Action Type Filter */}
      <div className="flex flex-col space-y-1.5 w-full">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action Type</label>
        <select
          value={filters.actionType || ""}
          onChange={(e) => handleFilterChange("actionType", e.target.value)}
          className="w-full text-sm font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-955 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
        >
          <option value="">All Actions</option>
          <option value="AGENT_CREATED">Agent Created</option>
          <option value="AGENT_UPDATED">Agent Updated</option>
          <option value="AGENT_DELETED">Agent Deleted</option>
          <option value="DISTRIBUTION_UPLOADED">Distribution Uploaded</option>
          <option value="STATUS_UPDATED">Status Updated</option>
          <option value="REPORT_GENERATED">Report Generated</option>
        </select>
      </div>

      {/* Entity Type Filter */}
      <div className="flex flex-col space-y-1.5 w-full">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Entity Type</label>
        <select
          value={filters.entityType || ""}
          onChange={(e) => handleFilterChange("entityType", e.target.value)}
          className="w-full text-sm font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-955 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
        >
          <option value="">All Entities</option>
          <option value="User">User</option>
          <option value="Distribution">Distribution</option>
          <option value="Report">Report</option>
        </select>
      </div>

      {/* From Date Filter */}
      <div className="flex flex-col space-y-1.5 w-full">
        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">From Date</label>
        <input
          type="date"
          value={filters.from || ""}
          onChange={(e) => handleFilterChange("from", e.target.value)}
          className="w-full text-sm font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-955 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
        />
      </div>

      {/* To Date Filter */}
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
