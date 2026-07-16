"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Target, Calendar } from "lucide-react";
import { Badge } from "@/components/design-system/ui/badge";
import { Button } from "@/components/design-system/ui/button";
import { ConfidenceBadge } from "@/components/design-system/badges/confidence-badge";
import type { HubDecision } from "@/lib/mock-data/decisions";
import { cn } from "@/lib/utils";

type DecisionCardProps = {
  decision: HubDecision;
  index: number;
};

const statusLabels: Record<string, string> = {
  draft: "Draft",
  in_progress: "In Progress",
  review: "Needs Review",
  completed: "Completed",
  archived: "Archived",
};

const statusColors: Record<string, string> = {
  draft: "240 8% 55%",
  in_progress: "215 100% 60%",
  review: "35 100% 52%",
  completed: "152 80% 42%",
  archived: "240 8% 55%",
};

export function DecisionCard({ decision, index }: DecisionCardProps) {
  const isHighImpact = decision.estimatedImpact === "critical" || decision.estimatedImpact === "high";
  const statusColor = statusColors[decision.status] || "215 100% 60%";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 24, delay: index * 0.05 }}
      layout
      className="group relative"
    >
      <div
        className="premium-card relative overflow-hidden p-6 transition-all duration-300"
        style={{
          background: "hsl(var(--card))",
          borderColor: "hsl(var(--border))",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor = `hsl(${statusColor} / 0.4)`;
          (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 40px -8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 24px -8px hsl(${statusColor} / 0.25)`;
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor = "hsl(var(--border))";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-sm), inset 0 1px 0 0 rgba(255, 255, 255, 0.06), inset 0 0 0 1px rgba(255, 255, 255, 0.03)";
        }}
      >
        {/* Subtle radial glow matching status color */}
        <div
          className="absolute -right-20 -top-20 h-64 w-64 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle, hsl(${statusColor} / 0.08) 0%, transparent 70%)`,
            filter: "blur(20px)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-4 sm:max-w-[75%]">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  className="font-semibold tracking-wider text-[10px] uppercase shadow-sm"
                  style={{
                    background: `hsl(${statusColor} / 0.15)`,
                    color: `hsl(${statusColor})`,
                    border: `1px solid hsl(${statusColor} / 0.3)`,
                  }}
                >
                  {statusLabels[decision.status]}
                </Badge>
                <Badge variant="outline" className="bg-background/50 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">
                  {decision.area}
                </Badge>
                <Badge variant="secondary" className="bg-muted/50 text-[10px] uppercase tracking-wider font-semibold">
                  {decision.category}
                </Badge>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                {decision.title}
              </h3>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 opacity-70" />
                <span className="font-medium">Updated {new Date(decision.updatedAt).toLocaleDateString("en-US")}</span>
              </div>
              
              {decision.timeRemaining && decision.status !== "completed" && decision.status !== "archived" && (
                <div className="flex items-center gap-2">
                  <Clock className={cn("h-4 w-4", decision.timeRemaining === "Overdue" ? "text-destructive" : "opacity-70")} />
                  <span className={cn("font-medium", decision.timeRemaining === "Overdue" && "text-destructive")}>
                    {decision.timeRemaining}
                  </span>
                </div>
              )}
              
              <div className="flex items-center gap-2">
                <Target className={cn("h-4 w-4", isHighImpact ? "text-brand-accent" : "opacity-70")} />
                <span className="capitalize">
                  Impact: <span className={cn("font-medium", isHighImpact && "text-brand-accent")}>{decision.estimatedImpact}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-row items-center justify-between sm:flex-col sm:items-end sm:gap-4 shrink-0 mt-2 sm:mt-0">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:hidden">Confidence</span>
              <ConfidenceBadge score={decision.confidence} className="shadow-sm scale-105" />
            </div>
            
            <Button
              size="sm"
              className="w-full sm:w-auto mt-4 sm:mt-0 font-semibold"
              style={{
                background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--brand-accent)))",
                boxShadow: "0 4px 16px -4px hsl(var(--primary) / 0.5)",
              }}
              asChild
            >
              <Link href={decision.href} className="group/btn">
                Continue
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
