"use client";

import React, { useState } from "react";
import axios from "axios";

function SmartRecommendations({
  plannerData,
  onNavigateTab,
  onStatusUpdate,
  loading
}) {
  const [selectedRecordId, setSelectedRecordId] = useState(null);
  const [followupTemplates, setFollowupTemplates] = useState(null);
  const [fetchingFollowup, setFetchingFollowup] = useState(false);
  const [error, setError] = useState("");
  const [activeChannelTab, setActiveChannelTab] = useState("email"); // 'email' | 'call' | 'whatsapp' | 'meeting' | 'escalation'

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full animate-pulse text-left">
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/3 mb-4"></div>
        <div className="space-y-3 mt-4">
          <div className="h-12 bg-gray-150 dark:bg-gray-800 rounded-xl" />
          <div className="h-12 bg-gray-150 dark:bg-gray-800 rounded-xl" />
        </div>
      </div>
    );
  }

  const { recommendedExecutionOrder = [], slaRescueAdvice = "", productivitySuggestions = [] } = plannerData || {};

  const handleFetchFollowup = async (recordId, name) => {
    setSelectedRecordId(recordId);
    setFetchingFollowup(true);
    setError("");
    setFollowupTemplates(null);
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/agent-copilot/followup/${recordId}`,
        { headers }
      );
      if (response.data.success) {
        setFollowupTemplates(response.data);
      } else {
        throw new Error(response.data.message || "Failed to load templates");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to generate communication templates.");
    } finally {
      setFetchingFollowup(false);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied to clipboard!");
    } catch (err) {
      console.warn("Failed to copy", err);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full flex flex-col text-left relative">
      {/* Header */}
      <div className="pb-3 border-b border-gray-150 dark:border-gray-850">
        <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Recommended Planner Actions
        </h4>
        <p className="text-[10px] text-gray-500 font-bold">
          Executable operational task suggestions based on SLA compliance
        </p>
      </div>

      <div className="mt-4 flex-grow space-y-4">
        {/* Recommended execution sequence */}
        <div className="space-y-2">
          <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 block pl-0.5">
            📋 Execution Sequence
          </span>
          
          {recommendedExecutionOrder.length === 0 ? (
            <div className="text-center py-6 text-xs text-gray-400 font-bold border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl">
              No recommended actions found
            </div>
          ) : (
            <div className="space-y-3">
              {recommendedExecutionOrder.map((task, idx) => {
                const hasRealId = task.taskId && task.taskId !== "none";
                return (
                  <div
                    key={task.taskId || idx}
                    className="p-3 bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl flex flex-col gap-2 group hover:border-indigo-500/10 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-gray-900 dark:text-white block">
                          {idx + 1}. {task.taskName}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 block leading-tight mt-0.5">
                          💡 {task.reason}
                        </span>
                      </div>
                      
                      {/* Priority Tag */}
                      {hasRealId && (
                        <span className="text-[8px] font-black px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200/20 tracking-wider uppercase">
                          Next Up
                        </span>
                      )}
                    </div>

                    {/* Quick action triggers */}
                    {hasRealId && (
                      <div className="flex flex-wrap gap-1.5 mt-1 border-t border-gray-100/50 dark:border-gray-850/50 pt-2 opacity-95 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => onNavigateTab("tasks", task.taskName)}
                          className="px-2 py-1 bg-white dark:bg-gray-900 hover:bg-gray-50 border border-gray-200 dark:border-gray-800 rounded-lg text-[9px] font-black uppercase text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
                        >
                          🔍 Open
                        </button>
                        <button
                          onClick={() => onStatusUpdate(task.taskId, "in-progress")}
                          className="px-2 py-1 bg-white dark:bg-gray-900 hover:bg-gray-50 border border-gray-200 dark:border-gray-800 rounded-lg text-[9px] font-black uppercase text-blue-600 dark:text-blue-450 transition-colors cursor-pointer"
                        >
                          ⚙ Start
                        </button>
                        <button
                          onClick={() => handleFetchFollowup(task.taskId, task.taskName)}
                          className="px-2 py-1 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-100/30 rounded-lg text-[9px] font-black uppercase text-indigo-600 dark:text-indigo-400 transition-colors cursor-pointer"
                        >
                          ✉ Follow-Up
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* SLA rescue and tips */}
        {slaRescueAdvice && (
          <div className="pt-3 border-t border-gray-150 dark:border-gray-850">
            <span className="text-[9px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-450 block pl-0.5 mb-1.5">
              ⚠️ SLA Rescue Advice
            </span>
            <p className="text-xs font-semibold leading-relaxed text-gray-600 dark:text-gray-450 pl-0.5">
              {slaRescueAdvice}
            </p>
          </div>
        )}
      </div>

      {/* Follow-up script overlay drawer */}
      {selectedRecordId && (
        <div className="absolute inset-0 bg-black/10 dark:bg-black/40 z-20 flex justify-end rounded-3xl animate-in fade-in duration-200">
          <div className="w-[85%] bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 rounded-r-3xl p-5 flex flex-col h-full animate-in slide-in-from-right duration-250">
            <div className="pb-3 border-b border-gray-150 dark:border-gray-850 flex items-center justify-between">
              <h5 className="text-xs font-black uppercase tracking-widest text-gray-500">
                AI Follow-up Generator
              </h5>
              <button
                onClick={() => setSelectedRecordId(null)}
                className="h-6 w-6 rounded bg-gray-100 dark:bg-gray-850 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800 flex items-center justify-center text-[10px] font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {fetchingFollowup ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-indigo-500"></div>
                <span className="text-[10px] text-gray-400 font-bold">Synthesizing follow-up scripts...</span>
              </div>
            ) : error ? (
              <div className="flex-1 flex items-center justify-center text-xs font-bold text-rose-500 text-center px-4">
                {error}
              </div>
            ) : followupTemplates ? (
              <div className="flex-1 flex flex-col overflow-hidden mt-3">
                {/* Micro Tab selector */}
                <div className="flex border-b border-gray-100 dark:border-gray-850 mb-3 overflow-x-auto scrollbar-none">
                  {["email", "call", "whatsapp", "meeting", "escalation"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveChannelTab(t)}
                      className={`py-2 px-3 text-[9px] font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                        activeChannelTab === t
                          ? "border-indigo-600 text-indigo-600 dark:text-indigo-400"
                          : "border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                {/* Templates body */}
                <div className="flex-1 overflow-y-auto pr-1 space-y-4 scrollbar-thin text-xs">
                  {activeChannelTab === "email" && followupTemplates.emailFollowup && (
                    <div className="space-y-3">
                      <div>
                        <span className="text-[9px] font-black uppercase text-gray-400 block mb-1">Subject</span>
                        <div className="p-2.5 bg-gray-50 dark:bg-gray-950/40 rounded-xl font-bold flex items-center justify-between border border-gray-200/40">
                          <span className="truncate pr-4">{followupTemplates.emailFollowup.subject}</span>
                          <button
                            onClick={() => copyToClipboard(followupTemplates.emailFollowup.subject)}
                            className="text-[9px] text-indigo-600 dark:text-indigo-400 font-bold shrink-0 hover:underline cursor-pointer"
                          >
                            Copy
                          </button>
                        </div>
                      </div>
                      <div>
                        <span className="text-[9px] font-black uppercase text-gray-400 block mb-1">Body Text</span>
                        <div className="p-3 bg-gray-50 dark:bg-gray-950/40 rounded-xl font-semibold whitespace-pre-line border border-gray-200/40 leading-relaxed text-gray-700 dark:text-gray-300 relative group">
                          {followupTemplates.emailFollowup.body}
                          <button
                            onClick={() => copyToClipboard(followupTemplates.emailFollowup.body)}
                            className="absolute top-2 right-2 text-[9px] text-indigo-600 dark:text-indigo-400 font-bold bg-white dark:bg-gray-900 border border-gray-200/50 px-1.5 py-0.5 rounded shadow-xs cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            Copy Body
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeChannelTab === "call" && followupTemplates.callFollowup && (
                    <div className="space-y-3">
                      <div>
                        <span className="text-[9px] font-black uppercase text-gray-400 block mb-1">Call Objective</span>
                        <div className="p-2.5 bg-gray-50 dark:bg-gray-950/40 rounded-xl font-bold text-gray-800 dark:text-gray-200 border border-gray-200/40">
                          {followupTemplates.callFollowup.objective}
                        </div>
                      </div>
                      <div>
                        <span className="text-[9px] font-black uppercase text-gray-400 block mb-1">Conversation Script</span>
                        <div className="p-3 bg-gray-50 dark:bg-gray-950/40 rounded-xl font-semibold whitespace-pre-line border border-gray-200/40 leading-relaxed text-gray-700 dark:text-gray-300 relative group">
                          {followupTemplates.callFollowup.script}
                          <button
                            onClick={() => copyToClipboard(followupTemplates.callFollowup.script)}
                            className="absolute top-2 right-2 text-[9px] text-indigo-600 dark:text-indigo-400 font-bold bg-white dark:bg-gray-900 border border-gray-200/50 px-1.5 py-0.5 rounded shadow-xs cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            Copy Script
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeChannelTab === "whatsapp" && followupTemplates.whatsappFollowup && (
                    <div className="space-y-2">
                      <span className="text-[9px] font-black uppercase text-gray-400 block mb-1">WhatsApp Message</span>
                      <div className="p-3 bg-gray-50 dark:bg-gray-950/40 rounded-xl font-semibold whitespace-pre-line border border-gray-200/40 leading-relaxed text-gray-700 dark:text-gray-300 relative group">
                        {followupTemplates.whatsappFollowup.message}
                        <button
                          onClick={() => copyToClipboard(followupTemplates.whatsappFollowup.message)}
                          className="absolute top-2 right-2 text-[9px] text-indigo-600 dark:text-indigo-400 font-bold bg-white dark:bg-gray-900 border border-gray-200/50 px-1.5 py-0.5 rounded shadow-xs cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          Copy Msg
                        </button>
                      </div>
                    </div>
                  )}

                  {activeChannelTab === "meeting" && followupTemplates.meetingReminder && (
                    <div className="space-y-3">
                      <div>
                        <span className="text-[9px] font-black uppercase text-gray-400 block mb-1">Agenda</span>
                        <div className="p-2.5 bg-gray-50 dark:bg-gray-950/40 rounded-xl font-bold text-gray-800 dark:text-gray-200 border border-gray-200/40">
                          {followupTemplates.meetingReminder.agenda}
                        </div>
                      </div>
                      <div>
                        <span className="text-[9px] font-black uppercase text-gray-400 block mb-1">Invite Note</span>
                        <div className="p-3 bg-gray-50 dark:bg-gray-950/40 rounded-xl font-semibold whitespace-pre-line border border-gray-200/40 leading-relaxed text-gray-700 dark:text-gray-300 relative group">
                          {followupTemplates.meetingReminder.inviteNote}
                          <button
                            onClick={() => copyToClipboard(followupTemplates.meetingReminder.inviteNote)}
                            className="absolute top-2 right-2 text-[9px] text-indigo-600 dark:text-indigo-400 font-bold bg-white dark:bg-gray-900 border border-gray-200/50 px-1.5 py-0.5 rounded shadow-xs cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            Copy Note
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeChannelTab === "escalation" && followupTemplates.escalationFollowup && (
                    <div className="space-y-3">
                      <div>
                        <span className="text-[9px] font-black uppercase text-gray-400 block mb-1">Subject</span>
                        <div className="p-2.5 bg-gray-50 dark:bg-gray-950/40 rounded-xl font-bold flex items-center justify-between border border-gray-200/40">
                          <span className="truncate pr-4">{followupTemplates.escalationFollowup.subject}</span>
                          <button
                            onClick={() => copyToClipboard(followupTemplates.escalationFollowup.subject)}
                            className="text-[9px] text-indigo-600 dark:text-indigo-400 font-bold shrink-0 hover:underline cursor-pointer"
                          >
                            Copy
                          </button>
                        </div>
                      </div>
                      <div>
                        <span className="text-[9px] font-black uppercase text-gray-400 block mb-1">Body Text</span>
                        <div className="p-3 bg-gray-50 dark:bg-gray-950/40 rounded-xl font-semibold whitespace-pre-line border border-gray-200/40 leading-relaxed text-gray-700 dark:text-gray-300 relative group">
                          {followupTemplates.escalationFollowup.body}
                          <button
                            onClick={() => copyToClipboard(followupTemplates.escalationFollowup.body)}
                            className="absolute top-2 right-2 text-[9px] text-indigo-600 dark:text-indigo-400 font-bold bg-white dark:bg-gray-900 border border-gray-200/50 px-1.5 py-0.5 rounded shadow-xs cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            Copy Body
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

export default SmartRecommendations;
