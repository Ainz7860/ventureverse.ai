"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/design-system/ui/sheet";
import { ScrollArea } from "@/components/design-system/ui/scroll-area";
import { Badge } from "@/components/design-system/ui/badge";
import { ResearchResult } from "@/lib/research/types";
import { Globe, Calendar, LinkIcon, TrendingUp, AlertTriangle, Lightbulb } from "lucide-react";
import { format } from "date-fns";

interface ResearchInspectorProps {
  result: ResearchResult | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ResearchInspector({ result, open, onOpenChange }: ResearchInspectorProps) {
  if (!result) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[400px] sm:w-[540px] border-l border-border/40 p-0 flex flex-col shadow-2xl">
        <SheetHeader className="p-6 pb-4 border-b border-border/40 bg-muted/20">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <Globe className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-wider">{result.category} Research</span>
          </div>
          <SheetTitle className="text-xl leading-tight text-left">
            {result.query}
          </SheetTitle>
          <div className="flex items-center gap-3 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>{format(new Date(result.timestamp), "MMM d, yyyy h:mm a")}</span>
            </div>
            <Badge variant={result.confidence > 80 ? "default" : "secondary"} className="text-[10px]">
              {result.confidence}% Confidence
            </Badge>
          </div>
        </SheetHeader>

        <ScrollArea className="flex-1">
          <div className="p-6 space-y-8">
            
            {/* Summary */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary" />
                Executive Summary
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {result.summary}
              </p>
            </div>

            {/* Metrics */}
            {result.metrics && Object.keys(result.metrics).length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Key Metrics
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(result.metrics).map(([key, value]) => (
                    <div key={key} className="bg-muted/30 p-3 rounded-lg border border-border/40">
                      <div className="text-xs text-muted-foreground mb-1">{key}</div>
                      <div className="text-sm font-medium">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Insights */}
            {result.keyInsights && result.keyInsights.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-primary" />
                  Key Insights
                </h3>
                <ul className="space-y-2">
                  {result.keyInsights.map((insight, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      <span className="leading-relaxed">{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Risks */}
            {result.risks && result.risks.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2 text-destructive">
                  <AlertTriangle className="h-4 w-4" />
                  Identified Risks
                </h3>
                <ul className="space-y-2">
                  {result.risks.map((risk, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-destructive mt-0.5">•</span>
                      <span className="leading-relaxed">{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sources */}
            {result.sources && result.sources.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-border/40">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <LinkIcon className="h-4 w-4 text-primary" />
                  Sources & Citations
                </h3>
                <div className="space-y-4 mt-4">
                  {result.sources.map((source, i) => (
                    <div key={i} className="text-sm border border-border/50 rounded-lg p-3 bg-muted/10">
                      <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline line-clamp-1">
                        {source.title}
                      </a>
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
                        &quot;{source.snippet}&quot;
                      </p>
                      {source.date && (
                        <div className="text-[10px] text-muted-foreground/70 mt-2 uppercase tracking-wider">
                          Published: {format(new Date(source.date), "MMM d, yyyy")}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
