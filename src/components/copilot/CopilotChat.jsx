"use client";

import React, { useState, useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";
import PromptLibrary from "./PromptLibrary";

const SUGGESTIONS = [
  { text: "Prioritize My Tasks", prompt: "How should I prioritize my remaining tasks today?" },
  { text: "Today's Focus", prompt: "What should be my target achievements and goals focus today?" },
  { text: "Show Risks", prompt: "Which tasks are at immediate risk of breaching their SLA deadline?" },
  { text: "How Can I Improve?", prompt: "Analyze my recent productivity grade and suggest weaknesses to fix." },
  { text: "Summarize My Work", prompt: "Give me a summary of tasks assigned to me this week." }
];

function CopilotChat({
  messages,
  onSendMessage,
  currentUserName,
  sending,
  activeSessionTitle
}) {
  const [inputValue, setInputValue] = useState("");
  const [showPromptLibrary, setShowPromptLibrary] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, sending]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!inputValue.trim() || sending) return;
    onSendMessage(inputValue.trim());
    setInputValue("");
  };

  const handleSelectPrompt = (promptText) => {
    setShowPromptLibrary(false);
    onSendMessage(promptText);
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl shadow-sm h-[580px] flex flex-col relative overflow-hidden text-left">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-150 dark:border-gray-850 flex items-center justify-between bg-white/50 dark:bg-gray-900/50 backdrop-blur-md z-10">
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-550">
            AI Assistant
          </h4>
          <span className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate block max-w-[250px]">
            {activeSessionTitle || "Chat Conversation"}
          </span>
        </div>

        {/* Prompt library toggle */}
        <button
          onClick={() => setShowPromptLibrary(!showPromptLibrary)}
          className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-all cursor-pointer ${
            showPromptLibrary
              ? "bg-indigo-600 border-indigo-600 text-white shadow-xs"
              : "bg-transparent border-gray-200 dark:border-gray-850 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/[0.04]"
          }`}
        >
          📖 Prompt Library
        </button>
      </div>

      {/* Main chat layout */}
      <div className="flex-1 relative flex overflow-hidden">
        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-thin flex flex-col">
          {messages.length === 0 ? (
            <div className="my-auto text-center max-w-sm mx-auto space-y-3">
              <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center mx-auto text-xl">
                🤖
              </div>
              <h5 className="text-xs font-extrabold text-gray-700 dark:text-gray-300">
                Your Operational AI Copilot
              </h5>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold leading-relaxed">
                Ask me to prioritize your tasks, analyze your score grade, draft customer communication templates, or schedule your shift focus.
              </p>
            </div>
          ) : (
            messages.map((msg, index) => (
              <ChatMessage key={index} message={msg} currentUserName={currentUserName} />
            ))
          )}

          {/* Typing Loading indicator */}
          {sending && <TypingIndicator />}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Slide-out Prompt Library */}
        {showPromptLibrary && (
          <div className="absolute inset-0 bg-black/10 dark:bg-black/35 z-20 flex justify-end animate-in fade-in duration-200">
            <div className="w-80 h-full border-l border-gray-200 dark:border-gray-800 animate-in slide-in-from-right duration-250">
              <div className="h-full relative">
                <PromptLibrary onSelectPrompt={handleSelectPrompt} />
                <button
                  onClick={() => setShowPromptLibrary(false)}
                  className="absolute top-4 right-4 h-6 w-6 rounded bg-gray-100 dark:bg-gray-800 text-gray-500 flex items-center justify-center text-[10px] font-bold cursor-pointer hover:bg-gray-200"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom inputs and suggestions */}
      <div className="p-4 border-t border-gray-150 dark:border-gray-850 bg-white/40 dark:bg-gray-900/40 backdrop-blur-md">
        {/* Suggestion capsules */}
        {messages.length === 0 && (
          <div className="flex gap-2 overflow-x-auto scrollbar-none pb-3.5">
            {SUGGESTIONS.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => onSendMessage(sug.prompt)}
                disabled={sending}
                className="px-3.5 py-2 text-[10px] font-bold bg-white dark:bg-gray-900 hover:bg-indigo-500/[0.04] dark:hover:bg-indigo-950/20 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-850 rounded-xl transition-all cursor-pointer whitespace-nowrap"
              >
                ⚡ {sug.text}
              </button>
            ))}
          </div>
        )}

        {/* Chat input box */}
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message or request to AI Copilot..."
            disabled={sending}
            className="flex-1 px-4 py-3 text-xs font-semibold border border-gray-200/80 dark:border-gray-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500 bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-all disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || sending}
            className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white rounded-2xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center shrink-0"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default CopilotChat;
