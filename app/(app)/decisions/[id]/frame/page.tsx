"use client";

import { useEffect, useState } from "react";
import { type WorkspaceData, type WorkspaceNote } from "@/lib/mock-data/workspace";
import {
  WorkspaceLayout,
  WorkspaceToolbar,
  LeftPanel,
  CenterPanel,
  RightPanel,
  BottomPanel
} from "@/components/features/decisions/workspace";
import { LoadingSpinner } from "@/components/design-system/feedback/loading-spinner";
import type { DecisionAnalysisResponse } from "@/lib/ai/types";
import { useDecisionStore } from "@/stores/decision-store";

type Props = { params: { id: string } };

const LOADING_MESSAGES = [
  "Understanding your business...",
  "Evaluating constraints...",
  "Identifying potential risks...",
  "Synthesizing recommendations...",
];

export default function DecisionFramePage({ params }: Props) {
  const [data, setData] = useState<WorkspaceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingMessageIdx, setLoadingMessageIdx] = useState(0);
  const getDecision = useDecisionStore(state => state.getDecision);

  useEffect(() => {
    let messageInterval: NodeJS.Timeout;
    if (isLoading) {
      messageInterval = setInterval(() => {
        setLoadingMessageIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 2500);
    }
    return () => clearInterval(messageInterval);
  }, [isLoading]);

  useEffect(() => {
    async function fetchAnalysis() {
      const activeDecision = getDecision(params.id);
      
      if (!activeDecision) {
        console.error("Decision not found");
        setIsLoading(false);
        return;
      }

      // Check if we have cached analysis in sessionStorage for this decision
      const cacheKey = `decision_analysis_${params.id}`;
      const cachedData = sessionStorage.getItem(cacheKey);

      if (cachedData) {
        setData(JSON.parse(cachedData));
        setIsLoading(false);
        return;
      }

      try {
        const payload = {
          decisionId: params.id,
          // Sending basic context to AI based on active decision
          context: {
            title: activeDecision.title,
            goals: activeDecision.goals,
            constraints: activeDecision.constraints,
            situation: activeDecision.situation,
          }
        };

        const res = await fetch("/api/v1/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "decision_analysis", data: payload })
        });

        if (!res.ok) {
          throw new Error("Failed to fetch analysis");
        }

        const json = await res.json();
        const aiResponse: DecisionAnalysisResponse = json.data;
        
        // Merge AI response with base decision data
        const mergedData: WorkspaceData = {
          ...activeDecision,
          situation: aiResponse.businessUnderstanding,
          executiveSummary: aiResponse.executiveSummary,
          keyInsights: aiResponse.keyInsights,
          recommendedFocus: aiResponse.recommendedFocus,
          confidence: aiResponse.confidenceScore,
          confidenceReason: aiResponse.confidenceReason,
          aiSuggestions: aiResponse.suggestedNextSteps,
          glossary: aiResponse.glossary,
        };

        // Convert assumptions, risks, opportunities to notes
        const aiNotes: WorkspaceNote[] = [
          ...aiResponse.assumptions.map((a, i) => ({ id: `a-${i}`, type: "assumption" as const, content: a, createdAt: new Date().toISOString() })),
          ...aiResponse.risks.map((r, i) => ({ id: `r-${i}`, type: "risk" as const, content: r, createdAt: new Date().toISOString() })),
          ...aiResponse.opportunities.map((o, i) => ({ id: `o-${i}`, type: "opportunity" as const, content: o, createdAt: new Date().toISOString() })),
        ];

        mergedData.notes = [...(activeDecision.notes || []), ...aiNotes];

        sessionStorage.setItem(cacheKey, JSON.stringify(mergedData));
        setData(mergedData);
      } catch (error) {
        console.error("Error fetching AI analysis", error);
        // Fallback to local data if all fails (API key missing, no internet, etc)
        setData(activeDecision);
      } finally {
        setIsLoading(false);
      }
    }

    fetchAnalysis();
  }, [params.id, getDecision]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-muted/20">
        <LoadingSpinner size="lg" className="mb-6" />
        <p className="text-sm font-medium text-foreground/80 animate-pulse transition-opacity duration-500">
          {LOADING_MESSAGES[loadingMessageIdx]}
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          AI is analysing your decision context
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-muted/20">
        <h2 className="text-xl font-bold text-destructive mb-2">Decision Not Found</h2>
        <p className="text-sm font-medium text-foreground/80">
          This decision may have been removed or does not exist.
        </p>
      </div>
    );
  }

  return (
    <WorkspaceLayout
      toolbar={<WorkspaceToolbar title={data.title} status={data.status} decisionId={params.id} />}
      leftPanel={<LeftPanel data={data} />}
      centerPanel={<CenterPanel data={data} />}
      rightPanel={<RightPanel data={data} />}
      bottomPanel={<BottomPanel events={data.timeline} />}
    />
  );
}
