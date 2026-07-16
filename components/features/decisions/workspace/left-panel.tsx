"use client";

import { Info, Target, ShieldAlert, ListChecks } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { type WorkspaceData } from "@/lib/mock-data/workspace";

type LeftPanelProps = {
  data: WorkspaceData;
};

export function LeftPanel({ data }: LeftPanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Info className="h-4 w-4" />
        </div>
        <h2 className="text-sm font-semibold">Decision Context</h2>
      </div>

      {data.executiveSummary && (
        <SurfaceCard title="" className="p-4 bg-primary/5 border-primary/20">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Executive Summary</p>
            <p className="text-sm leading-relaxed font-medium">{data.executiveSummary}</p>
          </div>
        </SurfaceCard>
      )}

      <SurfaceCard title="" className="p-4 bg-background">
        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Type & Area</p>
            <p className="text-sm font-medium">{data.type} &bull; {data.area}</p>
          </div>
          
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Situation</p>
            <p className="text-sm leading-relaxed text-foreground/80">{data.situation}</p>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard title="" className="p-4 bg-background">
        <div className="flex items-center gap-2 mb-3">
          <Target className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Goals</h3>
        </div>
        <ul className="space-y-2">
          {data.goals.map((goal, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-medium text-primary">
                {idx + 1}
              </span>
              <span className="mt-0.5 leading-snug">{goal}</span>
            </li>
          ))}
        </ul>
      </SurfaceCard>

      <SurfaceCard title="" className="p-4 bg-background">
        <div className="flex items-center gap-2 mb-3">
          <ShieldAlert className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Constraints</h3>
        </div>
        <div className="space-y-3">
          <div>
            <p className="text-xs text-muted-foreground">Time</p>
            <p className="text-sm font-medium">{data.constraints.time}</p>
          </div>
          {data.constraints.budget && (
            <div>
              <p className="text-xs text-muted-foreground">Budget</p>
              <p className="text-sm font-medium">{data.constraints.budget}</p>
            </div>
          )}
          <div>
            <p className="text-xs text-muted-foreground">Risk Tolerance</p>
            <p className="text-sm font-medium">{data.constraints.riskTolerance}</p>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard title="" className="p-4 bg-background">
        <div className="flex items-center gap-2 mb-3">
          <ListChecks className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Readiness Status</h3>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Context Defined</span>
            <span className="text-primary font-medium">100%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Analysis</span>
            <span className="text-warning font-medium">35%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Alternatives</span>
            <span className="text-muted-foreground font-medium">0%</span>
          </div>
        </div>
      </SurfaceCard>
    </div>
  );
}
