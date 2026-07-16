"use client";

import { useParams } from "next/navigation";
import { Target, Info, ShieldAlert } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { useDecisionStore } from "@/stores/decision-store";

type ExecutiveSummaryProps = {
  summary: string;
};

export function ExecutiveSummary({ summary }: ExecutiveSummaryProps) {
  const params = useParams();
  const decisionId = params.id as string;
  // Select from the raw decisions array — stable reference, avoids calling the
  // getDecision() getter function directly inside a selector.
  const activeDecision = useDecisionStore(state => state.decisions.find(d => d.id === decisionId));

  if (!activeDecision) return null;

  const { situation, constraints } = activeDecision;

  return (
    <SurfaceCard title="" className="p-6 bg-background shadow-sm border-primary/20">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
          <Target className="h-4 w-4 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold leading-none text-foreground">Executive Summary</h2>
          <p className="text-sm text-muted-foreground mt-1">Decision Context & Objectives</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-primary">
            <Target className="h-4 w-4" />
            <h3 className="text-sm font-semibold uppercase tracking-wider">Business Objective & Summary</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {summary}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-blue-500">
            <Info className="h-4 w-4" />
            <h3 className="text-sm font-semibold uppercase tracking-wider">Current Context</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {situation}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-destructive">
            <ShieldAlert className="h-4 w-4" />
            <h3 className="text-sm font-semibold uppercase tracking-wider">Key Constraints</h3>
          </div>
          <ul className="space-y-2">
            {Object.entries(constraints).map(([key, value]) => (
              value && (
                <li key={key} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-destructive mt-1.5 flex-none" />
                  <span className="leading-tight capitalize">{key.replace(/([A-Z])/g, ' $1')}: {value}</span>
                </li>
              )
            ))}
          </ul>
        </div>
      </div>
    </SurfaceCard>
  );
}
