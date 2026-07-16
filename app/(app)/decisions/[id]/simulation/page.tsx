"use client";

import { SandboxWorkspace } from "@/components/features/decisions/simulation";
import { useDecisionStore } from "@/stores/decision-store";

export default function SimulationPage({ params }: { params: { id: string } }) {
  const getDecision = useDecisionStore(state => state.getDecision);
  const activeDecision = getDecision(params.id);

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col bg-background overflow-hidden">
      <SandboxWorkspace 
        decisionTitle={activeDecision?.title || "Custom Decision"} 
        decisionId={params.id}
      />
    </div>
  );
}
