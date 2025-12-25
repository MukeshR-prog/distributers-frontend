"use client";

import React from "react";

export default function ApplicationTracker({ applications = [], loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm animate-pulse h-48" />
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'REJECTED':
        return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
      case 'REVIEWING':
        return 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20';
      default:
        return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
    }
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col h-full text-left">
      <div>
        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          Application Status Tracker
        </h3>
        <p className="text-xs text-gray-400 dark:text-gray-550 font-semibold mt-1">
          Review and status logs of your marketplace applications.
        </p>
      </div>

      <div className="mt-6 flex-grow overflow-x-auto scrollbar-none">
        <table className="w-full min-w-[500px]">
          <thead>
            <tr className="border-b border-gray-150/15 dark:border-gray-800/30 text-[10px] font-black uppercase text-gray-450 dark:text-gray-500 tracking-wider">
              <th className="pb-3 text-left">Opportunity</th>
              <th className="pb-3 text-left">Category</th>
              <th className="pb-3 text-left">Applied Date</th>
              <th className="pb-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100/50 dark:divide-gray-800/20">
            {applications.map((app) => {
              const opp = app.opportunityId || {};
              const appliedDate = app.appliedAt 
                ? new Date(app.appliedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
                : 'TBD';

              return (
                <tr key={app._id} className="text-xs text-gray-700 dark:text-gray-300 font-semibold">
                  <td className="py-4">
                    <span className="font-bold text-gray-850 dark:text-white block">{opp.title || 'Unknown Opportunity'}</span>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 block mt-0.5">{opp.description ? `${opp.description.substring(0, 50)}...` : ''}</span>
                  </td>
                  <td className="py-4">
                    <span className="font-bold uppercase tracking-widest text-[9px] text-indigo-500 dark:text-indigo-400">
                      {opp.category || 'PROJECT'}
                    </span>
                  </td>
                  <td className="py-4 text-gray-450 dark:text-gray-500">{appliedDate}</td>
                  <td className="py-4 text-right">
                    <span className={`inline-block text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                  </td>
                </tr>
              );
            })}
            {applications.length === 0 && (
              <tr>
                <td colSpan="4" className="py-8 text-center text-xs font-semibold text-gray-400 dark:text-gray-550">
                  You have not submitted any applications yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
