"use client";

import { Check, X, Shield, Activity, Target } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { Badge } from "@/components/design-system/ui/badge";
import { ConfidenceBadge } from "@/components/design-system/badges/confidence-badge";
import { StrategyExplainability } from "./strategy-explainability";
import type { StrategyGenerationResponse } from "@/lib/ai/types";

type AIStrategy = StrategyGenerationResponse["strategies"][0];

const getRiskLevel = (type: AIStrategy["type"]): "Low" | "Medium" | "High" => {
  switch (type) {
    case "Low Risk": return "Low";
    case "Balanced": return "Medium";
    case "High Growth": return "High";
  }
};

const getRiskColor = (level: "Low" | "Medium" | "High") => {
  switch (level) {
    case "Low": return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    case "Medium": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    case "High": return "bg-destructive/10 text-destructive border-destructive/20";
  }
};

const getTypeIcon = (type: AIStrategy["type"]) => {
  switch (type) {
    case "Low Risk": return <Shield className="h-4 w-4" />;
    case "Balanced": return <Target className="h-4 w-4" />;
    case "High Growth": return <Activity className="h-4 w-4" />;
  }
};

type StrategyComparisonProps = {
  strategies: StrategyGenerationResponse["strategies"];
};

export function StrategyComparison({ strategies }: StrategyComparisonProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-foreground">Strategy Comparison</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {strategies.map((strategy, index) => (
          <SurfaceCard title="" key={index} className="p-0 flex flex-col overflow-hidden bg-background">
            {/* Header */}
            <div className="p-5 border-b border-border/50 bg-muted/20">
              <div className="flex items-center justify-between mb-3">
                <Badge variant="outline" className="uppercase text-[10px] tracking-wider gap-1.5 bg-background">
                  {getTypeIcon(strategy.type)}
                  {strategy.type}
                </Badge>
                <Badge variant="outline" className={`uppercase text-[10px] tracking-wider ${getRiskColor(getRiskLevel(strategy.type))}`}>
                  {getRiskLevel(strategy.type)} Risk
                </Badge>
              </div>
              <h3 className="text-base font-bold mb-2">{strategy.title}</h3>
              <p className="text-xs text-muted-foreground line-clamp-2 min-h-[32px]">
                {strategy.description}
              </p>
            </div>

            {/* Metrics */}
            <div className="p-5 flex-1 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Est. Impact</span>
                <span className="text-sm font-bold text-foreground text-right max-w-[150px] leading-tight truncate" title={strategy.expectedOutcome}>{strategy.expectedOutcome}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">AI Confidence</span>
                <ConfidenceBadge score={strategy.overallConfidence} className="scale-90 origin-right" />
              </div>

              {/* Pros & Cons */}
              <div className="space-y-4 pt-4 border-t border-border/50">
                <div>
                  <h4 className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">Pros</h4>
                  <ul className="space-y-2">
                    {strategy.advantages.map((pro, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-foreground">
                        <Check className="h-3.5 w-3.5 text-emerald-500 mt-0.5 flex-none" />
                        <span className="leading-tight">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">Cons</h4>
                  <ul className="space-y-2">
                    {strategy.disadvantages.map((con, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <X className="h-3.5 w-3.5 text-destructive mt-0.5 flex-none" />
                        <span className="leading-tight">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <StrategyExplainability strategy={strategy} />
            </div>
          </SurfaceCard>
        ))}
      </div>
    </div>
  );
}
