"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ListChecks } from "lucide-react";
import { DecisionCard } from "@/components/design-system/cards/decision-card";
import { EmptyState } from "@/components/design-system/feedback/empty-state";
import { SectionLayout } from "@/components/design-system/layout/page-layout";
import { Button } from "@/components/design-system/ui/button";
import type { MockDecision } from "@/lib/mock-data/dashboard";

type ActiveDecisionsSectionProps = {
  decisions: MockDecision[];
  className?: string;
};

export function ActiveDecisionsSection({
  decisions,
  className,
}: ActiveDecisionsSectionProps) {
  return (
    <SectionLayout
      title="Active Decisions"
      description={`${decisions.length} decision${decisions.length !== 1 ? "s" : ""} in progress`}
      className={className}
    >
      {decisions.length === 0 ? (
        <EmptyState
          icon={ListChecks}
          title="No active decisions"
          description="Start a new decision to see it here. Your AI mentor will guide you through each step."
          actionLabel="Start a Decision"
          onAction={() => {
            window.location.href = "/decisions/new";
          }}
        />
      ) : (
        <div className="space-y-3" role="list" aria-label="Active decisions">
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
          <Link href="/decisions">View all decisions</Link>
        </Button>
      </div>
    </SectionLayout>
  );
}
