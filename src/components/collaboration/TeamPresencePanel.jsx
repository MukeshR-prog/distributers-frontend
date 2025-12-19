"use client";

import React, { useState, useEffect, memo } from "react";
import axios from "axios";
import PresenceBadge from "./PresenceBadge";

function TeamPresencePanel({ socket, currentUserId }) {
  const [roster, setRoster] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRoster = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.get("/api/presence", { headers });
      if (response.data.success) {
        setRoster(response.data.roster || []);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load presence roster.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoster();
  }, []);

  useEffect(() => {
    if (socket) {
      const handlePresenceUpdate = (data) => {
        setRoster((prev) => {
          const exists = prev.some((u) => u._id.toString() === data.userId.toString());
          if (!exists) {
            // New user came online, trigger a fresh pull
            fetchRoster();
            return prev;
          }
          return prev.map((u) => {
            if (u._id.toString() === data.userId.toString()) {
              return {
                ...u,
                presenceStatus: data.presenceStatus,
                lastSeen: data.lastSeen,
                activeWorkspace: data.activeWorkspace
              };
            }
            return u;
          });
        });
      };

      socket.on("presence-update", handlePresenceUpdate);
      return () => {
        socket.off("presence-update", handlePresenceUpdate);
      };
    }
  }, [socket]);

  const getRelativeTime = (dateStr) => {
    if (!dateStr) return "Never";
    const date = new Date(dateStr);
    const diff = Date.now() - date.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full flex flex-col text-left">
      <div className="pb-3 border-b border-gray-150 dark:border-gray-850">
        <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Active Workspace Roster
        </h4>
        <p className="text-[10px] text-gray-500 font-bold">
          Live presence tracking of agents on console
        </p>
      </div>

      {loading && roster.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-xs font-bold text-gray-400 py-10">
          Loading roster...
        </div>
      ) : error ? (
        <div className="text-center p-4">
          <p className="text-xs font-bold text-red-500">{error}</p>
        </div>
      ) : (
        <div className="flex-grow overflow-y-auto max-h-[360px] scrollbar-thin mt-3 space-y-3.5 pr-1">
          {roster.map((agent) => {
            const isSelf = currentUserId && agent._id.toString() === currentUserId.toString();
            return (
              <div
                key={agent._id}
                className={`flex items-center gap-3 p-2.5 rounded-2xl border transition-colors ${
                  isSelf
                    ? "bg-indigo-500/[0.04] border-indigo-500/20"
                    : "border-transparent hover:bg-gray-50/50 dark:hover:bg-gray-850"
                }`}
              >
                {/* Avatar with dynamic Presence Badge */}
                <div className="relative shrink-0">
                  <div className="w-9 h-9 rounded-full bg-gray-150 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-black text-xs flex items-center justify-center uppercase overflow-hidden border border-gray-200/40">
                    {agent.profileImage ? (
                      <img src={agent.profileImage} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span>{agent.name?.charAt(0)}</span>
                    )}
                  </div>
                  <div className="absolute -bottom-1.5 -right-1.5">
                    <PresenceBadge status={agent.presenceStatus} size="sm" />
                  </div>
                </div>

                {/* Details */}
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black text-gray-900 dark:text-white truncate max-w-[130px]">
                      {agent.name} {isSelf && <span className="text-[9px] text-gray-400 font-bold">(you)</span>}
                    </span>
                    {agent.selectedTitle && (
                      <span className="text-[8px] font-black uppercase bg-violet-100 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 px-1 rounded">
                        {agent.selectedTitle}
                      </span>
                    )}
                  </div>

                  <p className="text-[9px] text-gray-400 font-bold mt-0.5 truncate">
                    {agent.presenceStatus === "online"
                      ? `Viewing: ${agent.activeWorkspace || "Dashboard"}`
                      : `Last seen: ${getRelativeTime(agent.lastSeen)}`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default memo(TeamPresencePanel);
