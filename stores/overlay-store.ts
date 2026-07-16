"use client";

import { create } from "zustand";

export type OverlayType = "assist" | "why" | "glossary" | "notifications" | "feedback" | null;

type OverlayState = {
  activeOverlay: OverlayType;
  openOverlay: (overlay: Exclude<OverlayType, null>) => void;
  closeOverlay: () => void;
};

export const useOverlayStore = create<OverlayState>((set) => ({
  activeOverlay: null,
  openOverlay: (overlay) => set({ activeOverlay: overlay }),
  closeOverlay: () => set({ activeOverlay: null }),
}));

type ShellState = {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
};

export const useShellStore = create<ShellState>((set) => ({
  sidebarCollapsed: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
}));

type DashboardState = {
  isSimulatingLoad: boolean;
  simulateLoad: () => void;
};

export const useDashboardStore = create<DashboardState>((set) => ({
  isSimulatingLoad: false,
  simulateLoad: () => {
    set({ isSimulatingLoad: true });
    setTimeout(() => set({ isSimulatingLoad: false }), 1800);
  },
}));
