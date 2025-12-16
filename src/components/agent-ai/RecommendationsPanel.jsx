"use client";

import React, { memo } from "react";

function RecommendationsPanel({ recommendations = [], onAction, loading = false }) {
  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-full min-h-[160px]">
        <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-1/3 mb-4" />
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-5/6" />
          <div className="h-3 bg-gray-200 dark:bg-gray-850 rounded w-4/5" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md">
      <div>
        <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-555 uppercase tracking-widest flex items-center gap-1.5 mb-4">
          <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          Priority Recommendations
        </h3>
        
        {recommendations.length === 0 ? (
          <p className="text-xs text-gray-400 dark:text-gray-550 italic font-semibold">No recommendations available.</p>
        ) : (
          <ul className="space-y-4">
            {recommendations.map((rec) => (
              <li key={rec.id} className="flex flex-col gap-2 p-3 bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl transition-all duration-200">
                <div className="flex items-start gap-3">
                  <span className={`w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5 ${
                    rec.status === 'completed' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                    rec.status === 'saved' ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400' :
                    rec.status === 'dismissed' ? 'bg-gray-500/10 text-gray-400 dark:text-gray-500' :
                    'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                  }`}>
                    {rec.status === 'completed' ? '✓' : rec.status === 'saved' ? '★' : rec.status === 'dismissed' ? '✕' : '★'}
                  </span>
                  <span className={`text-xs font-semibold leading-relaxed flex-1 ${
                    rec.status === 'completed' ? 'text-gray-400 dark:text-gray-500 line-through' :
                    rec.status === 'dismissed' ? 'text-gray-400 dark:text-gray-600 italic' :
                    'text-gray-700 dark:text-gray-300'
                  }`}>
                    {rec.text}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-2 mt-1 border-t border-gray-100/50 dark:border-gray-800/30 pt-2">
                  {rec.status === 'completed' && (
                    <span className="text-[9px] font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">Completed</span>
                  )}
                  {rec.status === 'dismissed' && (
                    <button
                      onClick={() => onAction && onAction(rec.id, 'pending')}
                      className="text-[9px] font-black uppercase text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      Restore
                    </button>
                  )}
                  {rec.status !== 'completed' && rec.status !== 'dismissed' && (
                    <>
                      {rec.status !== 'saved' && (
                        <button
                          onClick={() => onAction && onAction(rec.id, 'saved')}
                          className="px-2 py-1 text-[9px] font-black uppercase text-sky-600 dark:text-sky-400 hover:bg-sky-500/10 dark:hover:bg-sky-500/20 rounded-lg transition-all cursor-pointer"
                        >
                          Save
                        </button>
                      )}
                      <button
                        onClick={() => onAction && onAction(rec.id, 'dismissed')}
                        className="px-2 py-1 text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 hover:bg-gray-500/10 dark:hover:bg-gray-500/20 rounded-lg transition-all cursor-pointer"
                      >
                        Dismiss
                      </button>
                      <button
                        onClick={() => onAction && onAction(rec.id, 'completed')}
                        className="px-2.5 py-1 text-[9px] font-black uppercase bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg transition-all shadow-sm cursor-pointer"
                      >
                        Complete
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default memo(RecommendationsPanel);
