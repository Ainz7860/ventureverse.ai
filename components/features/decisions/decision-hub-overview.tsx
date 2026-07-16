"use client";

import { motion } from "framer-motion";
import { Brain, CheckCircle2, Archive, Activity, TrendingUp } from "lucide-react";
import { ConfidenceBadge } from "@/components/design-system/badges/confidence-badge";
import { AnimatedCounter } from "@/components/design-system/data/animated-counter";
import type { DecisionHubStats } from "@/lib/mock-data/decisions";
import { cn } from "@/lib/utils";

type DecisionHubOverviewProps = {
  stats: DecisionHubStats;
  className?: string;
};

const overviewStats = [
  {
    key: "totalActive" as const,
    label: "Active",
    icon: Activity,
    color: "215 100% 60%",
  },
  {
    key: "totalCompleted" as const,
    label: "Completed",
    icon: CheckCircle2,
    color: "152 80% 42%",
  },
  {
    key: "totalArchived" as const,
    label: "Archived",
    icon: Archive,
    color: "240 8% 55%",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 300, damping: 26 },
  },
};

export function DecisionHubOverview({ stats, className }: DecisionHubOverviewProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className={cn("space-y-4", className)}
    >
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {overviewStats.map((stat) => (
          <motion.div
            key={stat.key}
            variants={cardVariants}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="glow-card group p-4 cursor-default"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `hsl(${stat.color} / 0.12)`,
                    border: `1px solid hsl(${stat.color} / 0.25)`,
                    boxShadow: `0 0 12px -4px hsl(${stat.color} / 0.4)`,
                  }}
                >
                  <stat.icon
                    className="h-4 w-4"
                    style={{ color: `hsl(${stat.color})` }}
                  />
                </div>
                <TrendingUp
                  className="h-3 w-3 opacity-20 group-hover:opacity-50 transition-opacity"
                  style={{ color: `hsl(${stat.color})` }}
                />
              </div>
              <div
                className="text-3xl font-bold tracking-tight mb-0.5"
                style={{ color: `hsl(${stat.color})` }}
              >
                <AnimatedCounter value={stats[stat.key] as number} />
              </div>
              <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
            </div>
          </motion.div>
        ))}

        {/* Confidence card */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="glow-card group p-4 cursor-default"
          style={{ "--glow-color": "268 90% 65%" } as React.CSSProperties}
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "hsl(268 90% 65% / 0.12)",
                  border: "1px solid hsl(268 90% 65% / 0.25)",
                  boxShadow: "0 0 12px -4px hsl(268 90% 65% / 0.4)",
                }}
              >
                <Brain className="h-4 w-4" style={{ color: "hsl(268 90% 65%)" }} />
              </div>
            </div>
            <div className="mt-1">
              <ConfidenceBadge score={stats.averageConfidence} />
            </div>
            <p className="text-xs text-muted-foreground font-medium mt-1.5">Avg Confidence</p>
          </div>
        </motion.div>
      </div>

      {/* AI Mentor insight banner */}
      <motion.div
        variants={cardVariants}
        className="relative overflow-hidden rounded-xl p-5"
        style={{
          background: "linear-gradient(135deg, hsl(215 100% 60% / 0.08) 0%, hsl(268 90% 65% / 0.05) 100%)",
          border: "1px solid hsl(215 100% 60% / 0.2)",
        }}
      >
        {/* Top glow line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent, hsl(215 100% 60% / 0.6), hsl(268 90% 65% / 0.4), transparent)",
          }}
          aria-hidden="true"
        />

        {/* Radial glow */}
        <div
          className="absolute right-0 top-0 h-32 w-48 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at top right, hsl(268 90% 65% / 0.1) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-start gap-4">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
            style={{
              background: "hsl(215 100% 60% / 0.12)",
              border: "1px solid hsl(215 100% 60% / 0.3)",
              boxShadow: "0 0 20px -6px hsl(215 100% 60% / 0.5)",
            }}
          >
            <Brain className="h-5 w-5 text-primary" />
          </motion.div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-primary tracking-tight">AI Mentor Insight</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{stats.aiRecommendation}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
