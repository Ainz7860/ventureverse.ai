import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Project } from '@/lib/projects/types';

export const DEFAULT_PROJECT_ID = "proj-default";

const DEFAULT_PROJECT: Project = {
  id: DEFAULT_PROJECT_ID,
  name: "Default Project",
  description: "Your main workspace",
  goals: ["Make informed decisions", "Grow the business"],
  status: "active",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  owner: "You",
  isFavorite: true,
};

interface ProjectState {
  projects: Project[];
  activeProjectId: string;
  
  // Actions
  addProject: (project: Omit<Project, "id" | "createdAt" | "updatedAt">) => string;
  updateProject: (id: string, updates: Partial<Omit<Project, "id">>) => void;
  deleteProject: (id: string) => void;
  duplicateProject: (id: string) => string;
  setActiveProject: (id: string) => void;
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      projects: [DEFAULT_PROJECT],
      activeProjectId: DEFAULT_PROJECT_ID,

      addProject: (projectData) => {
        const id = `proj-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const now = new Date().toISOString();
        const newProject: Project = {
          ...projectData,
          id,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          projects: [newProject, ...state.projects],
          activeProjectId: id, // switch to new project
        }));
        return id;
      },

      updateProject: (id, updates) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        }));
      },

      deleteProject: (id) => {
        set((state) => {
          const newProjects = state.projects.filter((p) => p.id !== id);
          // If we deleted the active project, fallback to another
          let nextActiveId = state.activeProjectId;
          if (state.activeProjectId === id) {
            nextActiveId = newProjects.length > 0 ? newProjects[0].id : "";
          }
          // If no projects left, create a default one
          if (newProjects.length === 0) {
            return {
              projects: [DEFAULT_PROJECT],
              activeProjectId: DEFAULT_PROJECT.id,
            };
          }
          return {
            projects: newProjects,
            activeProjectId: nextActiveId,
          };
        });
      },

      duplicateProject: (id) => {
        const state = get();
        const project = state.projects.find((p) => p.id === id);
        if (!project) return id;

        const newId = `proj-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const now = new Date().toISOString();
        const newProject: Project = {
          ...project,
          id: newId,
          name: `${project.name} (Copy)`,
          createdAt: now,
          updatedAt: now,
        };
        
        set((state) => ({
          projects: [...state.projects, newProject],
        }));
        return newId;
      },

      setActiveProject: (id) => {
        set((state) => {
          if (state.activeProjectId === id) return state;
          return { activeProjectId: id };
        });
      },
    }),
    {
      name: 'ventureverse-projects',
      storage: createJSONStorage(() => typeof window !== 'undefined' ? localStorage : ({} as any)),
    }
  )
);
