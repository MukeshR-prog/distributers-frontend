"use client";

import React from "react";

function TypingIndicator() {
  return (
    <div className="flex w-full flex-col gap-1 items-start">
      <div className="px-2">
        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-550">
          AI Copilot
        </span>
      </div>
      <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-850/50 px-4 py-3 rounded-2xl rounded-tl-sm backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-1.5 py-1">
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></span>
        </div>
      </div>
    </div>
  );
}

export default TypingIndicator;
