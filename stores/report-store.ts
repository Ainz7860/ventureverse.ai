import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Report } from "@/lib/reports/types";

interface ReportState {
  reports: Report[];
  isHydrated: boolean;
  
  // Actions
  addReport: (report: Report) => void;
  updateReport: (id: string, updates: Partial<Report>) => void;
  deleteReport: (id: string) => void;
  duplicateReport: (id: string) => void;
  toggleFavorite: (id: string) => void;
  toggleArchive: (id: string) => void;
  clearAll: () => void;
  getProjectReports: (projectId: string) => Report[];
  setHydrated: (state: boolean) => void;
}

export const useReportStore = create<ReportState>()(
  persist(
    (set, get) => ({
      reports: [],
      isHydrated: false,
      
      addReport: (report) => 
        set((state) => ({ reports: [{...report, projectId: report.projectId || "proj-default"}, ...state.reports] })),
        
      updateReport: (id, updates) =>
        set((state) => ({
          reports: state.reports.map((r) =>
            r.id === id ? { ...r, ...updates, updatedAt: Date.now() } : r
          )
        })),
        
      deleteReport: (id) =>
        set((state) => ({
          reports: state.reports.filter((r) => r.id !== id)
        })),
        
      duplicateReport: (id) => {
        const state = get();
        const report = state.reports.find(r => r.id === id);
        if (report) {
          const newReport: Report = {
            ...report,
            id: (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).substring(2)),
            title: `${report.title} (Copy)`,
            createdAt: Date.now(),
            updatedAt: Date.now()
          };
          set({ reports: [newReport, ...state.reports] });
        }
      },
      
      toggleFavorite: (id) =>
        set((state) => ({
          reports: state.reports.map((r) =>
            r.id === id ? { ...r, isFavorite: !r.isFavorite, updatedAt: Date.now() } : r
          )
        })),
        
      toggleArchive: (id) =>
        set((state) => ({
          reports: state.reports.map((r) =>
            r.id === id ? { ...r, isArchived: !r.isArchived, updatedAt: Date.now() } : r
          )
        })),
        
      clearAll: () => set({ reports: [] }),
      
      getProjectReports: (projectId) => {
        return get().reports.filter(r => (r.projectId || "proj-default") === projectId);
      },
      
      setHydrated: (state) => set({ isHydrated: state })
    }),
    {
      name: "ventureverse-reports-storage",
      version: 1,
    }
  )
);
