"use client";

import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { type SimulationVariables } from "@/lib/mock-data/simulation";

type SensitivityAnalysisProps = {
  variables: SimulationVariables;
};

export function SensitivityAnalysis({ variables }: SensitivityAnalysisProps) {
  // A simplistic sensitivity analysis visualization
  // In a real application, this would calculate partial derivatives or min/max variances.
  const impacts = [
    { label: "Price Increase", impact: Math.min(100, variables.priceIncrease * 3), color: "bg-primary" },
    { label: "Marketing Spend", impact: Math.min(100, variables.marketingSpend * 2), color: "bg-blue-500" },
    { label: "Team Size", impact: Math.min(100, variables.teamSize * 5), color: "bg-emerald-500" },
    { label: "Timeline", impact: Math.min(100, variables.timelineMonths * 4), color: "bg-orange-500" },
    { label: "Risk Tolerance", impact: Math.min(100, variables.riskTolerance * 10), color: "bg-destructive" },
  ].sort((a, b) => b.impact - a.impact);

  return (
    <SurfaceCard title="Sensitivity Analysis" className="p-5 bg-background">
      <p className="text-xs text-muted-foreground mb-4">
        Variables ranked by their estimated impact on final profitability.
      </p>
      <div className="space-y-3">
        {impacts.map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="font-medium">{item.label}</span>
              <span className="text-muted-foreground">{item.impact}% impact</span>
            </div>
            <div className="h-2 w-full bg-muted overflow-hidden rounded-full">
              <div 
                className={`h-full ${item.color} rounded-full transition-all duration-500`}
                style={{ width: `${item.impact}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
}
