"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Frown } from "lucide-react";
import { DecisionCard } from "./decision-card";
import type { HubDecision } from "@/lib/mock-data/decisions";

type DecisionListProps = {
  decisions: HubDecision[];
};

export function DecisionList({ decisions }: DecisionListProps) {
  if (decisions.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/60 bg-card/30 py-24 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground/50">
          <Frown className="h-8 w-8" />
        </div>
        <h3 className="mt-6 text-xl font-semibold tracking-tight">No decisions found</h3>
        <p className="mt-2 max-w-sm text-center text-sm text-muted-foreground leading-relaxed">
          We couldn&apos;t find any decisions matching your current filters. Try adjusting your search criteria.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout">
        {decisions.map((decision, index) => (
          <DecisionCard key={decision.id} decision={decision} index={index} />
        ))}
      </AnimatePresence>
    </div>
  );
}
