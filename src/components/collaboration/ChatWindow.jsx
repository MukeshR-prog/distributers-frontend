"use client";

import React, { useState, useEffect, useRef, memo, useCallback } from "react";
import axios from "axios";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

function ChatWindow({ channel, socket, currentUserId, currentUserName }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [typingUsers, setTypingUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const scrollRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const fetchMessages = async () => {
    if (!channel) return;
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.get(`/api/collaboration/messages/${channel._id}`, { headers });
      if (response.data.success) {
        setMessages(response.data.messages || []);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    if (socket && channel) {
      socket.emit("join-channel", { channelId: channel._id });
      return () => {
        socket.emit("leave-channel", { channelId: channel._id });
      };
    }
  }, [channel, socket]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typingUsers]);

  // Socket listener registration
  useEffect(() => {
    if (socket && channel) {
      const handleNewMessage = (msg) => {
        if (msg.channelId.toString() === channel._id.toString()) {
          setMessages((prev) => {
            const exists = prev.some((m) => m._id.toString() === msg._id.toString());
            if (exists) return prev;
            return [...prev, msg];
          });
        }
      };

      const handleMessageEdited = (msg) => {
        if (msg.channelId.toString() === channel._id.toString()) {
          setMessages((prev) => prev.map((m) => (m._id.toString() === msg._id.toString() ? msg : m)));
        }
      };

      const handleMessageDeleted = (data) => {
        if (data.channelId.toString() === channel._id.toString()) {
          setMessages((prev) => prev.filter((m) => m._id.toString() !== data.messageId.toString()));
        }
      };

      const handleTyping = (data) => {
        if (data.channelId.toString() === channel._id.toString() && data.userId.toString() !== currentUserId.toString()) {
          setTypingUsers((prev) => {
            if (prev.includes(data.userName)) return prev;
            return [...prev, data.userName];
          });
        }
      };

      const handleStopTyping = (data) => {
        if (data.channelId.toString() === channel._id.toString() && data.userId.toString() !== currentUserId.toString()) {
          // Re-fetch to find name / just re-sync typing list
          setTypingUsers((prev) => prev.filter((u) => u !== data.userName));
          // Alternatively, let's look up typing roster, since stop-typing only sends userId:
          // We'll reset typing list dynamically based on standard tracking
          // Let's refetch or map it simply. 
          fetchRosterTyping();
        }
      };

      // Helper to fetch roster typing or clear
      const fetchRosterTyping = () => {
        // Fallback simple clear
        setTypingUsers([]);
      };

      socket.on("new-message", handleNewMessage);
      socket.on("message-edited", handleMessageEdited);
      socket.on("message-deleted", handleMessageDeleted);
      socket.on("typing", handleTyping);
      socket.on("stop-typing", handleStopTyping);

      return () => {
        socket.off("new-message", handleNewMessage);
        socket.off("message-edited", handleMessageEdited);
        socket.off("message-deleted", handleMessageDeleted);
        socket.off("typing", handleTyping);
        socket.off("stop-typing", handleStopTyping);
      };
    }
  }, [socket, channel, currentUserId]);

  const handleInputChange = (e) => {
    setText(e.target.value);

    if (socket && channel) {
      socket.emit("typing", {
        channelId: channel._id,
        userId: currentUserId,
        userName: currentUserName
      });

      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit("stop-typing", {
          channelId: channel._id,
          userId: currentUserId,
          userName: currentUserName
        });
      }, 1500);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.post(
        "/api/collaboration/messages",
        { channelId: channel._id, message: text },
        { headers }
      );

      if (response.data.success) {
        setText("");
        if (socket && channel) {
          socket.emit("stop-typing", {
            channelId: channel._id,
            userId: currentUserId,
            userName: currentUserName
          });
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send message.");
    }
  };

  const handleEditMessage = async (messageId, updatedText) => {
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      await axios.patch(
        `/api/collaboration/messages/${messageId}`,
        { message: updatedText },
        { headers }
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to edit message.");
    }
  };

  const handleDeleteMessage = async (messageId) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      await axios.delete(`/api/collaboration/messages/${messageId}`, { headers });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete message.");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm h-full flex flex-col justify-between text-left">
      {/* Active Channel Header info */}
      <div className="pb-3 border-b border-gray-150 dark:border-gray-850 shrink-0">
        <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">
          #{channel.name}
        </h4>
        <p className="text-[10px] text-gray-500 font-bold">
          {channel.description || "Live chat channel."}
        </p>
      </div>

      {/* Messages area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto py-4 space-y-4 my-2 max-h-[360px] min-h-[260px] scrollbar-thin pr-1"
      >
        {loading && messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs font-bold text-gray-400">
            Loading chat messages...
          </div>
        ) : error ? (
          <div className="text-center text-red-500 text-xs font-bold">{error}</div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <MessageBubble
                key={msg._id}
                message={msg}
                currentUserId={currentUserId}
                onEdit={handleEditMessage}
                onDelete={handleDeleteMessage}
              />
            ))}
            
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <span className="text-2xl">👋</span>
                <h5 className="text-xs font-black text-gray-450 dark:text-gray-400 uppercase mt-2">
                  Say Hello!
                </h5>
                <p className="text-[10px] text-gray-400 mt-1 max-w-[200px]">
                  This is the start of the #{channel.name} channel.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Input container */}
      <div className="shrink-0 pt-2 border-t border-gray-150 dark:border-gray-850 flex flex-col">
        {/* Typing indicator inside window */}
        <TypingIndicator typingUsers={typingUsers} />

        <form onSubmit={handleSend} className="flex gap-2 mt-1">
          <input
            type="text"
            placeholder={`Message #${channel.name}...`}
            value={text}
            onChange={handleInputChange}
            className="flex-1 px-4 py-2.5 text-xs border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500/10 focus:border-green-500"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-2xl text-xs font-black uppercase disabled:opacity-50 transition-colors shrink-0"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default memo(ChatWindow);
