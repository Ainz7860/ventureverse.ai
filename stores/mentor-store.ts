import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { MENTORS } from "@/lib/ai/mentors";

export type MessageRole = "user" | "assistant";

export interface MentorMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
}

export type LearningMode = "beginner" | "intermediate" | "expert";

export function getMentorThreadKey(
  projectId?: string | null,
  decisionId?: string | null
): string {
  return decisionId
    ? `${projectId || "proj-default"}_${decisionId}`
    : (projectId || "global");
}

export interface MentorContext {
  pageContext: string;
  currentProjectId?: string | null;
  currentDecisionId?: string | null;
  currentStrategyId?: string | null;
  activeFeature?: string | null;
  learningMode: LearningMode;
  activeMentorId: string;
  trustLevel: number;
  personalityOverrides: Record<string, number>;
}

interface MentorState {
  isOpen: boolean;
  isDocked: boolean;
  isGenerating: boolean;
  messageHistory: Record<string, MentorMessage[]>;
  context: MentorContext;
  mentorMemory: string[];
  sessionMemory: Record<string, string[]>;

  // Actions
  togglePanel: () => void;
  setOpen: (isOpen: boolean) => void;
  toggleDock: () => void;
  setGenerating: (isGenerating: boolean) => void;
  setLearningMode: (mode: LearningMode) => void;
  setMentor: (mentorId: string) => void;
  updatePersonalityOverride: (key: string, value: number) => void;
  updateTrust: (amount: number) => void;
  addMentorMemory: (note: string) => void;
  addSessionMemory: (sessionId: string, note: string) => void;
  addMessage: (message: Omit<MentorMessage, "id" | "timestamp">, threadKey?: string) => string;
  appendChunk: (messageId: string, chunk: string, threadKey?: string) => void;
  clearHistory: (threadKey?: string) => void;
  updateContext: (context: Partial<MentorContext>) => void;
}

export const useMentorStore = create<MentorState>()(
  persist(
    (set) => ({
      isOpen: false,
      isDocked: false, 
      isGenerating: false,
      messageHistory: {},
      context: {
        pageContext: "Dashboard",
        currentProjectId: "proj-default",
        learningMode: "intermediate",
        activeMentorId: "tony-stark",
        trustLevel: 50,
        personalityOverrides: {},
      },
      mentorMemory: [],
      sessionMemory: {},

      togglePanel: () => set((state) => ({ isOpen: !state.isOpen })),
      setOpen: (isOpen) => set({ isOpen }),
      toggleDock: () => set((state) => ({ isDocked: !state.isDocked })),
      setGenerating: (isGenerating) => set({ isGenerating }),
      setLearningMode: (learningMode) => set((state) => ({ context: { ...state.context, learningMode } })),
      
      setMentor: (mentorId) => set((state) => ({
        context: {
          ...state.context,
          activeMentorId: mentorId,
          personalityOverrides: {}, // reset overrides on mentor switch
        }
      })),

      updatePersonalityOverride: (key, value) => set((state) => ({
        context: {
          ...state.context,
          personalityOverrides: {
            ...state.context.personalityOverrides,
            [key]: value
          }
        }
      })),

      updateTrust: (amount) => set((state) => ({
        context: {
          ...state.context,
          trustLevel: Math.max(0, Math.min(100, state.context.trustLevel + amount))
        }
      })),

      addMentorMemory: (note) => set((state) => ({
        mentorMemory: [...state.mentorMemory, note]
      })),

      addSessionMemory: (sessionId, note) => set((state) => ({
        sessionMemory: {
          ...state.sessionMemory,
          [sessionId]: [...(state.sessionMemory[sessionId] || []), note]
        }
      })),

      addMessage: (message, threadKey) => {
        const id = (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : Date.now().toString(36) + Math.random().toString(36).substring(2));
        set((state) => {
          const key = threadKey ?? getMentorThreadKey(state.context.currentProjectId, state.context.currentDecisionId);
          const currentMessages = state.messageHistory[key] || [];
          return {
            messageHistory: {
              ...state.messageHistory,
              [key]: [
                ...currentMessages,
                {
                  ...message,
                  id,
                  timestamp: new Date().toISOString(),
                },
              ],
            },
          };
        });
        return id;
      },

      appendChunk: (messageId, chunk, threadKey) =>
        set((state) => {
          const key = threadKey ?? getMentorThreadKey(state.context.currentProjectId, state.context.currentDecisionId);
          const currentMessages = state.messageHistory[key] || [];
          return {
            messageHistory: {
              ...state.messageHistory,
              [key]: currentMessages.map((m) =>
                m.id === messageId ? { ...m, content: m.content + chunk } : m
              ),
            },
          };
        }),

      clearHistory: (threadKey) =>
        set((state) => {
          const key = threadKey ?? getMentorThreadKey(state.context.currentProjectId, state.context.currentDecisionId);
          return {
            messageHistory: {
              ...state.messageHistory,
              [key]: [],
            },
          };
        }),

      updateContext: (newContext) =>
        set((state) => {
          // Prevent unnecessary state updates that trigger infinite render loops
          const hasChanges = Object.entries(newContext).some(
            ([key, value]) => state.context[key as keyof typeof state.context] !== value
          );
          if (!hasChanges) return state;
          
          return {
            context: { ...state.context, ...newContext },
          };
        }),
    }),
    {
      name: "ventureverse-mentor-storage",
      storage: createJSONStorage(() => typeof window !== 'undefined' ? localStorage : ({} as any)),
      partialize: (state) => ({
        messageHistory: state.messageHistory,
        isDocked: state.isDocked,
        isOpen: state.isOpen,
        mentorMemory: state.mentorMemory,
        context: {
          ...state.context,
          activeMentorId: state.context.activeMentorId,
          trustLevel: state.context.trustLevel,
          personalityOverrides: state.context.personalityOverrides,
        } as MentorContext
      }),
    }
  )
);
