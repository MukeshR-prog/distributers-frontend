"use client";

import React from "react";

export default function LearningPathBoard({ path = {}, onBack, onSelectModule }) {
  const modules = path.modules || [];
  const completedCount = modules.filter(m => m.isCompleted).length;
  const progressPercent = path.completionPercentage || 0;

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm text-left space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-100 dark:border-gray-850">
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-black text-indigo-500 dark:text-indigo-400 hover:text-indigo-650 transition-colors uppercase tracking-wider mb-2 cursor-pointer"
          >
            ← Back to Paths List
          </button>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mt-1">
              {path.name}
            </h2>
            <span className="text-[9px] font-black uppercase text-indigo-650 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-md">
              {path.difficulty}
            </span>
          </div>
          <p className="text-xs text-gray-550 dark:text-gray-400 mt-1 max-w-xl">
            {path.description}
          </p>
        </div>

        <div className="shrink-0 text-right">
          <span className="text-xs text-gray-400 dark:text-gray-550 font-bold block mb-1">
            Path Completion ({completedCount}/{modules.length} Modules)
          </span>
          <div className="flex items-center gap-2.5">
            <span className="text-sm font-black text-gray-900 dark:text-white">
              {progressPercent}%
            </span>
            <div className="w-32 bg-gray-100 dark:bg-gray-800 rounded-full h-2.5 overflow-hidden border border-gray-200/20 dark:border-gray-750">
              <div
                className="bg-indigo-650 h-full rounded-full transition-all duration-550"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Visual Roadmap Timeline */}
      <div className="space-y-4 max-w-3xl">
        <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 pl-1">
          Syllabus Timeline Nodes
        </h3>

        <div className="relative border-l-2 border-gray-150 dark:border-gray-800 ml-4 pl-6 space-y-6 py-2">
          {modules.map((m, idx) => {
            const isDone = m.isCompleted;

            return (
              <div key={m.id || idx} className="relative">
                {/* Connector bullet */}
                <span className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 flex items-center justify-center text-[8px] font-black transition-all ${
                  isDone 
                    ? "bg-emerald-500 border-emerald-500 text-white shadow shadow-emerald-500/20" 
                    : "bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700 text-gray-400"
                }`}>
                  {isDone ? "✓" : idx + 1}
                </span>

                <button
                  onClick={() => onSelectModule && onSelectModule(m.id || m._id)}
                  className="w-full bg-gray-50/50 dark:bg-gray-950/20 border border-gray-155 dark:border-gray-850 rounded-2xl p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 hover:border-gray-250 dark:hover:border-gray-750 hover:bg-gray-100/10 transition-all text-left cursor-pointer"
                >
                  <div className="text-left">
                    <span className="text-[9px] font-bold text-gray-405 dark:text-gray-500 block">
                      Module {idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mt-0.5 mb-1">
                      {m.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed">
                      {m.description || "Acquire specialized operational metrics resolution processes."}
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center gap-3">
                    {isDone ? (
                      <div className="text-right">
                        <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded">
                          Done
                        </span>
                        {m.quizScore > 0 && (
                          <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold block mt-1 text-center">
                            Score: {m.quizScore}%
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-[10px] text-gray-450 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded font-bold">
                        ⏱️ {m.durationMinutes}m
                      </span>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
