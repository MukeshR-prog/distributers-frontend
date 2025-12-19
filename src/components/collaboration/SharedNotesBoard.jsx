"use client";

import React, { memo } from "react";

function SharedNotesBoard({ notes = [], onSelect }) {
  const getCategoryColor = (cat) => {
    const c = (cat || "").toLowerCase();
    if (c.includes("sla") || c.includes("rule")) return "bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400 border-red-200/30";
    if (c.includes("system") || c.includes("guide")) return "bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 border-blue-200/30";
    if (c.includes("faq")) return "bg-purple-50 text-purple-600 dark:bg-purple-950/20 dark:text-purple-400 border-purple-200/30";
    return "bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-300 border-gray-200/30";
  };

  return (
    <div className="w-full flex flex-col gap-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((note) => (
          <div
            key={note._id}
            onClick={() => onSelect && onSelect(note)}
            className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-5 shadow-sm hover:shadow-md hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full min-h-[160px] group relative"
          >
            <div>
              {/* Category tag */}
              <div className="flex justify-between items-center gap-2 mb-3">
                <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-widest border ${getCategoryColor(note.category)}`}>
                  {note.category}
                </span>
                <span className="text-[9px] text-gray-400 font-bold group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                  Read article →
                </span>
              </div>

              {/* Title & snippet */}
              <h4 className="text-sm font-black tracking-tight text-gray-900 dark:text-white leading-tight">
                {note.title}
              </h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 font-bold mt-1.5 line-clamp-3 leading-snug">
                {note.content}
              </p>
            </div>

            {/* Footer tags & credits */}
            <div className="mt-5 pt-3 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center text-[9px] font-black uppercase text-gray-400">
              <span className="truncate max-w-[120px]">By {note.createdBy?.name || "System"}</span>
              <div className="flex gap-1 overflow-hidden">
                {note.tags?.slice(0, 2).map((t, idx) => (
                  <span
                    key={idx}
                    className="bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-1.5 py-0.5 rounded text-[8px]"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {notes.length === 0 && (
          <div className="col-span-full bg-white dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-8 text-center shadow-sm flex flex-col items-center justify-center">
            <span className="text-2xl">📓</span>
            <h5 className="text-xs font-black text-gray-450 dark:text-gray-400 uppercase mt-2">
              No Articles Added
            </h5>
            <p className="text-[10px] text-gray-400 mt-1">
              Add your first shared guide using the Knowledge Base search index.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(SharedNotesBoard);
