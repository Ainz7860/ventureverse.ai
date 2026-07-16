"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  TrendingUp,
  ChevronDown,
  ChevronRight,
  Target,
  Brain,
  HelpCircle,
  Lightbulb,
  XCircle,
  GitBranch,
  Info,
  Clock,
  DollarSign,
  Zap,
} from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { Badge } from "@/components/design-system/ui/badge";
import { ConfidenceBadge } from "@/components/design-system/badges/confidence-badge";
import { type AIDecisionTreeNode } from "@/lib/ai/types";
import { cn } from "@/lib/utils";

type TreeNodeProps = {
  node: AIDecisionTreeNode;
  isActive: boolean;
  isExpanded: boolean;
  hasChildren: boolean;
  onToggle: () => void;
  onSelect: () => void;
};

const impactColors: Record<AIDecisionTreeNode["impact"], string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-blue-500/10 text-blue-500",
  high: "bg-amber-500/10 text-amber-500",
  critical: "bg-destructive/10 text-destructive",
};

const impactBorderColors: Record<AIDecisionTreeNode["impact"], string> = {
  low: "",
  medium: "border-blue-500/30",
  high: "border-amber-500/30",
  critical: "border-destructive/30",
};

type ChallengePanelProps = {
  challengeMode: AIDecisionTreeNode["challengeMode"];
};

function ChallengePanel({ challengeMode }: ChallengePanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden"
    >
      <div className="mt-3 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 space-y-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-amber-500 flex items-center gap-1.5">
          <Brain className="h-3 w-3" />
          AI Challenge Mode
        </p>

        {challengeMode.whyItCouldFail.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold text-destructive flex items-center gap-1 mb-1.5">
              <XCircle className="h-3 w-3" />
              Why This Could Fail
            </p>
            <ul className="space-y-1">
              {challengeMode.whyItCouldFail.map((item, i) => (
                <li key={i} className="text-[10px] text-muted-foreground leading-relaxed flex gap-1.5">
                  <span className="mt-0.5 shrink-0 text-destructive">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {challengeMode.alternativeDecisions.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold text-blue-500 flex items-center gap-1 mb-1.5">
              <GitBranch className="h-3 w-3" />
              Alternative Paths
            </p>
            <ul className="space-y-1">
              {challengeMode.alternativeDecisions.map((item, i) => (
                <li key={i} className="text-[10px] text-muted-foreground leading-relaxed flex gap-1.5">
                  <span className="mt-0.5 shrink-0 text-blue-500">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {challengeMode.missingInformation.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold text-purple-500 flex items-center gap-1 mb-1.5">
              <HelpCircle className="h-3 w-3" />
              Missing Information
            </p>
            <ul className="space-y-1">
              {challengeMode.missingInformation.map((item, i) => (
                <li key={i} className="text-[10px] text-muted-foreground leading-relaxed flex gap-1.5">
                  <span className="mt-0.5 shrink-0 text-purple-500">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {challengeMode.whatWouldChangeRecommendation.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold text-emerald-500 flex items-center gap-1 mb-1.5">
              <Lightbulb className="h-3 w-3" />
              What Would Change This
            </p>
            <ul className="space-y-1">
              {challengeMode.whatWouldChangeRecommendation.map((item, i) => (
                <li key={i} className="text-[10px] text-muted-foreground leading-relaxed flex gap-1.5">
                  <span className="mt-0.5 shrink-0 text-emerald-500">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function TreeNode({ node, isActive, isExpanded, hasChildren, onToggle, onSelect }: TreeNodeProps) {
  const [isChallengeOpen, setIsChallengeOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const isRoot = node.id === "root";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      className="relative z-10"
    >
      <SurfaceCard
        title=""
        onClick={onSelect}
        className={cn(
          "w-72 p-4 shadow-md transition-all duration-200 cursor-pointer",
          isActive ? "ring-2 ring-primary border-primary shadow-lg" : "hover:border-primary/50",
          isRoot && "border-primary/50 bg-primary/5",
          !isRoot && impactBorderColors[node.impact]
        )}
      >
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
                <Badge variant="outline" className="uppercase text-[9px] tracking-wider bg-background shrink-0">
                  {node.id === "root" ? "Decision" : node.children.length > 0 ? "Strategy" : "Outcome"}
                </Badge>
                <span className={cn("text-[9px] font-semibold px-1.5 py-0.5 rounded", impactColors[node.impact])}>
                  {node.impact} impact
                </span>
              </div>
              <h3 className="text-sm font-bold leading-tight">{node.title}</h3>
            </div>
            <ConfidenceBadge score={node.confidence} className="scale-90 origin-top-right shrink-0" />
          </div>

          {/* Description */}
          <p className="text-xs text-muted-foreground line-clamp-3">{node.description}</p>

          {/* Reasoning */}
          <div className="rounded-md bg-muted/40 px-2.5 py-2">
            <p className="text-[10px] font-semibold text-foreground/70 flex items-center gap-1 mb-1">
              <Zap className="h-2.5 w-2.5 text-primary" />
              AI Reasoning
            </p>
            <p className="text-[10px] text-muted-foreground leading-relaxed line-clamp-3">{node.reasoning}</p>
          </div>

          {/* Metrics Row */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/50">
            {node.risks.length > 0 && (
              <div className="flex items-center gap-1 text-[10px] font-medium text-destructive">
                <AlertTriangle className="h-3 w-3" />
                {node.risks.length} {node.risks.length === 1 ? "Risk" : "Risks"}
              </div>
            )}
            {node.opportunities.length > 0 && (
              <div className="flex items-center gap-1 text-[10px] font-medium text-emerald-500">
                <TrendingUp className="h-3 w-3" />
                {node.opportunities.length} {node.opportunities.length === 1 ? "Opp" : "Opps"}
              </div>
            )}
            {node.estimatedCost && (
              <div className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground">
                <DollarSign className="h-3 w-3" />
                <span className="truncate max-w-[80px]">{node.estimatedCost}</span>
              </div>
            )}
            {node.estimatedTimeline && (
              <div className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span className="truncate max-w-[80px]">{node.estimatedTimeline}</span>
              </div>
            )}
          </div>

          {/* Recommendation */}
          {node.recommendation && (
            <div className="flex items-start gap-1.5 rounded-md bg-primary/5 border border-primary/10 px-2.5 py-2">
              <Target className="h-3 w-3 text-primary mt-0.5 shrink-0" />
              <p className="text-[10px] text-foreground/80 leading-relaxed">{node.recommendation}</p>
            </div>
          )}

          {/* Expandable Details */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsDetailOpen(!isDetailOpen);
            }}
            className="w-full flex items-center justify-between text-[10px] font-medium text-muted-foreground hover:text-foreground transition-colors pt-1"
          >
            <span className="flex items-center gap-1">
              <Info className="h-3 w-3" />
              View risks, opportunities & assumptions
            </span>
            {isDetailOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
          </button>

          <AnimatePresence>
            {isDetailOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden space-y-2"
              >
                {node.risks.length > 0 && (
                  <div>
                    <p className="text-[10px] font-semibold text-destructive mb-1">Risks</p>
                    <ul className="space-y-0.5">
                      {node.risks.map((r, i) => (
                        <li key={i} className="text-[10px] text-muted-foreground flex gap-1.5">
                          <AlertTriangle className="h-2.5 w-2.5 mt-0.5 shrink-0 text-destructive" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {node.opportunities.length > 0 && (
                  <div>
                    <p className="text-[10px] font-semibold text-emerald-500 mb-1">Opportunities</p>
                    <ul className="space-y-0.5">
                      {node.opportunities.map((o, i) => (
                        <li key={i} className="text-[10px] text-muted-foreground flex gap-1.5">
                          <TrendingUp className="h-2.5 w-2.5 mt-0.5 shrink-0 text-emerald-500" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {node.assumptions.length > 0 && (
                  <div>
                    <p className="text-[10px] font-semibold text-amber-500 mb-1">Assumptions</p>
                    <ul className="space-y-0.5">
                      {node.assumptions.map((a, i) => (
                        <li key={i} className="text-[10px] text-muted-foreground flex gap-1.5">
                          <Lightbulb className="h-2.5 w-2.5 mt-0.5 shrink-0 text-amber-500" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Challenge Mode Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsChallengeOpen(!isChallengeOpen);
            }}
            className={cn(
              "w-full flex items-center justify-between rounded-md px-2.5 py-1.5 text-[10px] font-semibold transition-colors border",
              isChallengeOpen
                ? "bg-amber-500/10 text-amber-500 border-amber-500/30"
                : "bg-muted/40 text-muted-foreground border-transparent hover:bg-amber-500/5 hover:text-amber-500 hover:border-amber-500/20"
            )}
          >
            <span className="flex items-center gap-1.5">
              <Brain className="h-3 w-3" />
              Challenge this branch
            </span>
            {isChallengeOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
          </button>

          <AnimatePresence>
            {isChallengeOpen && <ChallengePanel challengeMode={node.challengeMode} />}
          </AnimatePresence>
        </div>

        {/* Expand/Collapse Children Toggle */}
        {hasChildren && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex h-6 w-6 items-center justify-center rounded-full border bg-background shadow-sm hover:bg-muted transition-colors z-20"
          >
            {isExpanded ? (
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
            )}
          </button>
        )}
      </SurfaceCard>
    </motion.div>
  );
}
