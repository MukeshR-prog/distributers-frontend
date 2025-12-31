"use client";

import React, { useState, useEffect } from "react";
import { workspaceRegistry } from "../../config/workspaceRegistry";
import ThemeToggle from "./ThemeToggle";
import Icon from "./Icons";

export default function DashboardSidebar({ activeWorkspace, setActiveWorkspace, userRole, user, onLogout }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Group workspaces by category
  const filteredWorkspaces = workspaceRegistry.filter((item) =>
    item.roles.includes(userRole)
  );

  // Group categories
  const categories = Array.from(
    new Set(filteredWorkspaces.map((item) => item.category))
  );

  // Handle auto-collapse on smaller desktop screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && window.innerWidth < 1280) {
        setIsCollapsed(true);
      } else if (window.innerWidth >= 1280) {
        setIsCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // run on mount

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Mobile Menu Trigger Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2">
          <Icon name="brand" className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span className="font-extrabold text-sm tracking-wider uppercase text-gray-900 dark:text-white">
            Distributer
          </span>
        </div>
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 cursor-pointer flex items-center justify-center"
        >
          <Icon name={isMobileOpen ? "close" : "menu"} className="w-6 h-6" />
        </button>
      </div>

      {/* Backdrop for mobile */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/55 backdrop-blur-sm z-40 transition-opacity"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-16 lg:top-0 bottom-0 left-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col z-45 transition-all duration-300 ${
          isMobileOpen ? "translate-x-0 w-64" : "-translate-x-full lg:translate-x-0"
        } ${isCollapsed ? "lg:w-20" : "lg:w-64"}`}
      >
        {/* Brand / Logo section (Desktop only) */}
        <div className="hidden lg:flex items-center justify-between h-20 px-6 border-b border-gray-100 dark:border-gray-800">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <Icon name="flash" className="w-6 h-6 text-indigo-650 dark:text-indigo-400 shrink-0" />
              <span className="font-black text-sm tracking-wider uppercase text-indigo-650 dark:text-indigo-400">
                DISTRIBUTER
              </span>
            </div>
          )}
          {isCollapsed && (
            <Icon name="flash" className="w-6 h-6 mx-auto text-indigo-650 dark:text-indigo-400 shrink-0" />
          )}
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:block p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-450 hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-300 transition-all duration-200 cursor-pointer font-bold flex items-center justify-center"
          >
            <Icon name={isCollapsed ? "chevron-right" : "chevron-left"} className="w-4 h-4" />
          </button>
        </div>

        {/* User Profile Summary */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-855/30 flex items-center gap-3">
          <div className="h-10 w-10 bg-indigo-500/10 text-indigo-600 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 border border-indigo-500/20">
            {user?.name ? user.name[0].toUpperCase() : "U"}
          </div>
          {!isCollapsed && (
            <div className="text-left overflow-hidden">
              <h4 className="text-xs font-bold text-gray-905 dark:text-white truncate">
                {user?.name || "User"}
              </h4>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate capitalize font-semibold mt-0.5">
                {userRole}
              </p>
            </div>
          )}
        </div>

        {/* Workspaces List Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-none">
          {categories.map((category) => (
            <div key={category} className="space-y-1">
              {!isCollapsed && (
                <h5 className="px-3 text-[9px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest text-left">
                  {category}
                </h5>
              )}
              <div className="space-y-0.5">
                {filteredWorkspaces
                  .filter((item) => item.category === category)
                  .map((item) => {
                    const isActive = activeWorkspace === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveWorkspace(item.id);
                          setIsMobileOpen(false);
                        }}
                        title={item.label}
                        className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
                          isActive
                            ? "bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 font-extrabold"
                            : "text-gray-550 hover:text-gray-800 dark:text-gray-450 dark:hover:text-gray-200 hover:bg-gray-50/50 dark:hover:bg-gray-850/50"
                        }`}
                      >
                        <Icon name={item.icon} className="w-5 h-5 shrink-0" />
                        {!isCollapsed && (
                          <span className="text-xs text-left truncate">{item.label}</span>
                        )}
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer controls: theme toggle and logout */}
        <div className="p-4 border-t border-gray-150 dark:border-gray-855/35 flex flex-col gap-2">
          <div className={`flex items-center justify-between ${isCollapsed ? "flex-col gap-3" : "flex-row"}`}>
            <ThemeToggle />
            {!isCollapsed && (
              <button
                onClick={onLogout}
                className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-455 font-bold rounded-lg text-[10px] transition-colors cursor-pointer uppercase tracking-wider"
              >
                Log Out
              </button>
            )}
            {isCollapsed && (
              <button
                onClick={onLogout}
                title="Log Out"
                className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors cursor-pointer flex items-center justify-center"
              >
                <Icon name="logout" className="w-5 h-5 shrink-0" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
