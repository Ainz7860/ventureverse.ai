"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, FileText, BarChart2, GitBranch, FlaskConical } from "lucide-react";
import { Button } from "@/components/design-system/ui/button";
import { ExecutiveSummary } from "./executive-summary";
import { StrategyComparison } from "./strategy-comparison";
import { TradeoffTable } from "./tradeoff-table";
import { RecommendationCard } from "./recommendation-card";
import { cn } from "@/lib/utils";

import type { StrategyGenerationResponse } from "@/lib/ai/types";

const NAV_TABS = [
  { label: "Frame", href: "frame", icon: FileText },
  { label: "Strategies", href: "strategies", icon: BarChart2 },
  { label: "Decision Tree", href: "tree", icon: GitBranch },
  { label: "Simulation", href: "simulation", icon: FlaskConical },
];

type StrategiesWorkspaceProps = {
  data: StrategyGenerationResponse;
  decisionTitle?: string;
  decisionId?: string;
};

export function StrategiesWorkspace({ data, decisionTitle, decisionId }: StrategiesWorkspaceProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen flex-col bg-muted/10 font-sans">
      {/* Header */}
      <div className="flex-none flex flex-col border-b bg-background shadow-sm z-10">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild className="h-8 w-8 text-muted-foreground">
              <Link href="/decisions">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-lg font-bold leading-tight">AI Recommendation Workspace</h1>
              <p className="text-xs text-muted-foreground">
                {decisionTitle ? `Decision Review: ${decisionTitle}` : "Strategy Analysis"}
              </p>
            </div>
          </div>
        </div>

        {/* Nav Tabs */}
        {decisionId && (
          <div className="flex items-center gap-0 px-6 overflow-x-auto scrollbar-none">
            {NAV_TABS.map((tab) => {
              const href = `/decisions/${decisionId}/${tab.href}`;
              const isActive = pathname === href;
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.href}
                  href={href}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap",
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto p-6 md:p-8 space-y-12 pb-24">
          <ExecutiveSummary summary={data.executiveSummary} />
          <StrategyComparison strategies={data.strategies} />
          <TradeoffTable tradeoffs={data.tradeoffs} strategies={data.strategies} />
          <RecommendationCard 
            recommendedStrategy={data.recommendedStrategy}
            recommendationReason={data.recommendationReason}
            implementationOrder={data.implementationOrder}
            finalConfidence={data.finalConfidence}
            strategies={data.strategies}
          />
        </div>
      </div>
    </div>
  );
}

