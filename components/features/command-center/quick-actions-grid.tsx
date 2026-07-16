"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  PlusCircle,
  FlaskConical,
  Layers,
  BookOpen,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { SectionLayout } from "@/components/design-system/layout/page-layout";
import { Button } from "@/components/design-system/ui/button";
import { cn } from "@/lib/utils";
import type { QuickAction } from "@/lib/mock-data/dashboard";

type QuickActionsGridProps = {
  actions: QuickAction[];
  className?: string;
};

const iconMap: Record<string, LucideIcon> = {
  PlusCircle,
  FlaskConical,
  Layers,
  BookOpen,
  TrendingUp,
};

function ActionTile({
  action,
  index,
}: {
  action: QuickAction;
  index: number;
}) {
  const Icon = iconMap[action.icon] ?? PlusCircle;
  const isPrimary = action.variant === "primary";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: 0.05 + index * 0.06, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="h-full"
    >
      <Button
        variant="secondary"
        asChild
        className={cn(
          "group relative h-auto w-full flex-col items-start gap-3 overflow-hidden rounded-xl border bg-card p-5 text-left shadow-sm transition-all duration-300 hover:shadow-md",
          isPrimary && "border-primary/20 bg-primary/5 hover:border-primary/40 hover:bg-primary/10"
        )}
      >
        <Link href={action.href} aria-label={`${action.label}: ${action.description}`}>
          {/* Subtle hover glow behind icon */}
          <div className="absolute left-5 top-5 -z-10 h-10 w-10 rounded-full bg-primary/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
          
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg shadow-sm transition-transform duration-300 group-hover:scale-110",
              isPrimary
                ? "bg-primary text-primary-foreground shadow-primary/30"
                : "bg-muted text-foreground"
            )}
            aria-hidden="true"
          >
            <Icon className="h-5 w-5" />
          </div>
          <div className="mt-1 space-y-1">
            <p className="text-sm font-semibold tracking-tight">{action.label}</p>
            <p
              className={cn(
                "text-xs leading-relaxed",
                isPrimary ? "text-foreground/80" : "text-muted-foreground"
              )}
            >
              {action.description}
            </p>
          </div>
        </Link>
      </Button>
    </motion.div>
  );
}

export function QuickActionsGrid({ actions, className }: QuickActionsGridProps) {
  return (
    <SectionLayout title="Quick Actions" className={className}>
      <div
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5"
        role="list"
        aria-label="Quick actions"
      >
        {actions.map((action, i) => (
          <div key={action.id} role="listitem">
            <ActionTile action={action} index={i} />
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
