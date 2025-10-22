"use client";

import React, { useMemo, memo } from "react";
import DataTable from "../table/DataTable";

const AuditHistoryTable = ({ logs = [], loading = false, onLogClick }) => {
  const getActionBadgeColor = (action) => {
    switch (action) {
      case "AGENT_CREATED":
        return "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20";
      case "AGENT_UPDATED":
        return "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20";
      case "AGENT_DELETED":
        return "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-500/20";
      case "DISTRIBUTION_UPLOADED":
        return "bg-teal-50 dark:bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-200 dark:border-teal-500/20";
      case "STATUS_UPDATED":
        return "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-500/20";
      case "REPORT_GENERATED":
        return "bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-500/20";
      default:
        return "bg-gray-50 dark:bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-250 dark:border-gray-500/20";
    }
  };

  const columns = useMemo(() => [
    {
      key: "createdAt",
      header: "Timestamp",
      sortable: true,
      render: (row) => (
        <span className="font-semibold text-gray-600 dark:text-gray-300">
          {new Date(row.createdAt).toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "short",
          })}
        </span>
      ),
    },
    {
      key: "performedBy.name",
      header: "User",
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-bold text-gray-900 dark:text-white">
            {row.performedBy?.name || "System"}
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500 font-semibold">
            {row.performedBy?.role || "system"}
          </span>
        </div>
      ),
    },
    {
      key: "actionType",
      header: "Action",
      sortable: true,
      render: (row) => (
        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold border ${getActionBadgeColor(row.actionType)}`}>
          {row.actionType.replace("_", " ")}
        </span>
      ),
    },
    {
      key: "entityType",
      header: "Entity Type",
      sortable: true,
      render: (row) => (
        <span className="font-bold text-gray-600 dark:text-gray-400">
          {row.entityType}
        </span>
      ),
    },
    {
      key: "entityId",
      header: "Entity ID",
      sortable: false,
      render: (row) => (
        <span className="font-mono text-xs text-gray-500 dark:text-gray-500 bg-gray-50 dark:bg-gray-950 px-2 py-0.5 rounded border border-gray-150 dark:border-gray-800">
          {row.entityId}
        </span>
      ),
    },
    {
      key: "ipAddress",
      header: "IP Address",
      sortable: true,
      render: (row) => (
        <span className="font-mono text-xs text-gray-650 dark:text-gray-400">
          {row.ipAddress}
        </span>
      ),
    },
  ], []);

  return (
    <DataTable
      columns={columns}
      data={logs}
      loading={loading}
      emptyMessage="No audit logs match selected criteria."
      searchPlaceholder="Filter client side..."
      showSearch={false}
      onRowClick={onLogClick}
    />
  );
};

export default memo(AuditHistoryTable);
