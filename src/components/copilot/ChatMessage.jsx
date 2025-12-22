"use client";

import React, { useState } from "react";

function ChatMessage({ message, currentUserName }) {
  const { role, content, timestamp } = message;
  const isAssistant = role === "assistant";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const formattedTime = timestamp
    ? new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className={`flex w-full flex-col gap-1.5 ${isAssistant ? "items-start" : "items-end"}`}>
      {/* Sender name / Role */}
      <div className="flex items-center gap-1.5 px-2">
        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-550">
          {isAssistant ? "AI Copilot" : currentUserName || "Agent"}
        </span>
        <span className="text-[9px] text-gray-400 dark:text-gray-600 font-semibold">
          {formattedTime}
        </span>
      </div>

      {/* Bubble container */}
      <div className="max-w-[85%] relative group">
        <div
          className={`px-4 py-3 rounded-2xl text-xs font-semibold leading-relaxed border shadow-sm transition-all duration-200 ${
            isAssistant
              ? "bg-white/80 dark:bg-gray-900/80 text-gray-800 dark:text-gray-200 border-gray-200/50 dark:border-gray-850/50 rounded-tl-sm backdrop-blur-md"
              : "bg-indigo-600 border-indigo-600 text-white rounded-tr-sm"
          }`}
        >
          {/* Formatted message content */}
          <div className="whitespace-pre-wrap break-words">
            {content}
          </div>
        </div>

        {/* Copy button for Assistant Messages */}
        {isAssistant && (
          <button
            onClick={handleCopy}
            title="Copy message contents"
            className="absolute -right-8 top-2 p-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 opacity-0 group-hover:opacity-100 transition-all border border-gray-200/30 cursor-pointer shadow-xs"
          >
            {copied ? (
              <svg className="w-3.5 h-3.5 text-green-500 animate-in zoom-in-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m-5 4h6m-6 4h6m-6 4h5" />
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export default ChatMessage;
