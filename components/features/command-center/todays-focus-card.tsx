"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Target, ArrowUpRight } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { Button } from "@/components/design-system/ui/button";
import { Badge } from "@/components/design-system/ui/badge";
import { ConfidenceBadge } from "@/components/design-system/badges/confidence-badge";
import type { MockDecision } from "@/lib/mock-data/dashboard";
import { cn } from "@/lib/utils";

type TodaysFocusCardProps = {
  decision: MockDecision;
  className?: string;
};

export function TodaysFocusCard({ decision, className }: TodaysFocusCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
      className={cn("group", className)}
    >
      <SurfaceCard
        title={
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Target className="h-3.5 w-3.5" />
            </span>
            <span className="font-semibold">Today&apos;s Focus</span>
          </div>
        }
        accentBorder
        className="relative overflow-hidden border-primary/20 bg-gradient-to-b from-card to-card/50 shadow-md transition-all duration-300 hover:shadow-lg"
      >
        {/* Subtle background glow */}
        <div className="absolute right-0 top-0 -mr-16 -mt-16 h-48 w-48 rounded-full bg-primary/5 blur-3xl transition-all duration-500 group-hover:bg-primary/10" aria-hidden="true" />

        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4 lg:w-2/3">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Current Decision</p>
              <h3 className="text-2xl font-bold tracking-tight">{decision.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-primary/70" />
                <span>Est. Time: <span className="font-medium text-foreground">15 mins</span></span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <ArrowUpRight className="h-4 w-4 text-green-500" />
                <span>Business Impact: <span className="font-medium text-green-600 dark:text-green-400">High</span></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Confidence:</span>
                <ConfidenceBadge score={85} />
              </div>
            </div>
          </div>

          <div className="flex shrink-0 lg:w-1/3 lg:justify-end">
            <Button size="lg" className="w-full shadow-sm transition-transform group-hover:scale-[1.02] lg:w-auto" asChild>
              <Link href={decision.href}>
                Continue Decision
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </SurfaceCard>
    </motion.div>
  );
}
