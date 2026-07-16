"use client";

import { Sparkles, ArrowRight, HelpCircle, BookOpen } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { ConfidenceBadge } from "@/components/design-system/badges/confidence-badge";
import { Button } from "@/components/design-system/ui/button";
import { type WorkspaceData } from "@/lib/mock-data/workspace";

type RightPanelProps = {
  data: WorkspaceData;
};

export function RightPanel({ data }: RightPanelProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6 text-primary">
        <Sparkles className="h-5 w-5" />
        <h2 className="text-sm font-semibold text-foreground">AI Mentor</h2>
      </div>

      <SurfaceCard title="" className="p-4 bg-background border-primary/20 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
        
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Confidence</h3>
          <ConfidenceBadge score={data.confidence} />
        </div>
        
        <p className="text-sm text-foreground/90 mb-4">
          {data.confidenceReason || "Based on the provided context, the model suggests a moderate risk of churn if price sensitivity is not addressed directly."}
        </p>

        <Button variant="secondary" size="sm" className="w-full gap-2 font-medium">
          <HelpCircle className="h-3.5 w-3.5" />
          Ask &quot;Why?&quot;
        </Button>
      </SurfaceCard>

      {data.keyInsights && data.keyInsights.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Key Insights
          </h3>
          {data.keyInsights.map((insight, idx) => (
            <SurfaceCard title="" key={idx} className="p-3 bg-primary/5 border-primary/20 hover:border-primary/40 transition-colors">
              <p className="text-sm font-medium leading-snug">{insight}</p>
            </SurfaceCard>
          ))}
        </div>
      )}

      {data.recommendedFocus && data.recommendedFocus.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Recommended Focus
          </h3>
          {data.recommendedFocus.map((focus, idx) => (
            <SurfaceCard title="" key={idx} className="p-3 bg-background hover:border-border transition-colors">
              <div className="flex gap-3">
                <div className="mt-0.5 flex-none">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5" />
                </div>
                <p className="text-sm text-foreground/90 leading-snug">{focus}</p>
              </div>
            </SurfaceCard>
          ))}
        </div>
      )}

      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Suggested Next Steps
        </h3>
        {data.aiSuggestions.map((suggestion, idx) => (
          <SurfaceCard title="" key={idx} className="p-3 bg-background hover:border-primary/30 transition-colors cursor-pointer group">
            <div className="flex gap-3">
              <div className="mt-0.5 flex-none">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
              </div>
              <p className="text-sm text-foreground/90 leading-snug group-hover:text-primary transition-colors">
                {suggestion}
              </p>
            </div>
            <div className="mt-3 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] font-medium uppercase tracking-wider text-primary flex items-center gap-1">
                Add to Canvas <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </SurfaceCard>
        ))}
      </div>

      <div className="space-y-3 pt-4 border-t">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Business Glossary
          </h3>
        </div>
        {data.glossary.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <p className="text-sm font-medium text-foreground">{item.term}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{item.definition}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
