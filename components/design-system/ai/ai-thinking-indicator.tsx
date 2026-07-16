"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type AIThinkingIndicatorProps = {
  label?: string;
  className?: string;
  variant?: "default" | "compact";
};

export function AIThinkingIndicator({
  label = "Analyzing your decision...",
  className,
  variant = "default",
}: AIThinkingIndicatorProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center gap-3",
        variant === "compact" ? "text-xs" : "text-body-sm",
        "text-muted-foreground",
        className,
      )}
    >
      <div className="relative flex h-8 w-8 items-center justify-center" aria-hidden="true">
        <motion.span
          className="absolute inset-0 rounded-full border border-primary/25"
          animate={reduceMotion ? undefined : { scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute inset-1 rounded-full bg-primary/10"
          animate={reduceMotion ? undefined : { opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <Sparkles className="relative h-3.5 w-3.5 text-primary" />
      </div>
      <div className="flex flex-col gap-1">
        <span className="font-medium text-foreground/80">{label}</span>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-1 w-1 rounded-full bg-primary/60"
              animate={reduceMotion ? undefined : { opacity: [0.2, 1, 0.2], scale: [0.8, 1.1, 0.8] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
