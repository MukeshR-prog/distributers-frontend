"use client";

import React, { useState } from "react";

function CopilotSidebar({
  sessions,
  activeSessionId,
  onSelectSession,
  onCreateNewSession,
  onRenameSession,
  onDeleteSession,
  onTogglePinSession,
  loading
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [editingSessionId, setEditingSessionId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const handleStartRename = (session, e) => {
    e.stopPropagation();
    setEditingSessionId(session._id);
    setEditTitle(session.title);
  };

  const handleSaveRename = (sessionId, e) => {
    e.stopPropagation();
    if (editTitle.trim()) {
      onRenameSession(sessionId, editTitle.trim());
    }
    setEditingSessionId(null);
  };

  const handleKeyDown = (sessionId, e) => {
    if (e.key === "Enter") {
      handleSaveRename(sessionId, e);
    } else if (e.key === "Escape") {
      setEditingSessionId(null);
    }
  };

  // Filter sessions based on search
  const filteredSessions = sessions.filter(s =>
    s.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full flex flex-col text-left">
      {/* Header and New Chat trigger */}
      <div className="pb-3 border-b border-gray-150 dark:border-gray-850 flex items-center justify-between">
        <div>
          <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">
            Conversations
          </h4>
          <p className="text-[10px] text-gray-500 font-bold">
            Manage your AI Copilot threads
          </p>
        </div>
        <button
          onClick={onCreateNewSession}
          title="Start new chat thread"
          className="h-8 w-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center cursor-pointer hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 transition-all font-bold"
        >
          ＋
        </button>
      </div>

      {/* Search Input */}
      <div className="mt-3.5">
        <input
          type="text"
          placeholder="Search conversation..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3.5 py-2 text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white transition-all"
        />
      </div>

      {/* Roster list */}
      <div className="mt-4 flex-grow overflow-y-auto max-h-[350px] pr-1 space-y-1.5 scrollbar-thin">
        {loading && sessions.length === 0 ? (
          <div className="text-center py-8 text-xs text-gray-400 font-bold">
            Loading conversations...
          </div>
        ) : filteredSessions.length === 0 ? (
          <div className="text-center py-8 text-xs text-gray-400 font-bold border border-dashed border-gray-250 dark:border-gray-800 rounded-2xl">
            No threads found
          </div>
        ) : (
          filteredSessions.map((session) => {
            const isActive = activeSessionId === session._id;
            const isEditing = editingSessionId === session._id;
            
            return (
              <div
                key={session._id}
                onClick={() => !isEditing && onSelectSession(session._id)}
                className={`group p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  isActive
                    ? "bg-indigo-500/[0.04] border-indigo-500/20 text-indigo-600 dark:text-indigo-400"
                    : "border-transparent hover:bg-gray-50/50 dark:hover:bg-gray-850/50 text-gray-700 dark:text-gray-300"
                }`}
              >
                {/* Title slot */}
                <div className="flex-1 min-w-0 flex items-center gap-1.5">
                  {/* Pin Indicator */}
                  {session.isPinned && (
                    <span className="text-xs shrink-0 text-amber-500" title="Pinned conversation">
                      📌
                    </span>
                  )}

                  {isEditing ? (
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onBlur={(e) => handleSaveRename(session._id, e)}
                      onKeyDown={(e) => handleKeyDown(session._id, e)}
                      autoFocus
                      className="w-full text-xs font-semibold px-2 py-0.5 border border-indigo-300 rounded focus:outline-none bg-white dark:bg-gray-950 text-gray-900 dark:text-white"
                    />
                  ) : (
                    <span className="text-xs font-bold truncate">
                      {session.title || "Untitled Conversation"}
                    </span>
                  )}
                </div>

                {/* Operations buttons */}
                {!isEditing && (
                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    {/* Pin button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePinSession(session._id);
                      }}
                      title={session.isPinned ? "Unpin thread" : "Pin thread"}
                      className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer"
                    >
                      📍
                    </button>

                    {/* Rename button */}
                    <button
                      onClick={(e) => handleStartRename(session, e)}
                      title="Rename conversation"
                      className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer"
                    >
                      ✏️
                    </button>

                    {/* Delete button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("Are you sure you want to delete this conversation?")) {
                          onDeleteSession(session._id);
                        }
                      }}
                      title="Delete conversation"
                      className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-red-400 hover:text-red-600 cursor-pointer"
                    >
                      🗑️
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default CopilotSidebar;
