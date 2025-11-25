"use client";

import React, { useMemo, useState } from "react";
import DataTable from "../table/DataTable";

export default function SecurityEventsTable({ events = [], loading = false }) {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const columns = useMemo(() => [
    {
      header: "Timestamp",
      key: "createdAt",
      sortable: true,
      render: (row) => new Date(row.createdAt).toLocaleString()
    },
    {
      header: "Event Action",
      key: "eventType",
      sortable: true,
      render: (row) => (
        <span className="font-bold text-gray-900 dark:text-white">
          {row.eventType}
        </span>
      )
    },
    {
      header: "User / Identity",
      key: "userId.email",
      sortable: true,
      render: (row) => {
        if (row.userId) {
          return (
            <div className="flex flex-col">
              <span className="font-semibold text-xs text-gray-950 dark:text-gray-200">
                {row.userId.name}
              </span>
              <span className="text-[10px] text-gray-400 dark:text-gray-500">
                {row.userId.email} ({row.userId.role})
              </span>
            </div>
          );
        }
        return (
          <span className="text-gray-400 dark:text-gray-500 font-semibold italic text-xs">
            {row.metadata?.email || "Anonymous / System"}
          </span>
        );
      }
    },
    {
      header: "Severity",
      key: "severity",
      sortable: true,
      render: (row) => {
        const severityStyles = {
          low: "bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400 border-blue-100 dark:border-blue-900/30",
          medium: "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-450 border-amber-100 dark:border-amber-900/30",
          high: "bg-orange-50 text-orange-700 dark:bg-orange-950/20 dark:text-orange-400 border-orange-100 dark:border-orange-900/30",
          critical: "bg-rose-50 text-rose-700 dark:bg-rose-950/25 dark:text-rose-450 border-rose-100 dark:border-rose-900/30 animate-pulse"
        };
        const currentStyle = severityStyles[row.severity] || severityStyles.low;
        return (
          <span className={`inline-flex px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-md border ${currentStyle}`}>
            {row.severity}
          </span>
        );
      }
    },
    {
      header: "IP Address",
      key: "metadata.ipAddress",
      sortable: false,
      render: (row) => (
        <code className="text-xxs bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-1.5 py-0.5 rounded border border-gray-150 dark:border-gray-800 font-semibold">
          {row.metadata?.ipAddress || "N/A"}
        </code>
      )
    },
    {
      header: "Actions",
      key: "actions",
      sortable: false,
      render: (row) => (
        <button
          onClick={() => setSelectedEvent(row)}
          className="text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-950/50 px-2.5 py-1 rounded-lg transition-colors border border-transparent hover:border-blue-100 dark:hover:border-blue-900/20"
        >
          View Log
        </button>
      )
    }
  ], []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">
          Security Audit Logs
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
          Full listing of security events, administrative updates, and authentication logs.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={events}
        loading={loading}
        emptyMessage="No security events logged in the system yet."
        searchPlaceholder="Search events (e.g. login failures, emails)..."
        searchFields={["eventType", "severity", "metadata.email", "metadata.action"]}
      />

      {/* Log Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 w-full max-w-xl rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/40 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                Security Event Log Details
              </h3>
              <button
                onClick={() => setSelectedEvent(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[450px] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                <div>
                  <span className="text-gray-400 dark:text-gray-550 block">EVENT TYPE</span>
                  <span className="text-gray-900 dark:text-white font-bold">{selectedEvent.eventType}</span>
                </div>
                <div>
                  <span className="text-gray-400 dark:text-gray-550 block">SEVERITY</span>
                  <span className="text-gray-900 dark:text-white font-bold uppercase">{selectedEvent.severity}</span>
                </div>
                <div>
                  <span className="text-gray-400 dark:text-gray-550 block">TIMESTAMP</span>
                  <span className="text-gray-900 dark:text-white">{new Date(selectedEvent.createdAt).toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-gray-400 dark:text-gray-550 block">IP ADDRESS</span>
                  <span className="text-gray-900 dark:text-white">{selectedEvent.metadata?.ipAddress || "N/A"}</span>
                </div>
              </div>

              {selectedEvent.metadata?.userAgent && (
                <div className="text-xs font-semibold">
                  <span className="text-gray-400 dark:text-gray-550 block">USER AGENT</span>
                  <span className="text-gray-950 dark:text-gray-300 block bg-gray-50 dark:bg-gray-950 p-2 rounded border border-gray-150 dark:border-gray-800 font-mono text-[10px]">
                    {selectedEvent.metadata.userAgent}
                  </span>
                </div>
              )}

              <div className="text-xs font-semibold">
                <span className="text-gray-400 dark:text-gray-555 block mb-1">METADATA PAYLOAD</span>
                <pre className="bg-gray-50 dark:bg-gray-950 p-4 rounded-xl border border-gray-150 dark:border-gray-800 overflow-x-auto text-[10px] text-gray-800 dark:text-gray-300 font-mono max-h-48 leading-relaxed">
                  {JSON.stringify(selectedEvent.metadata, null, 2)}
                </pre>
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/20 border-t border-gray-200 dark:border-gray-800 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold text-xs rounded-xl transition-all duration-200 cursor-pointer"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
