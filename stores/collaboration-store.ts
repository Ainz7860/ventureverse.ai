import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ActivityEvent, Comment, Task, Bookmark } from '@/lib/projects/types';

interface CollaborationState {
  activities: ActivityEvent[];
  comments: Comment[];
  tasks: Task[];
  bookmarks: Bookmark[];

  // Activity
  addActivity: (activity: Omit<ActivityEvent, "id" | "timestamp">) => void;
  getProjectActivities: (projectId: string) => ActivityEvent[];

  // Comments
  addComment: (comment: Omit<Comment, "id" | "createdAt">) => void;
  deleteComment: (id: string) => void;
  getResourceComments: (resourceId: string) => Comment[];

  // Tasks
  addTask: (task: Omit<Task, "id" | "createdAt" | "status">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  getProjectTasks: (projectId: string) => Task[];

  // Bookmarks
  toggleBookmark: (bookmark: Omit<Bookmark, "id" | "createdAt">) => void;
  getProjectBookmarks: (projectId: string) => Bookmark[];
}

export const useCollaborationStore = create<CollaborationState>()(
  persist(
    (set, get) => ({
      activities: [],
      comments: [],
      tasks: [],
      bookmarks: [],

      addActivity: (activityData) => set((state) => ({
        activities: [
          {
            ...activityData,
            id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date().toISOString()
          },
          ...state.activities
        ]
      })),

      getProjectActivities: (projectId) => {
        return get().activities.filter(a => a.projectId === projectId).sort((a, b) => 
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
      },

      addComment: (commentData) => set((state) => ({
        comments: [
          ...state.comments,
          {
            ...commentData,
            id: `cmt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toISOString()
          }
        ]
      })),

      deleteComment: (id) => set((state) => ({
        comments: state.comments.filter(c => c.id !== id)
      })),

      getResourceComments: (resourceId) => {
        return get().comments.filter(c => c.resourceId === resourceId || (c.resourceType === "project" && c.projectId === resourceId)).sort((a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      },

      addTask: (taskData) => set((state) => ({
        tasks: [
          {
            ...taskData,
            id: `tsk-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            status: "todo",
            createdAt: new Date().toISOString()
          },
          ...state.tasks
        ]
      })),

      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates } : t)
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(t => t.id !== id)
      })),

      getProjectTasks: (projectId) => {
        return get().tasks.filter(t => t.projectId === projectId).sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      },

      toggleBookmark: (bookmarkData) => set((state) => {
        const existing = state.bookmarks.find(b => b.resourceId === bookmarkData.resourceId && b.projectId === bookmarkData.projectId);
        if (existing) {
          return { bookmarks: state.bookmarks.filter(b => b.id !== existing.id) };
        }
        return {
          bookmarks: [
            {
              ...bookmarkData,
              id: `bmk-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              createdAt: new Date().toISOString()
            },
            ...state.bookmarks
          ]
        };
      }),

      getProjectBookmarks: (projectId) => {
        return get().bookmarks.filter(b => b.projectId === projectId).sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }
    }),
    {
      name: 'ventureverse-collaboration',
      storage: createJSONStorage(() => typeof window !== 'undefined' ? localStorage : ({} as any)),
    }
  )
);
