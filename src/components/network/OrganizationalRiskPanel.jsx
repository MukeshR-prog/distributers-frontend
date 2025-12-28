"use client";

import React from "react";

export default function OrganizationalRiskPanel({ risks = {}, loading = false }) {
  const {
    isolatedEmployees = [],
    lowEngagementUsers = [],
    knowledgeSilos = [],
    bottlenecks = []
  } = risks;

  const totalRisks = isolatedEmployees.length + knowledgeSilos.length + bottlenecks.length;

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="border-b border-gray-150/10 dark:border-gray-800/30 pb-4 mb-5 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-indigo-650 dark:text-indigo-400">
              Organizational Network Risk Auditing
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-snug">
              Continuous monitoring for isolated employees, knowledge silos, and bottlenecks.
            </p>
          </div>
          {totalRisks > 0 && (
            <span className="px-2.5 py-0.5 bg-rose-500/10 text-rose-600 dark:text-rose-455 border border-rose-500/25 text-[9px] font-extrabold uppercase rounded-full animate-pulse">
              {totalRisks} Alerts
            </span>
          )}
        </div>

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="h-16 bg-gray-50/50 dark:bg-gray-955/20 border border-gray-150/10 dark:border-gray-800/40 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : totalRisks === 0 ? (
          <div className="bg-emerald-50/30 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 p-8 rounded-2xl text-center shadow-sm">
            <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider">
              ✓ All network nodes nominal. No collaboration risks or silos detected!
            </p>
          </div>
        ) : (
          <div className="space-y-5 max-h-[400px] overflow-y-auto pr-1">
            {/* Isolated Employees */}
            {isolatedEmployees.length > 0 && (
              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase tracking-widest text-rose-600 dark:text-rose-450 block">Isolated Employees</span>
                <div className="grid grid-cols-1 gap-2">
                  {isolatedEmployees.map((e) => (
                    <div key={e.id} className="p-3 bg-rose-500/5 dark:bg-rose-950/10 border border-rose-500/15 dark:border-rose-900/30 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-gray-850 dark:text-white block">{e.name}</span>
                        <span className="text-[9px] font-bold text-gray-400 dark:text-gray-550 block mt-0.5">{e.department}</span>
                      </div>
                      <span className="px-2 py-0.5 text-[8px] font-black uppercase tracking-widest bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 rounded">
                        Zero Communications
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Knowledge Silos */}
            {knowledgeSilos.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-gray-150/10 dark:border-gray-800/20">
                <span className="text-[9px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-450 block">Knowledge Silo Threat</span>
                <div className="grid grid-cols-1 gap-2">
                  {knowledgeSilos.map((s, idx) => (
                    <div key={idx} className="p-3 bg-amber-550/5 dark:bg-amber-955/5 border border-amber-500/15 dark:border-amber-900/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold text-gray-850 dark:text-white block">Department: {s.departmentName}</span>
                        <span className="text-[9px] font-semibold text-gray-500 dark:text-gray-400 block mt-0.5">
                          Single Author: <span className="font-bold text-indigo-600 dark:text-indigo-400">{s.siloAgentName}</span>
                        </span>
                      </div>
                      <div className="text-right self-start sm:self-auto">
                        <span className="text-[8px] font-black bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900/50 px-2 py-0.5 rounded uppercase tracking-wider block">
                          {s.ratio}% SOP Ownership
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Department Bottlenecks */}
            {bottlenecks.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-gray-150/10 dark:border-gray-800/20">
                <span className="text-[9px] font-black uppercase tracking-widest text-rose-600 dark:text-rose-450 block">Collaboration Bottlenecks</span>
                <div className="grid grid-cols-1 gap-2">
                  {bottlenecks.map((b, idx) => (
                    <div key={idx} className="p-3 bg-rose-500/5 dark:bg-rose-950/10 border border-rose-500/15 dark:border-rose-900/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold text-gray-850 dark:text-white block">Department: {b.departmentName}</span>
                        <span className="text-[9px] font-semibold text-gray-500 dark:text-gray-400 block mt-0.5">
                          Staff count: {b.userCount} agents • Total interactions: {b.totalInteractions}
                        </span>
                      </div>
                      <div className="text-right self-start sm:self-auto">
                        <span className="text-[8px] font-black bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 px-2 py-0.5 rounded uppercase tracking-wider block">
                          Density: {b.density} (Critically Low)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
