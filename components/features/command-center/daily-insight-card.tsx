"use client";

import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { SectionLayout } from "@/components/design-system/layout/page-layout";
import { useOverlayStore } from "@/stores/overlay-store";
import { Button } from "@/components/design-system/ui/button";
import type { DailyInsight } from "@/lib/mock-data/dashboard";
import { cn } from "@/lib/utils";

type DailyInsightCardProps = {
  insight: DailyInsight;
  className?: string;
};

export function DailyInsightCard({ insight, className }: DailyInsightCardProps) {
  const { openOverlay } = useOverlayStore();

  return (
    <SectionLayout title="AI Insight of the Day" className={className}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <SurfaceCard
          title={
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Lightbulb className="h-3.5 w-3.5" />
              </span>
              <span className="font-semibold text-primary">{insight.title}</span>
            </div>
          }
          className="relative overflow-hidden border-primary/20 bg-gradient-to-br from-card to-primary/5 transition-all duration-300 hover:shadow-md"
        >
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl" aria-hidden="true" />
          <div className="relative z-10 space-y-4 pt-2">
            <p className="text-lg font-medium leading-relaxed tracking-tight">{insight.body}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Source: {insight.source}</span>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 text-sm"
                onClick={() => openOverlay("assist")}
                aria-label="Ask AI mentor about this insight"
              >
                Ask my mentor
              </Button>
            </div>
          </div>
        </SurfaceCard>
      </motion.div>
    </SectionLayout>
  );
}
