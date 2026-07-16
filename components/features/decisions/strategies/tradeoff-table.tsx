"use client";

import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { Info } from "lucide-react";
import type { StrategyGenerationResponse } from "@/lib/ai/types";

type AIStrategy = StrategyGenerationResponse["strategies"][0];

const getRiskLevel = (type: AIStrategy["type"]): "Low" | "Medium" | "High" => {
  switch (type) {
    case "Low Risk": return "Low";
    case "Balanced": return "Medium";
    case "High Growth": return "High";
  }
};

type TradeoffTableProps = {
  strategies: StrategyGenerationResponse["strategies"];
  tradeoffs: string[];
};

export function TradeoffTable({ strategies, tradeoffs }: TradeoffTableProps) {
  const axes = [
    { label: "Time Horizon", key: "estimatedTimeline" as const },
    { label: "Resource Req.", key: "estimatedInvestment" as const },
    { label: "Risk Level", key: "riskLevel" as const },
    { label: "Est. Impact", key: "expectedOutcome" as const },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-foreground">Trade-off Matrix</h2>
      <SurfaceCard title="" className="bg-background overflow-hidden p-0 flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 border-b border-border/50">
              <tr>
                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-muted-foreground w-48">
                  Dimension
                </th>
                {strategies.map((s, idx) => (
                  <th key={idx} className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">
                    {s.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {axes.map((axis) => (
                <tr key={axis.key} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-muted-foreground">
                    {axis.label}
                  </td>
                  {strategies.map((s, idx) => (
                    <td key={`${idx}-${axis.key}`} className="px-6 py-4 font-medium text-foreground">
                      {axis.key === "riskLevel" ? getRiskLevel(s.type) : s[axis.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {tradeoffs.length > 0 && (
          <div className="p-6 bg-muted/10 border-t border-border/50">
            <div className="flex items-center gap-2 text-primary mb-3">
              <Info className="h-4 w-4" />
              <h3 className="text-sm font-semibold uppercase tracking-wider">Key Trade-offs</h3>
            </div>
            <ul className="space-y-2">
              {tradeoffs.map((tradeoff, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/60 mt-1.5 flex-none" />
                  <span className="leading-relaxed">{tradeoff}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </SurfaceCard>
    </div>
  );
}
