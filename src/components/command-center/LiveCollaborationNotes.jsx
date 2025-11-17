"use client";

import React, { useState } from "react";

export default function LiveCollaborationNotes({ notes, incidents, onCreateNote, onTogglePin }) {
  const [message, setMessage] = useState("");
  const [incidentId, setIncidentId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onCreateNote({ message, incidentId });
    setMessage("");
    setIncidentId("");
  };

  const list = notes || [];
  const openIncidents = incidents || [];

  const pinnedNotes = list.filter(n => n.isPinned);
  const unpinnedNotes = list.filter(n => !n.isPinned);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col h-[400px]">
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-850 pb-3 mb-4 flex-shrink-0">
        <div>
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
            War Room Collaboration Notes
          </h3>
          <p className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase tracking-widest mt-0.5">
            Admin virtual whiteboard for active incident response
          </p>
        </div>
      </div>

      {/* Grid of Pinned notes (sticky notes) */}
      <div className="flex-1 overflow-y-auto pr-2 mb-4 space-y-4 custom-scrollbar">
        {pinnedNotes.length > 0 && (
          <div className="space-y-2">
            <span className="text-[9px] text-amber-500 font-extrabold uppercase tracking-widest block">Pinned Notes 📌</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {pinnedNotes.map((note) => (
                <div key={note._id} className="bg-amber-50 dark:bg-amber-950/20 border border-amber-300/40 p-3 rounded-xl flex flex-col justify-between text-xs gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold text-amber-600 dark:text-amber-400 uppercase">
                        {note.author?.name || "System"}
                      </span>
                      <button 
                        onClick={() => onTogglePin(note._id)}
                        className="text-gray-400 hover:text-amber-500 font-bold text-xxs"
                      >
                        📌 Unpin
                      </button>
                    </div>
                    <p className="text-gray-800 dark:text-gray-200 font-semibold break-words">
                      {note.message}
                    </p>
                  </div>
                  {note.incidentId && (
                    <span className="text-[9px] font-bold text-rose-600 dark:text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 self-start uppercase">
                      Linked Incident
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Chronological list of unpinned notes */}
        <div className="space-y-2">
          {pinnedNotes.length > 0 && <span className="text-[9px] text-gray-400 dark:text-gray-500 font-extrabold uppercase tracking-widest block">Notes Log</span>}
          <div className="space-y-3">
            {unpinnedNotes.length === 0 && pinnedNotes.length === 0 ? (
              <div className="h-32 flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                No active coordination notes
              </div>
            ) : (
              unpinnedNotes.map((note) => (
                <div key={note._id} className="bg-gray-50/50 dark:bg-gray-950/20 border border-gray-150/40 dark:border-gray-850/80 p-3.5 rounded-xl flex justify-between gap-3 text-xs">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold text-indigo-650 dark:text-indigo-400 uppercase">
                        {note.author?.name || "System"}
                      </span>
                      <span className="text-[8px] text-gray-400 dark:text-gray-500">
                        {note.createdAt ? new Date(note.createdAt).toLocaleTimeString() : ""}
                      </span>
                    </div>
                    <p className="text-gray-800 dark:text-gray-200 font-medium break-words">
                      {note.message}
                    </p>
                    {note.incidentId && (
                      <span className="text-[8px] font-bold text-rose-600 dark:text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/10 inline-block uppercase mt-1">
                        Linked Incident
                      </span>
                    )}
                  </div>
                  <button 
                    onClick={() => onTogglePin(note._id)}
                    className="text-gray-400 hover:text-indigo-500 font-bold self-start text-xxs flex-shrink-0"
                  >
                    📌 Pin
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Note submission form */}
      <form onSubmit={handleSubmit} className="border-t border-gray-100 dark:border-gray-850 pt-3 flex-shrink-0 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type war room message..."
          className="flex-1 text-xs font-semibold bg-gray-50 dark:bg-gray-950/20 border border-gray-200 dark:border-gray-850 text-gray-850 dark:text-gray-150 p-2.5 rounded-xl outline-none"
        />

        <select
          value={incidentId}
          onChange={(e) => setIncidentId(e.target.value)}
          className="text-xs font-bold bg-gray-50 dark:bg-gray-950/20 border border-gray-200 dark:border-gray-850 text-gray-700 dark:text-gray-150 p-2.5 rounded-xl outline-none"
        >
          <option value="">No Incident Link</option>
          {openIncidents.map((inc) => (
            <option key={inc._id} value={inc._id}>{inc.title.substring(0, 30)}...</option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xxs px-4 py-2.5 rounded-xl transition-all uppercase tracking-wider flex-shrink-0 shadow-sm"
        >
          Post
        </button>
      </form>
    </div>
  );
}
