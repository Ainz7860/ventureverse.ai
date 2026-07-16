"use client";

import { motion } from "framer-motion";
import {
  ListChecks,
  CheckCircle2,
  Lightbulb,
  Trophy,
  FlaskConical,
  type LucideIcon,
} from "lucide-react";
import { SectionLayout } from "@/components/design-system/layout/page-layout";
import { cn } from "@/lib/utils";
import type { ActivityItem } from "@/lib/mock-data/dashboard";

type ActivityTimelineProps = {
  items: ActivityItem[];
  className?: string;
};

const iconMap: Record<string, LucideIcon> = {
  ListChecks,
  CheckCircle2,
  Lightbulb,
  Trophy,
  FlaskConical,
};

const iconColorMap: Record<ActivityItem["type"], string> = {
  decision_created: "bg-info/10 text-info",
  decision_completed: "bg-success/10 text-success",
  insight_unlocked: "bg-warning/10 text-warning",
  achievement_earned: "bg-brand-accent/10 text-brand-accent",
  simulation_run: "bg-primary/10 text-primary",
};

function TimelineItem({
  item,
  index,
  isLast,
}: {
  item: ActivityItem;
  index: number;
  isLast: boolean;
}) {
  const Icon = iconMap[item.icon] ?? ListChecks;
  const colorClass = iconColorMap[item.type];

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.07, ease: "easeOut" }}
      className="relative flex gap-3"
    >
      {/* Vertical line connector */}
      {!isLast && (
        <div
          className="absolute left-[18px] top-9 h-[calc(100%-4px)] w-px bg-border"
          aria-hidden="true"
        />
      )}

      {/* Icon */}
      <div
        className={cn(
          "relative z-10 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
          colorClass,
        )}
        aria-hidden="true"
      >
        <Icon className="h-4 w-4" />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1 pb-5">
        <p className="text-body-sm font-medium leading-snug">{item.title}</p>
        <p className="mt-0.5 text-caption text-muted-foreground">
          {item.description}
        </p>
        <time className="mt-1 block text-caption text-muted-foreground/70">
          {item.timestamp}
        </time>
      </div>
    </motion.div>
  );
}

export function ActivityTimeline({ items, className }: ActivityTimelineProps) {
  return (
    <SectionLayout title="Recent Activity" className={className}>
      <div
        className="rounded-lg border bg-card p-4"
        role="log"
        aria-label="Recent activity timeline"
        aria-live="polite"
      >
        {items.length === 0 ? (
          <p className="py-6 text-center text-body-sm text-muted-foreground">
            No activity yet. Start your first decision to see your history here.
          </p>
        ) : (
          <div className="space-y-0">
            {items.map((item, i) => (
              <TimelineItem
                key={item.id}
                item={item}
                index={i}
                isLast={i === items.length - 1}
              />
            ))}
          </div>
        )}
      </div>
    </SectionLayout>
  );
}
