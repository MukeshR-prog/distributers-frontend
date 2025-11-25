"use client";

import React, { useState } from "react";

export default function AccessReviewPanel({ users = [], roles = [], onUpdateUserAccess }) {
  const [successMsg, setSuccessMsg] = useState("");

  const handleRoleChange = async (userId, newCode) => {
    try {
      await onUpdateUserAccess(userId, { roleTemplate: newCode });
      setSuccessMsg(`User role template successfully reassigned to ${newCode}.`);
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleActiveStatus = async (userId, currentActive) => {
    const nextStatus = !currentActive;
    if (!window.confirm(`Are you sure you want to ${nextStatus ? 'reactivate' : 'suspend'} this user's account?`)) return;
    try {
      await onUpdateUserAccess(userId, { isActive: nextStatus });
      setSuccessMsg(`User account successfully ${nextStatus ? 'reactivated' : 'suspended'}.`);
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveAccess = async (userId, email) => {
    try {
      // Simulate/trigger approval which records security audit log event
      await onUpdateUserAccess(userId, { reviewed: true });
      setSuccessMsg(`Access review successfully certified for user: ${email}.`);
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">
            Access Review & Identity Governance
          </h4>
          <p className="text-xs text-gray-550 dark:text-gray-400 font-semibold">
            Inspect managed identities, reassign security role templates, and suspend inactive credentials.
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-xl transition-all duration-200">
          ✓ {successMsg}
        </div>
      )}

      {/* Access Review Table */}
      <div className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden bg-white dark:bg-gray-900 shadow-sm">
        <div className="overflow-x-auto max-h-[550px] relative">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 border-collapse">
            <thead className="bg-gray-50 dark:bg-gray-800/30 sticky top-0 z-10 backdrop-blur-sm bg-gray-50/90 dark:bg-gray-800/90">
              <tr>
                <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 dark:text-gray-450 uppercase tracking-wider">
                  Governed Identity
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 dark:text-gray-455 uppercase tracking-wider">
                  Assigned Security Role
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 dark:text-gray-450 uppercase tracking-wider">
                  Last Login Date
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 dark:text-gray-455 uppercase tracking-wider">
                  Access Status
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 dark:text-gray-450 uppercase tracking-wider">
                  Governance Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800/50 text-xs font-semibold text-gray-900 dark:text-gray-250">
              {users.length > 0 ? (
                users.map((user) => {
                  const initials = user.name
                    ? user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
                    : "U";

                  return (
                    <tr
                      key={user._id}
                      className="hover:bg-gray-50/40 dark:hover:bg-gray-800/20 transition-colors"
                    >
                      {/* Name & Email Identity */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center flex-shrink-0">
                            {initials}
                          </div>
                          <div className="min-w-0">
                            <span className="block font-bold text-gray-900 dark:text-white truncate">
                              {user.name}
                            </span>
                            <span className="block text-[10px] text-gray-400 dark:text-gray-500 truncate mt-0.5">
                              {user.email}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Dropdown Select Role Template */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <select
                          value={user.roleTemplate || "agent"}
                          onChange={(e) => handleRoleChange(user._id, e.target.value)}
                          className="text-xs font-bold border border-gray-200 dark:border-gray-800 rounded-lg px-2 py-1.5 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                        >
                          {roles.map((role) => (
                            <option key={role.code} value={role.code}>
                              {role.name}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Last Login Time */}
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                        {user.lastLogin ? (
                          new Date(user.lastLogin).toLocaleString()
                        ) : (
                          <span className="text-gray-400 italic">Never Logged In</span>
                        )}
                      </td>

                      {/* Access Status Badge */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-md border ${
                          user.isActive
                            ? "bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400 border-green-100 dark:border-green-900/30"
                            : "bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border-red-100 dark:border-red-900/30"
                        }`}>
                          {user.isActive ? "Active" : "Suspended"}
                        </span>
                      </td>

                      {/* Toggles & Certification Approval Action */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleApproveAccess(user._id, user.email)}
                            className="text-xxs font-black text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1.5 rounded-lg border border-transparent hover:border-emerald-100 dark:hover:border-emerald-900/30 transition-all duration-200 cursor-pointer"
                          >
                            Approve Access
                          </button>
                          <button
                            onClick={() => handleToggleActiveStatus(user._id, user.isActive)}
                            className={`text-xxs font-black px-2.5 py-1.5 rounded-lg border border-transparent transition-all duration-200 cursor-pointer ${
                              user.isActive
                                ? "text-red-650 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 bg-red-50 dark:bg-red-950/20 hover:border-red-100 dark:hover:border-red-900/30"
                                : "text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 bg-blue-50 dark:bg-blue-950/20 hover:border-blue-100 dark:hover:border-blue-900/30"
                            }`}
                          >
                            {user.isActive ? "Suspend" : "Activate"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-400 italic">
                    No users registered in the system database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
