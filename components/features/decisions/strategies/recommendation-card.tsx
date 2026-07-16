"use client";

import { Sparkles, CheckCircle2, BookmarkIcon, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { Button } from "@/components/design-system/ui/button";
import { useToast } from "@/components/design-system/ui/use-toast";
import { useRouter } from "next/navigation";
import type { StrategyGenerationResponse } from "@/lib/ai/types";
import { ConfidenceBadge } from "@/components/design-system/badges/confidence-badge";
import { StrategyExplainability } from "./strategy-explainability";

type RecommendationCardProps = {
  recommendedStrategy: StrategyGenerationResponse["recommendedStrategy"];
  recommendationReason: string;
  implementationOrder: string[];
  finalConfidence: number;
  strategies: StrategyGenerationResponse["strategies"];
};

export function RecommendationCard({
  recommendedStrategy,
  recommendationReason,
  implementationOrder,
  finalConfidence,
  strategies
}: RecommendationCardProps) {
  const { toast } = useToast();
  const router = useRouter();

  const handleAccept = () => {
    toast({
      title: "Strategy Accepted",
      description: "Moving to execution planning phase.",
    });
    router.push("/decisions");
  };

  const handleSave = () => {
    toast({
      title: "Saved for Later",
      description: "You can review this recommendation again from your dashboard.",
    });
  };

  const selectedStrategy = strategies.find(s => s.type === recommendedStrategy);
  const strategyTitle = selectedStrategy ? selectedStrategy.title : recommendedStrategy;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">AI Recommendation</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Overall Confidence</span>
          <ConfidenceBadge score={finalConfidence} />
        </div>
      </div>
      <SurfaceCard title="" className="p-6 bg-primary/5 border-primary/30 relative overflow-hidden">
        {/* Decorative background blur */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="h-5 w-5" />
              <h3 className="font-bold text-xl uppercase tracking-tight">Recommended: {strategyTitle}</h3>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Why this strategy?</h4>
              <p className="text-sm leading-relaxed text-foreground">
                {recommendationReason}
              </p>
            </div>

            {implementationOrder.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-border/50">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Suggested Implementation Order</h4>
                <ol className="list-decimal list-inside space-y-2">
                  {implementationOrder.map((step, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground">
                      <span className="text-foreground">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {selectedStrategy && (
              <StrategyExplainability strategy={selectedStrategy} />
            )}
          </div>

          <div className="flex-none md:w-64 flex flex-col justify-end gap-3 pt-6 md:pt-0 border-t md:border-t-0 md:border-l border-border/50 md:pl-8">
            <Button onClick={handleAccept} className="w-full gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4" />
              Accept Strategy
            </Button>
            <Button variant="secondary" onClick={handleSave} className="w-full gap-2">
              <BookmarkIcon className="h-4 w-4" />
              Save for Later
            </Button>
            <Button variant="ghost" asChild className="w-full gap-2 text-muted-foreground">
              <Link href="./simulation">
                <ArrowLeft className="h-4 w-4" />
                Return to Sandbox
              </Link>
            </Button>
          </div>
        </div>
      </SurfaceCard>
    </div>
  );
}
