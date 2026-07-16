"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type AmbientBackgroundProps = {
  className?: string;
  intensity?: "subtle" | "medium";
};

export function AmbientBackground({ className, intensity = "subtle" }: AmbientBackgroundProps) {
  const reduceMotion = useReducedMotion();
  const opacity = intensity === "medium" ? 0.7 : 0.5;

  return (
    <div
      className={cn("pointer-events-none fixed inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      {/* Primary orb — top left */}
      <motion.div
        className="ambient-orb ambient-orb-primary absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full"
        style={{ opacity }}
        animate={reduceMotion ? undefined : { x: [0, 40, 0], y: [0, 25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Accent orb — top right */}
      <motion.div
        className="ambient-orb ambient-orb-accent absolute -right-40 -top-20 h-[440px] w-[440px] rounded-full"
        style={{ opacity: opacity * 0.85 }}
        animate={reduceMotion ? undefined : { x: [0, -30, 0], y: [0, 35, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Secondary orb — bottom center */}
      <motion.div
        className="ambient-orb ambient-orb-secondary absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full"
        style={{ opacity: opacity * 0.65 }}
        animate={reduceMotion ? undefined : { x: [0, 22, 0], y: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />

      {/* Accent orb — bottom right */}
      <motion.div
        className="ambient-orb ambient-orb-primary absolute -bottom-20 -right-20 h-[320px] w-[320px] rounded-full"
        style={{ opacity: opacity * 0.45 }}
        animate={reduceMotion ? undefined : { x: [0, -18, 0], y: [0, -14, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 6 }}
      />

      {/* Gradient fade overlay — ensures content readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background/80" />
    </div>
  );
}
