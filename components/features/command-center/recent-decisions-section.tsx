"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { History } from "lucide-react";
import { DecisionCard } from "@/components/design-system/cards/decision-card";
import { EmptyState } from "@/components/design-system/feedback/empty-state";
import { SectionLayout } from "@/components/design-system/layout/page-layout";
import { Button } from "@/components/design-system/ui/button";
import type { MockDecision } from "@/lib/mock-data/dashboard";

type RecentDecisionsSectionProps = {
  decisions: MockDecision[];
  className?: string;
};

export function RecentDecisionsSection({
  decisions,
  className,
}: RecentDecisionsSectionProps) {
  return (
    <SectionLayout
      title="Recent Decisions"
      description="Completed and resolved decisions"
      className={className}
    >
      {decisions.length === 0 ? (
        <EmptyState
          icon={History}
          title="No completed decisions yet"
          description="Your resolved decisions will appear here."
        />
      ) : (
        <div className="space-y-3" role="list" aria-label="Recent decisions">
          {decisions.map((decision, i) => (
            <motion.div
              key={decision.id}
              role="listitem"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.07, ease: "easeOut" }}
            >
              <DecisionCard
                title={decision.title}
                type={decision.type}
                state={decision.state}
                updatedAt={decision.updatedAt}
                href={decision.href}
              />
            </motion.div>
          ))}
        </div>
      )}

      <div className="mt-4 flex justify-end">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/decisions">Full history</Link>
        </Button>
      </div>
    </SectionLayout>
  );
}
