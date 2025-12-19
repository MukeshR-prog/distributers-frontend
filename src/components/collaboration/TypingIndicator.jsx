"use client";

import React, { memo } from "react";

function TypingIndicator({ typingUsers = [] }) {
  if (typingUsers.length === 0) return null;

  const getLabel = () => {
    if (typingUsers.length === 1) {
      return <span><strong>{typingUsers[0]}</strong> is typing</span>;
    }
    if (typingUsers.length === 2) {
      return <span><strong>{typingUsers[0]}</strong> and <strong>{typingUsers[1]}</strong> are typing</span>;
    }
    return <span>Several people are typing</span>;
  };

  return (
    <div className="flex items-center gap-2 px-4 py-2 text-[10px] text-gray-400 dark:text-gray-500 font-bold self-start animate-pulse">
      {/* Small pulsing dots */}
      <div className="flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-600 animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-600 animate-bounce" style={{ animationDelay: '150ms' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-600 animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
      <span>{getLabel()}...</span>
    </div>
  );
}

export default memo(TypingIndicator);
