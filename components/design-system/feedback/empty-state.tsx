"use client";

import { type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/design-system/ui/button";
import { fadeUpVariants } from "@/lib/design-system/motion";

type EmptyStateProps = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction, className }: EmptyStateProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={reduceMotion ? undefined : fadeUpVariants}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "show"}
      className={cn("flex flex-col items-center justify-center px-4 py-14 text-center", className)}
    >
      {Icon ? (
        <motion.div 
          className="relative mb-6"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl" aria-hidden="true" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-card shadow-sm before:absolute before:inset-0 before:rounded-2xl before:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)] overflow-hidden">
            <Icon className="h-7 w-7 text-primary/70" aria-hidden="true" />
          </div>
        </motion.div>
      ) : null}
      <h3 className="text-h3 font-semibold tracking-tight">{title}</h3>
      {description ? (
        <p className="mt-2 max-w-sm text-body-sm text-muted-foreground leading-relaxed">{description}</p>
      ) : null}
      {actionLabel && onAction ? (
        <Button className="mt-6 shadow-sm" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </motion.div>
  );
}
