"use client";

import React, { useState, useEffect, memo } from "react";
import axios from "axios";

function AnnouncementCenter({ socket, currentUserId }) {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchAnnouncements = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.get("/api/announcements", { headers });
      if (response.data.success) {
        setAnnouncements(response.data.announcements || []);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load announcements.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  useEffect(() => {
    if (socket) {
      const handleNewAnnouncement = (ann) => {
        setAnnouncements((prev) => [ann, ...prev]);
      };

      const handleAnnouncementRead = (data) => {
        setAnnouncements((prev) =>
          prev.map((ann) => {
            if (ann._id.toString() === data.announcementId.toString()) {
              const updatedReadBy = [...ann.readBy];
              if (!updatedReadBy.includes(data.userId)) {
                updatedReadBy.push(data.userId);
              }
              return { ...ann, readBy: updatedReadBy };
            }
            return ann;
          })
        );
      };

      socket.on("new-announcement", handleNewAnnouncement);
      socket.on("announcement-read", handleAnnouncementRead);

      return () => {
        socket.off("new-announcement", handleNewAnnouncement);
        socket.off("announcement-read", handleAnnouncementRead);
      };
    }
  }, [socket]);

  const handleMarkAsRead = async (annId) => {
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.post(`/api/announcements/${annId}/read`, {}, { headers });
      if (response.data.success) {
        setAnnouncements((prev) =>
          prev.map((ann) => {
            if (ann._id === annId) {
              const updatedReadBy = [...ann.readBy];
              if (!updatedReadBy.includes(currentUserId)) {
                updatedReadBy.push(currentUserId);
              }
              return { ...ann, readBy: updatedReadBy };
            }
            return ann;
          })
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case "critical":
        return "border-red-500/35 bg-red-500/[0.03] text-red-700 dark:text-red-400 ring-2 ring-red-500/10 animate-pulse";
      case "high":
        return "border-amber-500/30 bg-amber-500/[0.02] text-amber-700 dark:text-amber-500";
      case "low":
        return "border-gray-200/50 bg-gray-50/50 text-gray-500 dark:border-gray-800 dark:bg-gray-950/20";
      default:
        return "border-blue-500/25 bg-blue-500/[0.01] text-blue-700 dark:text-blue-400";
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "critical":
        return "bg-red-500 text-white";
      case "high":
        return "bg-amber-500 text-white";
      case "low":
        return "bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400";
      default:
        return "bg-blue-500 text-white";
    }
  };

  return (
    <div className="w-full flex flex-col gap-4 text-left">
      <div>
        <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 dark:text-gray-550">
          Team Announcements & Broadcasts
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-bold mt-1">
          Keep track of operational rules, shift announcements, and priorities
        </p>
      </div>

      {loading && announcements.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 text-center animate-pulse shadow-sm h-32 flex items-center justify-center">
          <span className="text-xs font-black text-gray-400 uppercase tracking-widest">
            Loading announcements...
          </span>
        </div>
      ) : error ? (
        <div className="bg-red-50 dark:bg-red-955/20 border border-red-200 dark:border-red-900/30 rounded-3xl p-6 text-center">
          <p className="text-xs font-bold text-red-500">{error}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {announcements.map((ann) => {
            const isRead = currentUserId && ann.readBy?.includes(currentUserId);
            return (
              <div
                key={ann._id}
                className={`border rounded-3xl p-5 shadow-sm transition-all duration-300 relative ${getPriorityStyle(
                  ann.priority
                )}`}
              >
                {/* Header */}
                <div className="flex justify-between items-center gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-widest ${getPriorityBadge(
                      ann.priority
                    )}`}>
                      {ann.priority}
                    </span>
                    <span className="text-[9px] font-black uppercase bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded">
                      {ann.scope}
                    </span>
                  </div>

                  {!isRead && (
                    <button
                      onClick={() => handleMarkAsRead(ann._id)}
                      className="text-[9px] font-black uppercase text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/10 px-2.5 py-1 rounded-xl transition-all"
                    >
                      ✓ Dismiss Alert
                    </button>
                  )}

                  {isRead && (
                    <span className="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500">
                      ✓ Read
                    </span>
                  )}
                </div>

                {/* Content */}
                <h4 className="text-sm font-black tracking-tight text-gray-900 dark:text-white leading-tight">
                  {ann.title}
                </h4>
                <p className="text-xs text-gray-700 dark:text-gray-300 font-medium mt-2 leading-relaxed">
                  {ann.content}
                </p>

                {/* Metadata */}
                <p className="text-[9px] text-gray-400 dark:text-gray-500 font-bold mt-4 pt-3 border-t border-gray-150/40 dark:border-gray-850/40">
                  Broadcasted by {ann.createdBy?.name || "System"} on {new Date(ann.createdAt).toLocaleDateString()}
                </p>
              </div>
            );
          })}

          {announcements.length === 0 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-8 text-center shadow-sm">
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500">
                No active announcements for your scope at this time.
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default memo(AnnouncementCenter);
