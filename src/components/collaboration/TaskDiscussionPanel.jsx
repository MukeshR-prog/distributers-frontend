"use client";

import React, { useState, useEffect, memo, useRef } from "react";
import axios from "axios";

function TaskDiscussionPanel({ recordId, socket }) {
  const [thread, setThread] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState("");
  
  const scrollRef = useRef(null);

  const fetchThread = async () => {
    if (!recordId) return;
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const response = await axios.get(`/api/discussions/${recordId}`, { headers });
      if (response.data.success) {
        setThread(response.data.thread);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load task discussion.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchThread();
  }, [recordId]);

  useEffect(() => {
    if (socket) {
      const handleUpdate = (updatedThread) => {
        if (updatedThread && updatedThread.recordId.toString() === recordId.toString()) {
          setThread(updatedThread);
        }
      };
      
      const handleStart = (startedThread) => {
        if (startedThread && startedThread.recordId.toString() === recordId.toString()) {
          setThread(startedThread);
        }
      };

      socket.on("task-discussion-updated", handleUpdate);
      socket.on("task-discussion-started", handleStart);
      
      return () => {
        socket.off("task-discussion-updated", handleUpdate);
        socket.off("task-discussion-started", handleStart);
      };
    }
  }, [socket, recordId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [thread?.replies]);

  const handlePostMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || submitLoading) return;

    setSubmitLoading(true);
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      if (!thread) {
        // Create new discussion thread
        const response = await axios.post(
          "/api/discussions",
          { recordId, message: newMessage },
          { headers }
        );
        if (response.data.success) {
          setThread(response.data.thread);
          setNewMessage("");
        }
      } else {
        // Reply to existing thread
        const response = await axios.post(
          `/api/discussions/${thread._id}/reply`,
          { message: newMessage },
          { headers }
        );
        if (response.data.success) {
          setThread(response.data.thread);
          setNewMessage("");
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to post message.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleToggleResolve = async () => {
    if (!thread) return;
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const nextState = !thread.isResolved;

      const response = await axios.patch(
        `/api/discussions/${thread._id}/resolve`,
        { isResolved: nextState },
        { headers }
      );
      if (response.data.success) {
        setThread(response.data.thread);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update resolved status.");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full flex flex-col justify-between text-left">
      {/* Panel Header */}
      <div className="flex justify-between items-center pb-3 border-b border-gray-150 dark:border-gray-850 shrink-0">
        <div>
          <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">
            Task Discussion Room
          </h4>
          <p className="text-[10px] text-gray-500 font-bold">
            Thread resolution and team task queries
          </p>
        </div>

        {thread && (
          <button
            onClick={handleToggleResolve}
            className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase border tracking-wider transition-all duration-200 ${
              thread.isResolved
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25"
                : "bg-amber-500/10 text-amber-600 dark:text-amber-500 border-amber-500/20 hover:bg-amber-500/20"
            }`}
          >
            {thread.isResolved ? "✓ Resolved" : "○ Resolve Thread"}
          </button>
        )}
      </div>

      {/* Messages Scroll Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto py-4 space-y-4 my-2 max-h-[320px] min-h-[220px] scrollbar-thin pr-1"
      >
        {loading ? (
          <div className="h-full flex items-center justify-center text-xs font-bold text-gray-400">
            Loading comments...
          </div>
        ) : !thread ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4">
            <span className="text-2xl">💬</span>
            <h5 className="text-xs font-black text-gray-450 dark:text-gray-400 uppercase mt-2">
              No Discussions Yet
            </h5>
            <p className="text-[10px] text-gray-400 mt-1 max-w-[200px]">
              Start the discussion by writing a comment below.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Main Thread Message */}
            <div className="bg-gray-50 dark:bg-gray-950/40 p-4 border border-gray-100 dark:border-gray-850 rounded-2xl">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded-full bg-indigo-500 text-white font-black text-[10px] flex items-center justify-center uppercase overflow-hidden">
                  {thread.sender?.profileImage ? (
                    <img src={thread.sender.profileImage} alt="" className="object-cover w-full h-full" />
                  ) : (
                    <span>{thread.sender?.name?.charAt(0) || "S"}</span>
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black dark:text-white leading-none">
                    {thread.sender?.name}
                  </span>
                  <span className="text-[8px] text-gray-400 font-bold mt-0.5">
                    {thread.sender?.selectedTitle || "Agent"}
                  </span>
                </div>
                <span className="text-[8px] text-gray-400 ml-auto font-bold">
                  {new Date(thread.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-xs font-medium text-gray-800 dark:text-gray-250 leading-relaxed">
                {thread.message}
              </p>
            </div>

            {/* Replies List */}
            {thread.replies?.map((reply, idx) => (
              <div key={reply._id || idx} className="pl-6 border-l-2 border-l-gray-100 dark:border-l-gray-800 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-gray-200 dark:bg-gray-850 text-gray-600 dark:text-gray-300 font-bold text-[9px] flex items-center justify-center uppercase overflow-hidden">
                    {reply.sender?.profileImage ? (
                      <img src={reply.sender.profileImage} alt="" className="object-cover w-full h-full" />
                    ) : (
                      <span>{reply.sender?.name?.charAt(0) || "?"}</span>
                    )}
                  </div>
                  <span className="text-[10px] font-black dark:text-white">
                    {reply.sender?.name}
                  </span>
                  <span className="text-[8px] text-gray-400 font-bold">
                    {new Date(reply.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-medium pl-7">
                  {reply.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reply Input Form */}
      <form onSubmit={handlePostMessage} className="mt-3 pt-3 border-t border-gray-150 dark:border-gray-850 shrink-0">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder={thread?.isResolved ? "Thread is resolved (read-only)" : "Write a comment..."}
            value={newMessage}
            disabled={thread?.isResolved}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 px-4 py-2.5 text-xs border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-green-500/10 focus:border-green-500 dark:text-white disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!newMessage.trim() || submitLoading || thread?.isResolved}
            className="px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-2xl text-xs font-black uppercase disabled:opacity-50 transition-colors shrink-0"
          >
            Post
          </button>
        </div>
      </form>
    </div>
  );
}

export default memo(TaskDiscussionPanel);
