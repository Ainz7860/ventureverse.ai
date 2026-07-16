"use client";

import { motion } from "framer-motion";
import { BookOpen, TrendingUp } from "lucide-react";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { SectionLayout } from "@/components/design-system/layout/page-layout";
import { Badge } from "@/components/design-system/ui/badge";
import type { BusinessTip } from "@/lib/mock-data/dashboard";
import { cn } from "@/lib/utils";

type BusinessTipCardProps = {
  tip: BusinessTip;
  className?: string;
};

export function BusinessTipCard({ tip, className }: BusinessTipCardProps) {
  return (
    <SectionLayout title="AI Growth Opportunity" className={className}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
      >
        <SurfaceCard
          title={
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent">
                <TrendingUp className="h-3.5 w-3.5" />
              </span>
              <span className="font-semibold text-brand-accent">{tip.title}</span>
            </div>
          }
          className="relative overflow-hidden border-brand-accent/20 bg-gradient-to-br from-card to-brand-accent/5 transition-all duration-300 hover:shadow-md"
        >
          <div className="absolute -left-12 -bottom-12 h-32 w-32 rounded-full bg-brand-accent/10 blur-2xl" aria-hidden="true" />
          <div className="relative z-10 space-y-4 pt-2">
            <p className="text-sm leading-relaxed text-muted-foreground">{tip.body}</p>
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <Badge variant="secondary" className="bg-background/50 font-medium text-xs">
                {tip.category}
              </Badge>
            </div>
          </div>
        </SurfaceCard>
      </motion.div>
    </SectionLayout>
  );
}
