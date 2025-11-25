"use client";

import React, { useState } from "react";

const STANDARD_PERMISSIONS = [
  { value: "dashboard.read", label: "View Dashboards", group: "Dashboard" },
  { value: "agents.manage", label: "Manage Agents (Create, Delete, Edit)", group: "Agents" },
  { value: "distributions.manage", label: "Import & Balance Task Distributions", group: "Distributions" },
  { value: "automation.manage", label: "Configure SLA Rules & Automation Settings", group: "Automation" },
  { value: "reports.read", label: "Generate & Download Performance Reports", group: "Reports" },
  { value: "security.read", label: "Read Access Security Logs", group: "Security" },
  { value: "security.manage", label: "Modify Role Templates & User Credentials", group: "Security" }
];

export default function RoleManagement({ roles = [], onCreateRole, onUpdateRole, onDeleteRole }) {
  const [editingRole, setEditingRole] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form states for Create Role
  const [newName, setNewName] = useState("");
  const [newCode, setNewCode] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newPermissions, setNewPermissions] = useState([]);

  // Form states for Edit Role
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editPermissions, setEditPermissions] = useState([]);

  const handleOpenEdit = (role) => {
    setEditingRole(role);
    setEditName(role.name);
    setEditDesc(role.description);
    setEditPermissions(role.permissions.includes("*") ? STANDARD_PERMISSIONS.map(p => p.value) : [...role.permissions]);
  };

  const handleToggleNewPermission = (perm) => {
    setNewPermissions(prev =>
      prev.includes(perm) ? prev.filter(p => p !== perm) : [...prev, perm]
    );
  };

  const handleToggleEditPermission = (perm) => {
    setEditPermissions(prev =>
      prev.includes(perm) ? prev.filter(p => p !== perm) : [...prev, perm]
    );
  };

  const submitCreate = (e) => {
    e.preventDefault();
    if (!newName || !newCode) return;
    onCreateRole({
      name: newName,
      code: newCode,
      description: newDesc,
      permissions: newPermissions
    });
    // Reset form
    setNewName("");
    setNewCode("");
    setNewDesc("");
    setNewPermissions([]);
    setShowCreateModal(false);
  };

  const submitEdit = (e) => {
    e.preventDefault();
    if (!editingRole) return;
    // If it's a system role, check if code or description was modified, but permissions is the main thing
    onUpdateRole(editingRole._id, {
      name: editName,
      description: editDesc,
      permissions: editPermissions
    });
    setEditingRole(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">
            Authorization Role Management
          </h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
            Define permissions, inspect system credentials, and configure access templates.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm hover:shadow transition-all duration-200 cursor-pointer flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Create Template
        </button>
      </div>

      {/* Roles Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <div
            key={role._id}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 flex flex-col justify-between hover:border-gray-300 dark:hover:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h5 className="font-bold text-sm text-gray-900 dark:text-white truncate">
                  {role.name}
                </h5>
                <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded border ${
                  role.isSystem
                    ? "bg-purple-50 text-purple-700 dark:bg-purple-950/20 dark:text-purple-400 border-purple-100 dark:border-purple-900/30"
                    : "bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400 border-blue-100 dark:border-blue-900/30"
                }`}>
                  {role.isSystem ? "System" : "Custom"}
                </span>
              </div>

              <code className="text-xxs block bg-gray-50 dark:bg-gray-950 px-2 py-1 rounded text-gray-400 dark:text-gray-500 font-mono mb-3 w-fit">
                code: {role.code}
              </code>

              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 leading-relaxed mb-4 min-h-[40px]">
                {role.description || "No description provided."}
              </p>

              {/* Permissions list preview */}
              <div className="space-y-1 mb-6">
                <span className="text-[10px] font-black text-gray-400 dark:text-gray-550 block uppercase tracking-wider">
                  Granted Scope ({role.permissions.includes("*") ? "All" : role.permissions.length})
                </span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {role.permissions.includes("*") ? (
                    <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 rounded-md border border-emerald-100 dark:border-emerald-900/30">
                      Full Permissions (*)
                    </span>
                  ) : role.permissions.length > 0 ? (
                    role.permissions.map((p) => (
                      <span
                        key={p}
                        className="px-1.5 py-0.5 text-[10px] font-semibold bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md border border-gray-150 dark:border-gray-800"
                      >
                        {p}
                      </span>
                    ))
                  ) : (
                    <span className="text-xxs text-gray-400 italic font-semibold">
                      No permissions granted.
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-gray-100 dark:border-gray-800">
              <button
                onClick={() => handleOpenEdit(role)}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 bg-blue-50 dark:bg-blue-950/20 px-3 py-1.5 rounded-lg transition-colors border border-transparent hover:border-blue-100 dark:hover:border-blue-900/30 cursor-pointer"
              >
                Configure
              </button>
              {!role.isSystem && (
                <button
                  onClick={() => onDeleteRole(role._id)}
                  className="text-xs font-bold text-red-650 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 bg-red-50 dark:bg-red-950/20 px-3 py-1.5 rounded-lg transition-colors border border-transparent hover:border-red-100 dark:hover:border-red-900/30 cursor-pointer"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <form
            onSubmit={submitCreate}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-200"
          >
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/40 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                Create Custom Role Template
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[480px] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Role Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Compliance Manager"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="px-3 py-2 text-xs border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-950 dark:text-white font-semibold"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Role Unique Code</label>
                  <input
                    type="text"
                    placeholder="e.g. compliance_mgr"
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    className="px-3 py-2 text-xs border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-950 dark:text-white font-semibold"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
                <textarea
                  placeholder="Describe the operational responsibilities of this template..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="px-3 py-2 text-xs border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-950 dark:text-white font-semibold h-16 resize-none"
                />
              </div>

              {/* Scope/Permissions Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase block">Assign Scope Permissions</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1.5">
                  {STANDARD_PERMISSIONS.map((perm) => {
                    const isChecked = newPermissions.includes(perm.value);
                    return (
                      <div
                        key={perm.value}
                        onClick={() => handleToggleNewPermission(perm.value)}
                        className={`p-3 border rounded-xl flex items-start gap-2.5 cursor-pointer transition-all duration-150 ${
                          isChecked
                            ? "border-blue-500 bg-blue-50/20 dark:bg-blue-950/10"
                            : "border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-950 hover:border-gray-300 dark:hover:border-gray-750"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}} // Handled by outer container click
                          className="mt-0.5 w-3.5 h-3.5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                        />
                        <div className="min-w-0">
                          <span className="block text-xs font-bold text-gray-900 dark:text-white leading-tight">
                            {perm.label}
                          </span>
                          <span className="block text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                            Scope: {perm.value} ({perm.group})
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/40 border-t border-gray-200 dark:border-gray-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 bg-gray-250 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold text-xs rounded-xl transition-all duration-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-650 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm cursor-pointer"
              >
                Create Role
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Modal */}
      {editingRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <form
            onSubmit={submitEdit}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-200"
          >
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/40 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                Modify Role Template: {editingRole.name}
              </h3>
              <button
                type="button"
                onClick={() => setEditingRole(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[480px] overflow-y-auto">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Role Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="px-3 py-2 text-xs border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-950 dark:text-white font-semibold"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
                <textarea
                  placeholder="Describe role responsibilities..."
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  className="px-3 py-2 text-xs border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-950 dark:text-white font-semibold h-16 resize-none"
                />
              </div>

              {/* Scope/Permissions Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase block">Assign Scope Permissions</label>
                {editingRole.code === "super_admin" ? (
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-450 rounded-xl text-xs font-bold leading-relaxed">
                    ⚙️ Super Admin role maintains full wildcard permissions (`*`). Individual scopes cannot be toggled.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1.5">
                    {STANDARD_PERMISSIONS.map((perm) => {
                      const isChecked = editPermissions.includes(perm.value);
                      return (
                        <div
                          key={perm.value}
                          onClick={() => handleToggleEditPermission(perm.value)}
                          className={`p-3 border rounded-xl flex items-start gap-2.5 cursor-pointer transition-all duration-150 ${
                            isChecked
                              ? "border-blue-500 bg-blue-50/20 dark:bg-blue-950/10"
                              : "border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-950 hover:border-gray-300 dark:hover:border-gray-755"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}} // Handled by outer container click
                            className="mt-0.5 w-3.5 h-3.5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                          />
                          <div className="min-w-0">
                            <span className="block text-xs font-bold text-gray-900 dark:text-white leading-tight">
                              {perm.label}
                            </span>
                            <span className="block text-[10px] text-gray-400 dark:text-gray-550 mt-0.5">
                              Scope: {perm.value} ({perm.group})
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/40 border-t border-gray-200 dark:border-gray-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingRole(null)}
                className="px-4 py-2 bg-gray-250 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold text-xs rounded-xl transition-all duration-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-650 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
