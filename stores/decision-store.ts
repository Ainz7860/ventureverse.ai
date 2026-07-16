import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MOCK_WORKSPACE_DATA, type WorkspaceData } from '@/lib/mock-data/workspace';
import { MOCK_DECISIONS, type HubDecision } from '@/lib/mock-data/decisions';

type DecisionStore = {
  decisions: WorkspaceData[];
  hubDecisions: HubDecision[];
  addDecision: (workspaceData: WorkspaceData, hubDecision: HubDecision) => void;
  getDecision: (id: string) => WorkspaceData | undefined;
  getProjectDecisions: (projectId: string) => WorkspaceData[];
  getProjectHubDecisions: (projectId: string) => HubDecision[];
  updateDecisionStatus: (id: string, status: WorkspaceData['status']) => void;
};

export const useDecisionStore = create<DecisionStore>()(
  persist(
    (set, get) => ({
      decisions: [MOCK_WORKSPACE_DATA],
      hubDecisions: MOCK_DECISIONS,
      
      addDecision: (workspaceData, hubDecision) => 
        set((state) => ({
          decisions: [{...workspaceData, projectId: workspaceData.projectId || "proj-default"}, ...state.decisions],
          hubDecisions: [hubDecision, ...state.hubDecisions]
        })),
        
      getDecision: (id) => {
        const doc = get().decisions.find(d => d.id === id);
        if (doc && !doc.projectId) {
          doc.projectId = "proj-default";
        }
        return doc;
      },
      
      updateDecisionStatus: (id, status) =>
        set((state) => ({
          decisions: state.decisions.map(d => 
            d.id === id ? { ...d, status } : d
          ),
          hubDecisions: state.hubDecisions.map(d =>
            d.id === id ? { ...d, status: status === "in_progress" ? "in_progress" : status === "review" ? "review" : status === "completed" ? "completed" : "draft" } : d
          )
        })),
        
      getProjectDecisions: (projectId) => {
        return get().decisions.filter(d => (d.projectId || "proj-default") === projectId);
      },
      getProjectHubDecisions: (projectId) => {
        return get().hubDecisions.filter(d => (d.projectId || "proj-default") === projectId);
      },
    }),
    {
      name: 'ventureverse-decision-store',
    }
  )
);
