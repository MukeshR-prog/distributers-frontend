"use client";

import React, { useState, useEffect, memo } from "react";
import axios from "axios";
import SharedNotesBoard from "./SharedNotesBoard";

function KnowledgeBase() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Search & Filter state
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  // Views & Edits state
  const [activeNote, setActiveNote] = useState(null); // Selected note object for detail view
  const [isCreating, setIsCreating] = useState(false); // Form view state
  const [isEditing, setIsEditing] = useState(false);
  
  // Form values
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("SLA Guidelines");
  const [tagsInput, setTagsInput] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);

  const fetchNotes = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const params = {};
      if (search) params.search = search;
      if (selectedCategory) params.category = selectedCategory;
      if (selectedTag) params.tag = selectedTag;

      const response = await axios.get("/api/knowledge", { headers, params });
      if (response.data.success) {
        setNotes(response.data.notes || []);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch knowledge base articles.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [search, selectedCategory, selectedTag]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !category.trim()) return;

    setSubmitLoading(true);
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const parsedTags = tagsInput
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter((t) => t.length > 0);

      const payload = { title, content, category, tags: parsedTags };

      if (isEditing && activeNote) {
        const res = await axios.put(`/api/knowledge/${activeNote._id}`, payload, { headers });
        if (res.data.success) {
          setActiveNote(res.data.note);
          setIsEditing(false);
        }
      } else {
        await axios.post("/api/knowledge", payload, { headers });
        setIsCreating(false);
      }

      // Reset form
      setTitle("");
      setContent("");
      setCategory("SLA Guidelines");
      setTagsInput("");

      fetchNotes();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save article.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEditClick = () => {
    if (!activeNote) return;
    setTitle(activeNote.title);
    setContent(activeNote.content);
    setCategory(activeNote.category);
    setTagsInput(activeNote.tags?.join(", ") || "");
    setIsEditing(true);
    setIsCreating(false);
  };

  const handleDeleteClick = async () => {
    if (!activeNote) return;
    if (!window.confirm("Are you sure you want to delete this article?")) return;

    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const res = await axios.delete(`/api/knowledge/${activeNote._id}`, { headers });
      if (res.data.success) {
        setActiveNote(null);
        fetchNotes();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete article.");
    }
  };

  const categories = ["SLA Guidelines", "System Guides", "General FAQs", "Resolution Tips"];

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      {/* Sub-Header / Toggle Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-150 dark:border-gray-850 pb-4 shrink-0">
        <div>
          <h2 className="text-base font-black text-gray-900 dark:text-white uppercase tracking-wider">
            Workspace Wiki & Knowledge Base
          </h2>
          <p className="text-xs text-gray-400 dark:text-gray-550 font-bold">
            Read team resolution guidelines, search SOP procedures, or author shared guides
          </p>
        </div>

        <div className="flex gap-2">
          {!isCreating && !activeNote && (
            <button
              onClick={() => {
                setIsCreating(true);
                setIsEditing(false);
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-black uppercase shadow-sm transition-colors cursor-pointer"
            >
              + Create Guide
            </button>
          )}

          {(isCreating || activeNote) && (
            <button
              onClick={() => {
                setIsCreating(false);
                setIsEditing(false);
                setActiveNote(null);
                fetchNotes();
              }}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-750 rounded-2xl text-xs font-black uppercase transition-colors cursor-pointer"
            >
              ← Back to Board
            </button>
          )}
        </div>
      </div>

      {/* Main Container Area */}
      {isCreating || isEditing ? (
        /* Create / Edit Form Layout */
        <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-6 shadow-sm max-w-2xl">
          <h3 className="text-sm font-black uppercase text-gray-900 dark:text-white mb-4">
            {isEditing ? "Edit Shared Guide" : "Create New Shared Guide"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-black uppercase text-gray-400 block mb-1.5">Title</label>
              <input
                type="text"
                placeholder="e.g. SLA Priority Escalation SOP"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-2.5 text-xs border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500/10 focus:border-green-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 block mb-1.5">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500/10 cursor-pointer"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 block mb-1.5">Tags (Comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. sla, escalation, critical"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500/10 focus:border-green-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase text-gray-400 block mb-1.5">Content</label>
              <textarea
                placeholder="Write the guide instructions clearly..."
                rows="8"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                className="w-full px-4 py-2.5 text-xs border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500/10 focus:border-green-500 font-sans leading-relaxed"
              />
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsCreating(false);
                  setIsEditing(false);
                  fetchNotes();
                }}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-2xl text-xs font-black uppercase hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitLoading}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-2xl text-xs font-black uppercase disabled:opacity-50"
              >
                {submitLoading ? "Saving..." : "Save Guide"}
              </button>
            </div>
          </form>
        </div>
      ) : activeNote ? (
        /* Article Details Layout */
        <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-6 shadow-sm max-w-3xl">
          <div className="flex justify-between items-start gap-4">
            <div>
              <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-widest border border-indigo-200 dark:border-indigo-900 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400">
                {activeNote.category}
              </span>
              <h3 className="text-xl font-black text-gray-900 dark:text-white mt-2 leading-tight">
                {activeNote.title}
              </h3>
              <p className="text-[10px] text-gray-400 font-bold mt-1">
                Authored by {activeNote.createdBy?.name || "System"} • Last Updated: {new Date(activeNote.updatedAt).toLocaleDateString(undefined, { dateStyle: "long" })}
              </p>
            </div>

            {/* Edit / Delete triggers if author matches user or simply allowed */}
            <div className="flex gap-1.5">
              <button
                onClick={handleEditClick}
                className="p-1.5 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
                title="Edit Article"
              >
                ✏️
              </button>
              <button
                onClick={handleDeleteClick}
                className="p-1.5 border border-red-200 dark:border-red-900/30 rounded-xl hover:bg-red-50 dark:hover:bg-red-955/20 text-red-600 dark:text-red-400"
                title="Delete Article"
              >
                🗑️
              </button>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-150 dark:border-gray-850">
            <p className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-line text-left">
              {activeNote.content}
            </p>
          </div>

          {activeNote.tags?.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-gray-100 dark:border-gray-850">
              {activeNote.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-450 border border-gray-200/20"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Board Browser Index View */
        <div className="space-y-6">
          {/* Filtering Header Bar */}
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles by title or content..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500"
                />
                <span className="absolute left-3.5 top-3 text-gray-400">🔍</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("")}
                className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase border tracking-wider transition-all duration-200 ${
                  selectedCategory === ""
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                    : "bg-gray-100 dark:bg-gray-800 border-gray-200/50 dark:border-gray-700/50 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-750"
                }`}
              >
                All categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase border tracking-wider transition-all duration-200 ${
                    selectedCategory === cat
                      ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                      : "bg-gray-100 dark:bg-gray-800 border-gray-200/50 dark:border-gray-700/50 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-750"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-40"
                />
              ))}
            </div>
          ) : (
            <SharedNotesBoard notes={notes} onSelect={setActiveNote} />
          )}
        </div>
      )}
    </div>
  );
}

export default memo(KnowledgeBase);
