"use client";

import { useState } from "react";
import { ZoomIn, ZoomOut, Hand, Map, ArrowLeft, Target, AlertTriangle, TrendingUp, Brain, Loader2, FileText, BarChart2, GitBranch, FlaskConical } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/design-system/ui/button";
import { TreeBranch } from "./tree-branch";
import { cn } from "@/lib/utils";
import { type AIDecisionTreeNode } from "@/lib/ai/types";

const NAV_TABS = [
  { label: "Frame", href: "frame", icon: FileText },
  { label: "Strategies", href: "strategies", icon: BarChart2 },
  { label: "Decision Tree", href: "tree", icon: GitBranch },
  { label: "Simulation", href: "simulation", icon: FlaskConical },
];

type TreeCanvasProps = {
  data: AIDecisionTreeNode | null;
  isLoading: boolean;
  decisionTitle?: string;
  decisionId?: string;
};

export function TreeCanvas({ data, isLoading, decisionTitle, decisionId }: TreeCanvasProps) {
  const [scale, setScale] = useState(1);
  const [activeNodeId, setActiveNodeId] = useState<string | null>("root");
  const pathname = usePathname();

  // Mock zoom limits
  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.2, 1.5));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.2, 0.5));

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden bg-muted/10 font-sans">
      {/* Top Toolbar — Fixed bar at top with nav tabs */}
      <div className="absolute top-0 left-0 right-0 z-50 flex flex-col bg-background/90 backdrop-blur-md border-b shadow-sm">
        <div className="flex items-center gap-4 px-4 h-12">
          <Button variant="ghost" size="icon" asChild className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <Link href={decisionId ? `/decisions/${decisionId}/frame` : "/decisions"}>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-primary" />
            <h1 className="text-sm font-semibold truncate max-w-xs">
              {decisionTitle ?? "AI Decision Tree"}
            </h1>
            {isLoading && (
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Loader2 className="h-3 w-3 animate-spin" />
                Generating...
              </span>
            )}
          </div>
        </div>
        {decisionId && (
          <div className="flex items-center gap-0 px-4 overflow-x-auto scrollbar-none">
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

      {/* Floating Canvas Controls */}
      <div className="absolute bottom-6 right-6 z-50 flex flex-col gap-2">
        <div className="flex flex-col bg-background/80 backdrop-blur-md rounded-xl border shadow-sm p-1">
          <Button variant="ghost" size="icon" onClick={handleZoomIn} className="h-8 w-8 text-muted-foreground">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <div className="h-px bg-border mx-2" />
          <Button variant="ghost" size="icon" onClick={handleZoomOut} className="h-8 w-8 text-muted-foreground">
            <ZoomOut className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex flex-col bg-background/80 backdrop-blur-md rounded-xl border shadow-sm p-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-primary bg-primary/10">
            <Hand className="h-4 w-4" />
          </Button>
          <div className="h-px bg-border mx-2" />
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
            <Map className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-6 left-6 z-50 bg-background/90 backdrop-blur-md rounded-xl border shadow-sm p-4 w-48">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Legend</h3>
        <ul className="space-y-2 text-xs">
          <li className="flex items-center gap-2">
            <Target className="h-3.5 w-3.5 text-blue-500" />
            <span>Impact Level</span>
          </li>
          <li className="flex items-center gap-2">
            <AlertTriangle className="h-3.5 w-3.5 text-destructive" />
            <span>Risks</span>
          </li>
          <li className="flex items-center gap-2">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
            <span>Opportunities</span>
          </li>
          <li className="flex items-center gap-2">
            <Brain className="h-3.5 w-3.5 text-amber-500" />
            <span>Challenge Mode</span>
          </li>
        </ul>
      </div>

      {/* Interactive Canvas Area — padded top to avoid overlap with toolbar */}
      <div className="w-full h-full overflow-auto custom-scrollbar cursor-grab active:cursor-grabbing pt-24">
        {isLoading ? (
          /* Loading skeleton */
          <div className="flex h-full items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="h-16 w-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                <Brain className="absolute inset-0 m-auto h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium text-foreground/70 animate-pulse">
                AI is generating your decision tree...
              </p>
              <p className="text-xs text-muted-foreground">
                Analysing all possible paths and outcomes
              </p>
            </div>
          </div>
        ) : data ? (
          <div 
            className="min-w-max min-h-max p-32 transition-transform duration-200 ease-out origin-top flex justify-center"
            style={{ transform: `scale(${scale})` }}
          >
            <TreeBranch 
              data={data} 
              activeNodeId={activeNodeId} 
              onNodeSelect={setActiveNodeId} 
            />
          </div>
        ) : (
          /* Error / empty state */
          <div className="flex h-full items-center justify-center">
            <div className="flex flex-col items-center gap-3 max-w-sm text-center">
              <AlertTriangle className="h-10 w-10 text-destructive/50" />
              <h2 className="text-base font-semibold">Failed to generate tree</h2>
              <p className="text-sm text-muted-foreground">
                The AI could not generate a decision tree for this scenario. Please go back and try again.
              </p>
              <Button asChild variant="secondary" size="sm">
                <Link href={decisionId ? `/decisions/${decisionId}/frame` : "/decisions"}>
                  <ArrowLeft className="mr-2 h-3.5 w-3.5" />
                  Go back
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
