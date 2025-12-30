"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import DashboardSidebar from "./DashboardSidebar";
import { workspaceRegistry } from "../../config/workspaceRegistry";
import DashboardErrorBoundary from "./DashboardErrorBoundary";

export default function DashboardLayout({
  children,
  userRole,
  user,
  activeWorkspace,
  setActiveWorkspace,
  onLogout
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initialize active workspace from URL search params or localStorage
  useEffect(() => {
    const urlWorkspace = searchParams.get("workspace") || searchParams.get("tab"); // fallback to legacy tab parameter
    const storedWorkspace = localStorage.getItem(`activeWorkspace_${userRole}`);
    
    // Validate if the workspace exists and is allowed for user role
    const isValidWorkspace = (id) => {
      const item = workspaceRegistry.find((w) => w.id === id);
      return item && item.roles.includes(userRole);
    };

    if (urlWorkspace && isValidWorkspace(urlWorkspace)) {
      setActiveWorkspace(urlWorkspace);
    } else if (storedWorkspace && isValidWorkspace(storedWorkspace)) {
      setActiveWorkspace(storedWorkspace);
      // Sync URL
      const params = new URLSearchParams(searchParams.toString());
      params.set("workspace", storedWorkspace);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    } else {
      // Default workspace based on role
      const defaultWorkspace = userRole === "admin" ? "overview" : "workspace";
      setActiveWorkspace(defaultWorkspace);
      localStorage.setItem(`activeWorkspace_${userRole}`, defaultWorkspace);
      
      const params = new URLSearchParams(searchParams.toString());
      params.set("workspace", defaultWorkspace);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }
  }, [userRole, searchParams, pathname, router, setActiveWorkspace]);

  // Handle workspace change and sync state to URL/localStorage
  const handleWorkspaceChange = (workspaceId) => {
    setActiveWorkspace(workspaceId);
    localStorage.setItem(`activeWorkspace_${userRole}`, workspaceId);

    const params = new URLSearchParams(searchParams.toString());
    params.set("workspace", workspaceId);
    // Also clean up subtab/filters to prevent cross-workspace leaks
    params.delete("subtab");
    params.delete("tab"); // legacy parameter
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const activeItem = workspaceRegistry.find((item) => item.id === activeWorkspace);
  const breadcrumbs = [
    "Console",
    activeItem?.category || "Operations",
    activeItem?.label || "Workspace"
  ];

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Sidebar Component */}
      <DashboardSidebar
        activeWorkspace={activeWorkspace}
        setActiveWorkspace={handleWorkspaceChange}
        userRole={userRole}
        user={user}
        onLogout={onLogout}
      />

      {/* Main Workspace Wrapper */}
      <div className="flex-1 flex flex-col lg:pl-64 transition-all duration-300 min-h-screen">
        {/* Top Header Row */}
        <header className="h-20 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md sticky top-0 z-30">
          {/* Breadcrumbs */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-gray-400 dark:text-gray-500">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb}>
                {idx > 0 && <span>/</span>}
                <span
                  className={
                    idx === breadcrumbs.length - 1
                      ? "text-indigo-600 dark:text-indigo-400 font-extrabold"
                      : "hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  }
                >
                  {crumb}
                </span>
              </React.Fragment>
            ))}
          </div>

          <div className="sm:hidden block text-left">
            <h2 className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400">
              {activeItem?.label || "Workspace"}
            </h2>
          </div>

          {/* Quick Stats/Metadata Badge */}
          <div className="flex items-center gap-4">
            <div className="bg-gray-50 dark:bg-gray-850 border border-gray-150 dark:border-gray-800 rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Server Time: {new Date().toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
            </div>
          </div>
        </header>

        {/* Content Pane body */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto animate-in fade-in duration-300">
          <DashboardErrorBoundary>
            {children}
          </DashboardErrorBoundary>
        </main>
      </div>
    </div>
  );
}
