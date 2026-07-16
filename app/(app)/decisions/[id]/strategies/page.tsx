"use client";

import { useEffect, useState } from "react";
import { StrategiesWorkspace } from "@/components/features/decisions/strategies/strategies-workspace";
import { LoadingSpinner } from "@/components/design-system/feedback/loading-spinner";
import type { StrategyGenerationResponse } from "@/lib/ai/types";
import { useDecisionStore } from "@/stores/decision-store";

type Props = { params: { id: string } };

const LOADING_MESSAGES = [
  "Designing multiple business strategies...",
  "Comparing possible trade-offs...",
  "Evaluating business risks...",
  "Ranking strategic options...",
  "Preparing final recommendation...",
];

export default function StrategiesPage({ params }: Props) {
  const [data, setData] = useState<StrategyGenerationResponse | null>(null);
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
    async function fetchStrategies() {
      const activeDecision = getDecision(params.id);
      
      if (!activeDecision) {
        console.error("Decision not found");
        setIsLoading(false);
        return;
      }

      const cacheKey = `strategy_generation_${params.id}`;
      const cachedData = sessionStorage.getItem(cacheKey);

      if (cachedData) {
        setData(JSON.parse(cachedData));
        setIsLoading(false);
        return;
      }

      // Check if we have the decision analysis cached to use as context
      const analysisCacheKey = `decision_analysis_${params.id}`;
      const cachedAnalysis = sessionStorage.getItem(analysisCacheKey);
      let aiAnalysisContext = {};
      if (cachedAnalysis) {
        const parsedAnalysis = JSON.parse(cachedAnalysis);
        aiAnalysisContext = {
          executiveSummary: parsedAnalysis.executiveSummary,
          keyInsights: parsedAnalysis.keyInsights,
          risks: parsedAnalysis.notes?.filter((n: any) => n.type === 'risk').map((n: any) => n.content) || [],
          opportunities: parsedAnalysis.notes?.filter((n: any) => n.type === 'opportunity').map((n: any) => n.content) || []
        };
      }

      try {
        const payload = {
          decisionId: params.id,
          context: {
            title: activeDecision.title,
            goals: activeDecision.goals,
            constraints: activeDecision.constraints,
            situation: activeDecision.situation,
            ...aiAnalysisContext
          }
        };

        const res = await fetch("/api/v1/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "strategy_generation", data: payload })
        });

        if (!res.ok) {
          throw new Error("Failed to fetch strategies");
        }

        const json = await res.json();
        const aiResponse: StrategyGenerationResponse = json.data;
        
        sessionStorage.setItem(cacheKey, JSON.stringify(aiResponse));
        setData(aiResponse);
      } catch (error) {
        console.error("Error fetching AI strategies", error);
        // The service automatically falls back to mock if API fails, so if we reach here
        // something critically failed. We just set a basic fallback.
        setData(null);
      } finally {
        setIsLoading(false);
      }
    }

    fetchStrategies();
  }, [params.id, getDecision]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-muted/20">
        <LoadingSpinner size="lg" className="mb-6" />
        <p className="text-sm font-medium text-foreground/80 animate-pulse transition-opacity duration-500">
          {LOADING_MESSAGES[loadingMessageIdx]}
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-muted/20">
        <h2 className="text-xl font-bold text-destructive mb-2">Error</h2>
        <p className="text-sm font-medium text-foreground/80">
          Failed to generate strategies. Please try again.
        </p>
      </div>
    );
  }

  return <StrategiesWorkspace data={data} decisionTitle={getDecision(params.id)?.title} decisionId={params.id} />;
}
