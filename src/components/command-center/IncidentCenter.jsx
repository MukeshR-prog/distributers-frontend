"use client";

import React, { useState } from "react";

export default function IncidentCenter({ incidentData, onUpdateStatus, agents }) {
  const { incidents = [], stats = { openIncidents: 0, resolvedIncidents: 0, mttr: 0, severityBreakdown: { low: 0, medium: 0, high: 0, critical: 0 } } } = incidentData || {};
  const [selectedIncident, setSelectedIncident] = useState(null);

  const getSeverityBadge = (sev) => {
    const base = "text-[9px] font-black uppercase px-2 py-0.5 rounded border tracking-wider";
    switch (sev) {
      case "critical":
        return `${base} bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-450 border-rose-500/20`;
      case "high":
        return `${base} bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border-amber-500/20`;
      case "medium":
        return `${base} bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border-blue-500/20`;
      default:
        return `${base} bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-500/10`;
    }
  };

  const getStatusBadge = (status) => {
    const base = "text-[9px] font-extrabold uppercase px-2 py-0.5 rounded border tracking-wider";
    switch (status) {
      case "resolved":
        return `${base} bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20`;
      case "acknowledged":
        return `${base} bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 border-indigo-500/20`;
      default:
        return `${base} bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400 border-orange-500/20`;
    }
  };

  // Severity bar calculations
  const totalSev = (stats.severityBreakdown?.low || 0) + 
                   (stats.severityBreakdown?.medium || 0) + 
                   (stats.severityBreakdown?.high || 0) + 
                   (stats.severityBreakdown?.critical || 0) || 1;

  const lowPct = Math.round(((stats.severityBreakdown?.low || 0) / totalSev) * 100);
  const medPct = Math.round(((stats.severityBreakdown?.medium || 0) / totalSev) * 100);
  const highPct = Math.round(((stats.severityBreakdown?.high || 0) / totalSev) * 100);
  const critPct = Math.round(((stats.severityBreakdown?.critical || 0) / totalSev) * 100);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
        <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          Incident Command Center
        </h2>
        <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-0.5">
          Acknowledge, assign, and resolve active alarms
        </p>
      </div>

      {/* Analytics stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-gray-50/40 dark:bg-gray-950/15 border border-gray-100 dark:border-gray-850 p-4 rounded-xl">
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">Open Incidents</span>
          <span className="text-2xl font-black text-gray-900 dark:text-white">{stats.openIncidents}</span>
        </div>
        <div className="bg-gray-50/40 dark:bg-gray-950/15 border border-gray-100 dark:border-gray-850 p-4 rounded-xl">
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">Resolved Incidents</span>
          <span className="text-2xl font-black text-gray-900 dark:text-white">{stats.resolvedIncidents}</span>
        </div>
        <div className="bg-gray-50/40 dark:bg-gray-950/15 border border-gray-100 dark:border-gray-850 p-4 rounded-xl">
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block">Mean Time to Resolution (MTTR)</span>
          <span className="text-2xl font-black text-gray-900 dark:text-white">{stats.mttr} <span className="text-xs font-bold uppercase text-gray-400">mins</span></span>
        </div>
        <div className="bg-gray-50/40 dark:bg-gray-950/15 border border-gray-100 dark:border-gray-850 p-4 rounded-xl flex flex-col justify-between">
          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block mb-2">Severity Breakdown</span>
          <div className="h-3 w-full rounded-full bg-gray-100 dark:bg-gray-800 flex overflow-hidden">
            {critPct > 0 && <div style={{ width: `${critPct}%` }} className="bg-rose-500" title={`Critical: ${critPct}%`} />}
            {highPct > 0 && <div style={{ width: `${highPct}%` }} className="bg-amber-500" title={`High: ${highPct}%`} />}
            {medPct > 0 && <div style={{ width: `${medPct}%` }} className="bg-blue-500" title={`Medium: ${medPct}%`} />}
            {lowPct > 0 && <div style={{ width: `${lowPct}%` }} className="bg-gray-400" title={`Low: ${lowPct}%`} />}
          </div>
          <div className="flex items-center justify-between text-[8px] font-black uppercase text-gray-450 dark:text-gray-500 mt-2">
            <span>Crit: {stats.severityBreakdown?.critical || 0}</span>
            <span>High: {stats.severityBreakdown?.high || 0}</span>
            <span>Med: {stats.severityBreakdown?.medium || 0}</span>
            <span>Low: {stats.severityBreakdown?.low || 0}</span>
          </div>
        </div>
      </div>

      {/* Active list & drawer split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3.5 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
          {incidents.length === 0 ? (
            <div className="h-32 flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest border border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
              No incidents registered
            </div>
          ) : (
            incidents.map((inc) => (
              <div
                key={inc._id}
                onClick={() => setSelectedIncident(inc)}
                className={`p-4 border rounded-xl flex flex-col md:flex-row md:items-center md:justify-between gap-3 cursor-pointer transition-all duration-300 ${
                  selectedIncident?._id === inc._id 
                    ? "bg-indigo-50/30 dark:bg-indigo-950/10 border-indigo-500/50 shadow-sm" 
                    : "bg-white dark:bg-gray-900 border-gray-150 dark:border-gray-850 hover:bg-gray-50/50 dark:hover:bg-gray-850/30"
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={getSeverityBadge(inc.severity)}>{inc.severity}</span>
                    <span className={getStatusBadge(inc.status)}>{inc.status}</span>
                    <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">{inc.incidentType}</span>
                  </div>
                  <h4 className="text-xs font-black text-gray-850 dark:text-gray-100 tracking-tight break-words">
                    {inc.title}
                  </h4>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0 text-right">
                  <div>
                    <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold block uppercase">Owner</span>
                    <span className="text-xxs text-gray-650 dark:text-gray-300 font-bold">
                      {inc.owner?.name || "Unassigned"}
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-450 dark:text-gray-500 font-semibold uppercase">
                    {new Date(inc.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Selected drawer / update actions */}
        <div className="border border-gray-100 dark:border-gray-850 bg-gray-50/20 dark:bg-gray-950/10 rounded-2xl p-5 flex flex-col justify-between min-h-[350px]">
          {selectedIncident ? (
            <div className="flex flex-col justify-between h-full space-y-4">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xxs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Incident Details</span>
                  <button 
                    onClick={() => setSelectedIncident(null)} 
                    className="text-gray-400 hover:text-gray-500 font-bold text-xs"
                  >
                    Close
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={getSeverityBadge(selectedIncident.severity)}>{selectedIncident.severity}</span>
                    <span className={getStatusBadge(selectedIncident.status)}>{selectedIncident.status}</span>
                  </div>
                  <h3 className="text-xs font-black text-gray-900 dark:text-white leading-snug">
                    {selectedIncident.title}
                  </h3>
                  <p className="text-[10px] text-gray-450 dark:text-gray-550 font-semibold uppercase tracking-wider">
                    Created At: {new Date(selectedIncident.createdAt).toLocaleString()}
                  </p>
                  {selectedIncident.resolvedAt && (
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider">
                      Resolved At: {new Date(selectedIncident.resolvedAt).toLocaleString()}
                    </p>
                  )}
                </div>

                <div className="border-t border-gray-100 dark:border-gray-850 pt-3 space-y-2.5">
                  <label className="text-[10px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-wider block">Assign Owner</label>
                  <select
                    value={selectedIncident.owner?._id || ""}
                    onChange={(e) => onUpdateStatus(selectedIncident._id, { ownerId: e.target.value })}
                    className="w-full text-xs font-bold bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-150 p-2.5 rounded-xl outline-none"
                  >
                    <option value="">-- Select Assignee --</option>
                    {agents.map((ag) => (
                      <option key={ag._id} value={ag._id}>{ag.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-2">
                {selectedIncident.status === "open" && (
                  <button
                    onClick={() => onUpdateStatus(selectedIncident._id, { status: "acknowledged" })}
                    className="flex-1 text-center bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xxs py-2.5 rounded-xl transition-all uppercase tracking-wider shadow-sm"
                  >
                    Acknowledge
                  </button>
                )}
                {selectedIncident.status !== "resolved" && (
                  <button
                    onClick={() => onUpdateStatus(selectedIncident._id, { status: "resolved" })}
                    className="flex-1 text-center bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xxs py-2.5 rounded-xl transition-all uppercase tracking-wider shadow-sm"
                  >
                    Resolve Incident
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
              Select an incident to investigate and update state
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
