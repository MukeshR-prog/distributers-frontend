"use client";

import { useContext } from "react";
import { DashboardContext } from "../context/DashboardContext";

export function useDashboardBootstrap() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error("useDashboardBootstrap must be used within a DashboardProvider");
  }
  return context;
}
