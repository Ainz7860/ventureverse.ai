"use client";

import { useEffect, useState } from "react";
import { TreeCanvas } from "@/components/features/decisions/tree";
import { LoadingSpinner } from "@/components/design-system/feedback/loading-spinner";
import type { DecisionTreeResponse } from "@/lib/ai/types";
import { useDecisionStore } from "@/stores/decision-store";

type Props = { params: { id: string } };

const LOADING_MESSAGES = [
  "Mapping all possible decision paths...",
  "Analysing risks and opportunities...",
  "Generating alternative branches...",
  "Building challenge scenarios...",
  "Finalising AI decision tree...",
];

export default function DecisionTreePage({ params }: Props) {
  const [data, setData] = useState<DecisionTreeResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingMessageIdx, setLoadingMessageIdx] = useState(0);
  // Select from raw decisions array — getDecision() inside a selector bypasses
  // Zustand's reference equality and can cause re-render loops.
  const activeDecision = useDecisionStore(state => state.decisions.find(d => d.id === params.id));

  // Cycle through loading messages for a better UX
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
    async function fetchDecisionTree() {
      const cacheKey = `decision_tree_${params.id}`;
      const cachedData = sessionStorage.getItem(cacheKey);

      // Cache hit — use immediately, no fetch needed
      if (cachedData) {
        setData(JSON.parse(cachedData));
        setIsLoading(false);
        return;
      }

      // Pull cached context from prior phases to enrich the tree prompt
      const analysisCacheKey = `decision_analysis_${params.id}`;
      const strategyCacheKey = `strategy_generation_${params.id}`;

      const cachedAnalysis = sessionStorage.getItem(analysisCacheKey);
      const cachedStrategy = sessionStorage.getItem(strategyCacheKey);

      let aiAnalysisContext: Record<string, unknown> = {};
      if (cachedAnalysis) {
        const parsedAnalysis = JSON.parse(cachedAnalysis);
        aiAnalysisContext = {
          executiveSummary: parsedAnalysis.executiveSummary,
          keyInsights: parsedAnalysis.keyInsights,
          risks: parsedAnalysis.risks,
          opportunities: parsedAnalysis.opportunities,
          confidenceScore: parsedAnalysis.confidenceScore,
          suggestedNextSteps: parsedAnalysis.suggestedNextSteps,
        };
      }

      let aiStrategyContext: Record<string, unknown> = {};
      if (cachedStrategy) {
        const parsedStrategy = JSON.parse(cachedStrategy);
        aiStrategyContext = {
          recommendedStrategy: parsedStrategy.recommendedStrategy,
          recommendationReason: parsedStrategy.recommendationReason,
          tradeoffs: parsedStrategy.tradeoffs,
          finalConfidence: parsedStrategy.finalConfidence,
          strategies: parsedStrategy.strategies?.map((s: Record<string, unknown>) => ({
            type: s.type,
            title: s.title,
            estimatedInvestment: s.estimatedInvestment,
            estimatedTimeline: s.estimatedTimeline,
            expectedOutcome: s.expectedOutcome,
          })),
        };
      }

      try {
        const payload = {
          decisionId: params.id,
          context: {
            title: activeDecision?.title || "Decision",
            type: activeDecision?.type || "General",
            area: activeDecision?.area || "General",
            situation: activeDecision?.situation || "Situation",
            goals: activeDecision?.goals || [],
            constraints: activeDecision?.constraints || {},
            ...aiAnalysisContext,
            ...aiStrategyContext,
          },
        };

        const res = await fetch("/api/v1/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "decision_tree", data: payload }),
        });

        if (!res.ok) {
          throw new Error(`Failed to fetch decision tree: ${res.status}`);
        }

        const json = await res.json();
        const aiResponse: DecisionTreeResponse = json.data;

        sessionStorage.setItem(cacheKey, JSON.stringify(aiResponse));
        setData(aiResponse);
      } catch (error) {
        console.error("Error fetching AI decision tree", error);
        setData(null);
      } finally {
        setIsLoading(false);
      }
    }

    fetchDecisionTree();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  // Show full-screen loading screen while fetching (before we have canvas)
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-muted/20">
        <LoadingSpinner size="lg" className="mb-6" />
        <p className="text-sm font-medium text-foreground/80 animate-pulse transition-opacity duration-500">
          {LOADING_MESSAGES[loadingMessageIdx]}
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          AI is reasoning through all possible paths
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col bg-background overflow-hidden">
      <TreeCanvas
        data={data?.rootNode ?? null}
        isLoading={false}
        decisionTitle={data?.decisionTitle ?? (activeDecision?.title || "Decision Tree")}
        decisionId={params.id}
      />
    </div>
  );
}
