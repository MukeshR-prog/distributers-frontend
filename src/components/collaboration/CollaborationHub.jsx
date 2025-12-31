"use client";

import React, { useState, useEffect, memo } from "react";
import apiClient from "../../lib/apiClient";
import { normalizeChannels } from "../../lib/apiContracts";
import ChatWindow from "./ChatWindow";
import AnnouncementCenter from "./AnnouncementCenter";
import KnowledgeBase from "./KnowledgeBase";
import TeamPresencePanel from "./TeamPresencePanel";
import Icon from "../common/Icons";

function CollaborationHub({ socket, currentUserId, currentUserName }) {
  const [activeSection, setActiveSection] = useState("chat"); // 'chat' | 'announcements' | 'knowledge' | 'presence'
  const [channels, setChannels] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchChannels = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await apiClient.get("/api/collaboration/channels");
      if (response.data.success) {
        const list = normalizeChannels(response.data);
        setChannels(list);
        if (list.length > 0 && !selectedChannel) {
          setSelectedChannel(list[0]);
        }
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load channels.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeSection === "chat") {
      fetchChannels();
    }
  }, [activeSection]);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-4 gap-6 items-start text-left">
      {/* Side menu control options */}
      <div className="lg:col-span-1 flex flex-col gap-4 bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm">
        <div className="pb-3 border-b border-gray-150 dark:border-gray-850">
          <h3 className="text-xs font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest pl-1">
            Collaboration Centre
          </h3>
        </div>

        {/* Menu selections */}
        <div className="flex flex-col gap-1.5 mt-2">
          {[
            { id: "chat", title: "Group Team Chat", icon: "collaboration" },
            { id: "announcements", title: "Team Announcements", icon: "announcements" },
            { id: "knowledge", title: "Knowledge SOPs", icon: "knowledge" },
            { id: "presence", title: "Presence Roster", icon: "presence" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full py-2.5 px-4 text-xs font-black uppercase tracking-wider rounded-2xl text-left border flex items-center gap-2.5 transition-all duration-200 cursor-pointer ${
                activeSection === item.id
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                  : "bg-transparent border-transparent text-gray-550 hover:bg-gray-50/50 dark:hover:bg-gray-850 dark:text-gray-400"
              }`}
            >
              <Icon name={item.icon} className="w-5 h-5 shrink-0" />
              <span className="truncate">{item.title}</span>
            </button>
          ))}
        </div>

        {/* Channels sub-list when chat is active */}
        {activeSection === "chat" && (
          <div className="mt-4 pt-4 border-t border-gray-150 dark:border-gray-850">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 pl-1 mb-2">
              Select Channel
            </h4>
            <div className="space-y-1">
              {loading && channels.length === 0 ? (
                <span className="text-[10px] text-gray-400 pl-1">Loading channels...</span>
              ) : (
                channels.map((chan) => (
                  <button
                    key={chan.id}
                    onClick={() => setSelectedChannel(chan)}
                    className={`w-full py-2 px-3.5 text-xs font-extrabold rounded-xl text-left truncate flex items-center gap-1.5 transition-all duration-150 ${
                      selectedChannel?.id === chan.id
                        ? "bg-gray-100 dark:bg-gray-800 text-indigo-600 dark:text-indigo-400"
                        : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                    }`}
                  >
                    <span>#</span>
                    <span className="truncate">{chan.name}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Main active window workspace */}
      <div className="lg:col-span-3 h-full">
        {activeSection === "chat" && selectedChannel && (
          <ChatWindow
            channel={selectedChannel}
            socket={socket}
            currentUserId={currentUserId}
            currentUserName={currentUserName}
          />
        )}

        {activeSection === "chat" && !selectedChannel && !loading && (
          <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-8 text-center shadow-sm">
            <span className="text-xs font-bold text-gray-450">No chat channels configured.</span>
          </div>
        )}

        {activeSection === "announcements" && (
          <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-6 shadow-sm">
            <AnnouncementCenter socket={socket} currentUserId={currentUserId} />
          </div>
        )}

        {activeSection === "knowledge" && (
          <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-6 shadow-sm">
            <KnowledgeBase />
          </div>
        )}

        {activeSection === "presence" && (
          <TeamPresencePanel socket={socket} currentUserId={currentUserId} />
        )}
      </div>
    </div>
  );
}

export default memo(CollaborationHub);
