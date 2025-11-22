"use client";

import React, { useState } from "react";

export default function TeamManagement({ teams, agents, onCreateTeam, onUpdateTeam, onDeleteTeam }) {
  const [showForm, setShowForm] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("General Operations");
  const [members, setMembers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !department.trim()) return;

    if (editingTeam) {
      onUpdateTeam(editingTeam._id, { name, department, members });
    } else {
      onCreateTeam({ name, department, members });
    }

    handleCloseForm();
  };

  const handleEditClick = (team) => {
    setEditingTeam(team);
    setName(team.name);
    setDepartment(team.department);
    setMembers(team.members?.map(m => m._id) || []);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTeam(null);
    setName("");
    setDepartment("General Operations");
    setMembers([]);
  };

  const handleMemberToggle = (agentId) => {
    setMembers(prev => {
      if (prev.includes(agentId)) {
        return prev.filter(id => id !== agentId);
      } else {
        return [...prev, agentId];
      }
    });
  };

  const list = teams || [];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
        <div>
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
            Team Management
          </h2>
          <p className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase tracking-widest mt-0.5">
            Audit team sizes, allocations, utilization indices, and performance scores
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-indigo-650 hover:bg-indigo-700 text-white rounded-xl font-extrabold text-xxs transition-all uppercase tracking-wider shadow-sm self-start cursor-pointer"
        >
          Create New Team
        </button>
      </div>

      {showForm && (
        <div className="bg-gray-50/40 dark:bg-gray-950/10 border border-gray-150 dark:border-gray-850 rounded-xl p-5 mb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">
              {editingTeam ? "Edit Team Unit" : "Register Team Unit"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase block">Team Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Team Alpha"
                  className="w-full text-xs font-semibold bg-white dark:bg-gray-900 border border-gray-250 dark:border-gray-800 text-gray-850 dark:text-gray-150 p-2.5 rounded-xl outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase block">Department</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="e.g. General Operations"
                  className="w-full text-xs font-semibold bg-white dark:bg-gray-900 border border-gray-250 dark:border-gray-800 text-gray-850 dark:text-gray-150 p-2.5 rounded-xl outline-none"
                />
              </div>
            </div>

            {/* Agent Checkbox list */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase block">Assign Active Agents</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 max-h-[150px] overflow-y-auto border border-gray-200 dark:border-gray-800/80 rounded-xl p-3.5 bg-white dark:bg-gray-900 custom-scrollbar">
                {agents.map((ag) => (
                  <label key={ag._id} className="flex items-center gap-2 text-xxs font-bold text-gray-650 dark:text-gray-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={members.includes(ag._id)}
                      onChange={() => handleMemberToggle(ag._id)}
                      className="rounded border-gray-300 text-indigo-650 focus:ring-indigo-650"
                    />
                    {ag.name}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleCloseForm}
                className="px-4 py-2 bg-gray-150 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-250 rounded-xl font-bold text-xxs uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-extrabold text-xxs uppercase tracking-wider shadow-sm"
              >
                {editingTeam ? "Update Team" : "Save Team"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Teams list table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800 text-[10px] font-black uppercase text-gray-450 dark:text-gray-500 tracking-wider">
              <th className="pb-3 pr-4">Team Name</th>
              <th className="pb-3 px-4">Department</th>
              <th className="pb-3 px-4">Active Staff</th>
              <th className="pb-3 px-4">Capacity Score</th>
              <th className="pb-3 px-4">Utilization</th>
              <th className="pb-3 px-4">Performance Score</th>
              <th className="pb-3 pl-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 font-semibold text-gray-800 dark:text-gray-150">
            {list.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-6 text-center text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest">
                  No active teams configured
                </td>
              </tr>
            ) : (
              list.map((team) => (
                <tr key={team._id} className="hover:bg-gray-50/20 dark:hover:bg-gray-850/10">
                  <td className="py-3.5 pr-4 font-black text-gray-900 dark:text-white">
                    {team.name}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-gray-400 dark:text-gray-500 uppercase">
                    {team.department}
                  </td>
                  <td className="py-3.5 px-4">
                    {team.members?.length || 0} agents
                  </td>
                  <td className="py-3.5 px-4">
                    {team.capacity} tasks max
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded border text-[9px] font-black uppercase ${
                      team.utilizationRate > 85
                        ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
                        : team.utilizationRate < 50
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                        : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                    }`}>
                      {team.utilizationRate}%
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    {team.performanceScore}%
                  </td>
                  <td className="py-3.5 pl-4 text-right space-x-2">
                    <button
                      onClick={() => handleEditClick(team)}
                      className="text-indigo-650 hover:text-indigo-700 text-xxs font-extrabold uppercase tracking-wider"
                    >
                      Edit
                    </button>
                    {onDeleteTeam && (
                      <button
                        onClick={() => onDeleteTeam(team._id)}
                        className="text-rose-650 hover:text-rose-700 text-xxs font-extrabold uppercase tracking-wider"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
