"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Info, HelpCircle, ShieldAlert, Target, AlertTriangle, MessageCircleQuestion } from "lucide-react";
import { Button } from "@/components/design-system/ui/button";
import type { StrategyGenerationResponse } from "@/lib/ai/types";

type AIStrategy = StrategyGenerationResponse["strategies"][0];

type StrategyExplainabilityProps = {
  strategy: AIStrategy;
};

export function StrategyExplainability({ strategy }: StrategyExplainabilityProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setActiveSection(prev => prev === section ? null : section);
  };

  const sections = [
    {
      id: "why",
      label: "Explain More",
      icon: <Info className="h-4 w-4" />,
      content: (
        <div className="space-y-4 text-sm">
          <div>
            <h5 className="font-semibold text-foreground mb-1">Why this strategy?</h5>
            <p className="text-muted-foreground">{strategy.why}</p>
          </div>
          <div>
            <h5 className="font-semibold text-foreground mb-1">Business Factors Considered</h5>
            <div className="flex flex-wrap gap-2 mt-1">
              {strategy.businessFactors?.map((factor, i) => (
                <span key={i} className="px-2 py-1 bg-secondary text-secondary-foreground rounded-md text-[10px] uppercase font-medium tracking-wider">
                  {factor}
                </span>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: "assumptions",
      label: "Show Assumptions",
      icon: <HelpCircle className="h-4 w-4" />,
      content: (
        <div className="space-y-3 text-sm">
          <div>
            <h5 className="font-semibold text-foreground mb-2">Key Assumptions</h5>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              {strategy.assumptions?.map((assumption, i) => (
                <li key={i}>{assumption}</li>
              ))}
            </ul>
          </div>
          <div className="pt-2 border-t border-border/50">
            <h5 className="font-semibold text-foreground mb-2">Missing Information</h5>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              {strategy.missingInformation?.map((info, i) => (
                <li key={i}>{info}</li>
              ))}
            </ul>
          </div>
        </div>
      )
    },
    {
      id: "confidence",
      label: "Show Confidence",
      icon: <Target className="h-4 w-4" />,
      content: (
        <div className="space-y-4 text-sm">
          <div>
            <h5 className="font-semibold text-foreground mb-2">Confidence Breakdown</h5>
            <div className="space-y-2">
              {strategy.confidenceBreakdown?.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-muted-foreground">{item.category}</span>
                  <span className="font-medium">{item.score}%</span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-2 border-t border-border/50 font-bold">
                <span>Overall Confidence</span>
                <span>{strategy.overallConfidence}%</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "challenge",
      label: "Challenge Recommendation",
      icon: <ShieldAlert className="h-4 w-4" />,
      content: (
        <div className="space-y-4 text-sm">
          <div>
            <h5 className="font-semibold text-foreground mb-2">Alternative View</h5>
            <p className="font-medium text-foreground mb-1">{strategy.alternativeView?.alternative}</p>
            <p className="text-muted-foreground italic mb-2">Why it was rejected: {strategy.alternativeView?.reasonRejected}</p>
          </div>
          <div className="pt-2 border-t border-border/50">
            <h5 className="font-semibold text-foreground mb-2">Detailed Risks</h5>
            <ul className="space-y-2">
              {strategy.risks?.map((risk, i) => (
                <li key={i} className="text-muted-foreground">
                  <span className="font-medium text-foreground">{risk.risk}</span> — {risk.reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    },
    {
      id: "what-changes",
      label: "What Would Change?",
      icon: <AlertTriangle className="h-4 w-4" />,
      content: (
        <div className="space-y-4 text-sm">
          <div>
            <h5 className="font-semibold text-foreground mb-2">What would change my mind?</h5>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              {strategy.whatWouldChangeMyMind?.map((condition, i) => (
                <li key={i}>{condition}</li>
              ))}
            </ul>
          </div>
          <div className="pt-2 border-t border-border/50">
            <h5 className="font-semibold text-foreground mb-2">Next Questions for You</h5>
            <ul className="space-y-2">
              {strategy.nextQuestions?.map((q, i) => (
                <li key={i} className="flex gap-2 text-muted-foreground">
                  <MessageCircleQuestion className="h-4 w-4 flex-none mt-0.5 text-primary/70" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="pt-4 border-t border-border/50 space-y-3">
      <h4 className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">AI Reasoning</h4>
      
      <div className="flex flex-wrap gap-2">
        {sections.map((section) => (
          <Button
            key={section.id}
            variant={activeSection === section.id ? "secondary" : "ghost"}
            size="sm"
            className="text-xs h-7 py-1 px-2.5 gap-1.5"
            onClick={() => toggleSection(section.id)}
          >
            {section.icon}
            {section.label}
            {activeSection === section.id ? (
              <ChevronUp className="h-3 w-3 ml-1" />
            ) : (
              <ChevronDown className="h-3 w-3 ml-1" />
            )}
          </Button>
        ))}
      </div>

      {activeSection && (
        <div className="mt-3 p-4 bg-muted/30 rounded-lg border border-border/50 animate-in fade-in slide-in-from-top-2 duration-200">
          {sections.find(s => s.id === activeSection)?.content}
        </div>
      )}
    </div>
  );
}
