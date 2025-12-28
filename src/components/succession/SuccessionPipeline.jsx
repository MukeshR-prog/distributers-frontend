"use client";

import React from "react";

export default function SuccessionPipeline({ 
  pipelines = {
    teamLeadPipeline: [],
    mentorPipeline: [],
    departmentLeadPipeline: [],
    executivePipeline: []
  }, 
  onSelectCandidate 
}) {
  const renderPipelineColumn = (title, candidates = [], color) => {
    return (
      <div className="flex-1 min-w-[260px] bg-gray-50/50 dark:bg-gray-950/20 border border-gray-150/10 dark:border-gray-800/40 rounded-3xl p-4 flex flex-col h-[520px]">
        <div className="flex justify-between items-center mb-4 px-2">
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
            <h4 className="text-xs font-black uppercase tracking-wider text-gray-800 dark:text-gray-200">
              {title}
            </h4>
          </div>
          <span className="text-[10px] font-black text-gray-400 bg-gray-100 dark:bg-gray-850 px-2 py-0.5 rounded-full">
            {candidates.length}
          </span>
        </div>

        <div className="flex-grow overflow-y-auto space-y-3 pr-1 scrollbar-none">
          {candidates.length > 0 ? (
            candidates.map((c, index) => {
              const name = c.agentId?.name || "Unknown Agent";
              const team = c.agentId?.team || "Default Team";
              return (
                <div 
                  key={c._id}
                  onClick={() => onSelectCandidate && onSelectCandidate(c)}
                  className="bg-white/90 dark:bg-gray-900/90 hover:bg-white dark:hover:bg-gray-900 border border-gray-200/50 dark:border-gray-800/50 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group text-left relative overflow-hidden"
                >
                  <div className="absolute right-0 top-0 h-full w-1 bg-gradient-to-b from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold text-gray-900 dark:text-white truncate max-w-[155px] flex items-center gap-1">
                      {name}
                      {c.isInfluencerRecommended && (
                        <span className="text-[10px] text-indigo-500 cursor-help" title="High network influence recommendation">⚡</span>
                      )}
                    </span>
                    <span className="text-[10px] font-black text-indigo-650 dark:text-indigo-400">
                      #{index + 1}
                    </span>
                  </div>
                  
                  <div className="text-[10px] text-gray-400 dark:text-gray-500 mb-3 truncate">
                    {team}
                  </div>

                  <div className="flex justify-between items-center text-[10px]">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase tracking-widest text-gray-400 dark:text-gray-500 block">Leadership</span>
                      <span className="font-bold text-gray-800 dark:text-gray-300">{c.leadershipScore}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-[9px] uppercase tracking-widest text-gray-400 dark:text-gray-500 block">Readiness</span>
                      <span className="font-bold text-gray-800 dark:text-gray-300">{c.readinessScore}%</span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="h-full flex items-center justify-center text-xs font-semibold text-gray-400 dark:text-gray-500 py-12">
              No candidates in pipeline
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm text-left">
      <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
        Succession Pipeline Channels
      </h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
        Ranked successor pipelines for key leadership roles within the operations center.
      </p>

      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-none items-start">
        {renderPipelineColumn("Team Lead Pipeline", pipelines.teamLeadPipeline, "bg-rose-500")}
        {renderPipelineColumn("Mentor Pipeline", pipelines.mentorPipeline, "bg-amber-500")}
        {renderPipelineColumn("Department Lead", pipelines.departmentLeadPipeline, "bg-indigo-500")}
        {renderPipelineColumn("Operations Pipeline", pipelines.executivePipeline, "bg-teal-500")}
      </div>
    </div>
  );
}
