"use client";

import React, { useState, memo } from "react";

function MessageBubble({ message, currentUserId, onEdit, onDelete }) {
  const [showOptions, setShowOptions] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(message.message || "");

  const isSelf = currentUserId && message.sender?._id?.toString() === currentUserId.toString();
  const senderName = message.sender?.name || "System";
  const senderTitle = message.sender?.selectedTitle || "";
  const profileImage = message.sender?.profileImage;

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!editText.trim()) return;
    onEdit(message._id, editText);
    setIsEditing(false);
  };

  return (
    <div
      onMouseEnter={() => setShowOptions(true)}
      onMouseLeave={() => setShowOptions(false)}
      className={`flex items-start gap-2.5 max-w-[85%] group ${isSelf ? "ml-auto flex-row-reverse" : "mr-auto"}`}
    >
      {/* Avatar */}
      {!isSelf && (
        <div className="w-8 h-8 rounded-full bg-indigo-500 text-white font-black text-[11px] flex items-center justify-center uppercase overflow-hidden shrink-0 border border-gray-250/20">
          {profileImage ? (
            <img src={profileImage} alt="" className="w-full h-full object-cover" />
          ) : (
            <span>{senderName.charAt(0)}</span>
          )}
        </div>
      )}

      {/* Message Box */}
      <div className="flex flex-col space-y-1">
        {/* Name and time */}
        <div className={`flex items-center gap-1.5 text-[9px] font-bold text-gray-400 uppercase tracking-wide ${isSelf ? "justify-end" : ""}`}>
          <span>{isSelf ? "You" : senderName}</span>
          {senderTitle && (
            <span className="text-[7px] bg-violet-100 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 px-1 py-0.2 rounded font-black">
              {senderTitle}
            </span>
          )}
          <span>•</span>
          <span>
            {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>

        {/* Message body */}
        <div className={`rounded-2xl px-4 py-2.5 text-xs text-left relative ${
          isEditing 
            ? "bg-white dark:bg-gray-900 border border-gray-300"
            : isSelf
            ? "bg-indigo-600 text-white rounded-tr-none shadow-sm shadow-indigo-500/10 font-medium"
            : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-250 rounded-tl-none font-medium"
        }`}>
          {isEditing ? (
            <form onSubmit={handleUpdate} className="flex flex-col gap-2 min-w-[200px]">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 rounded-xl focus:outline-none text-gray-900 dark:text-white"
              />
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-2 py-1 text-[9px] font-black uppercase text-gray-400 hover:text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-2 py-1 text-[9px] font-black uppercase bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Save
                </button>
              </div>
            </form>
          ) : (
            <>
              <p className="leading-relaxed whitespace-pre-wrap">{message.message}</p>
              
              {/* Edited tag */}
              {message.editedAt && (
                <span className="text-[7px] opacity-60 block mt-1 text-right font-black italic">
                  (edited)
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {/* Edit/Delete Actions popup on hover */}
      {showOptions && isSelf && !isEditing && (
        <div className="self-center flex bg-white dark:bg-gray-800 border border-gray-250/50 dark:border-gray-700/50 shadow-sm rounded-xl p-1 shrink-0 animate-in fade-in duration-200">
          <button
            onClick={() => setIsEditing(true)}
            className="p-1 text-[10px] hover:bg-gray-50 dark:hover:bg-gray-755 rounded"
            title="Edit Message"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(message._id)}
            className="p-1 text-[10px] hover:bg-red-50 dark:hover:bg-red-955/20 text-red-600 dark:text-red-400 rounded"
            title="Delete Message"
          >
            🗑️
          </button>
        </div>
      )}
    </div>
  );
}

export default memo(MessageBubble);
