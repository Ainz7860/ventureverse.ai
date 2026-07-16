import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ResearchQuery, ResearchResult } from "@/lib/research/types";

interface CacheEntry {
  result: ResearchResult;
  expiresAt: number;
}

interface ResearchState {
  history: ResearchQuery[];
  bookmarks: ResearchResult[];
  cache: Record<string, CacheEntry>;
  isHydrated: boolean;
  
  // Actions
  addToHistory: (query: ResearchQuery) => void;
  getProjectHistory: (projectId: string) => ResearchQuery[];
  setHydrated: (state: boolean) => void;
  clearHistory: () => void;
  
  toggleBookmark: (result: ResearchResult) => void;
  isBookmarked: (resultId: string) => boolean;
  
  cacheResult: (queryStr: string, result: ResearchResult) => void;
  getCachedResult: (queryStr: string) => ResearchResult | null;
  clearCache: () => void;
}

const CACHE_TTL = 1000 * 60 * 60 * 24; // 24 hours

export const useResearchStore = create<ResearchState>()(
  persist(
    (set, get) => ({
      history: [],
      bookmarks: [],
      cache: {},
      isHydrated: false,

      addToHistory: (query) => set((state) => ({
        history: [
          {...query, projectId: query.projectId || "proj-default"}, 
          ...state.history.filter(h => h.id !== query.id)
        ].slice(0, 50) // keep last 50
      })),

      getProjectHistory: (projectId) => {
        return get().history.filter(h => (h.projectId || "proj-default") === projectId);
      },

      setHydrated: (state) => set({ isHydrated: state }),

      clearHistory: () => set({ history: [] }),

      toggleBookmark: (result) => set((state) => {
        const exists = state.bookmarks.some(b => b.id === result.id);
        if (exists) {
          return { bookmarks: state.bookmarks.filter(b => b.id !== result.id) };
        } else {
          return { bookmarks: [result, ...state.bookmarks] };
        }
      }),

      isBookmarked: (resultId) => {
        return get().bookmarks.some(b => b.id === resultId);
      },

      cacheResult: (queryStr, result) => set((state) => ({
        cache: {
          ...state.cache,
          [queryStr.toLowerCase()]: {
            result,
            expiresAt: Date.now() + CACHE_TTL
          }
        }
      })),

      getCachedResult: (queryStr) => {
        const state = get();
        const entry = state.cache[queryStr.toLowerCase()];
        if (!entry) return null;
        if (Date.now() > entry.expiresAt) {
          // Expired
          return null;
        }
        return entry.result;
      },

      clearCache: () => set({ cache: {} })
    }),
    {
      name: "research-store",
    }
  )
);
