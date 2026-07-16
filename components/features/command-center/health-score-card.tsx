"use client";

import { useEffect, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, Activity } from "lucide-react";
import { Progress } from "@/components/design-system/ui/progress";
import { SurfaceCard } from "@/components/design-system/cards/surface-card";
import { ConfidenceBadge } from "@/components/design-system/badges/confidence-badge";
import { SectionLayout } from "@/components/design-system/layout/page-layout";
import type { BusinessHealth, HealthMetric } from "@/lib/mock-data/dashboard";
import { cn } from "@/lib/utils";

// Animated counter component
function AnimatedCounter({ value, colorClass }: { value: number; colorClass: string }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    
    let totalDuration = 1500;
    let incrementTime = (totalDuration / end) * 2;
    
    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);
    
    return () => clearInterval(timer);
  }, [value]);

  return <span className={cn("text-3xl font-bold tabular-nums tracking-tighter", colorClass)}>{count}</span>;
}


type HealthScoreCardProps = {
  health: BusinessHealth;
  className?: string;
};

const trendConfig = {
  up: { icon: TrendingUp, label: "Improving", color: "text-success" },
  down: { icon: TrendingDown, label: "Declining", color: "text-destructive" },
  stable: { icon: Minus, label: "Stable", color: "text-muted-foreground" },
};

function getScoreColor(score: number): string {
  if (score >= 75) return "text-success";
  if (score >= 50) return "text-warning";
  return "text-destructive";
}

function getProgressColor(score: number): string {
  if (score >= 75) return "bg-success";
  if (score >= 50) return "bg-warning";
  return "bg-destructive";
}

function MetricRow({ metric, index }: { metric: HealthMetric; index: number }) {
  const trend = trendConfig[metric.trend];
  const TrendIcon = trend.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay: 0.05 + index * 0.06, ease: "easeOut" }}
      className="space-y-1.5"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-body-sm font-medium">{metric.label}</span>
          <TrendIcon
            className={cn("h-3.5 w-3.5", trend.color)}
            aria-label={trend.label}
          />
        </div>
        <span
          className={cn("font-mono text-sm font-semibold tabular-nums", getScoreColor(metric.score))}
          aria-label={`${metric.label} score: ${metric.score} out of 100`}
        >
          {metric.score}
        </span>
      </div>
      <Progress
        value={metric.score}
        className="h-1.5"
        indicatorClassName={getProgressColor(metric.score)}
        aria-label={`${metric.label}: ${metric.score}%`}
      />
      <p className="text-caption text-muted-foreground">{metric.description}</p>
    </motion.div>
  );
}

export function HealthScoreCard({ health, className }: HealthScoreCardProps) {
  return (
    <SectionLayout title="Business Health" className={className}>
      <SurfaceCard
        title="Health Overview"
        accentBorder
        badge={<ConfidenceBadge score={health.confidence} />}
      >
        {/* Overall score hero */}
        <div
          className="mb-8 flex items-center gap-6 rounded-xl border border-primary/10 bg-gradient-to-br from-card to-card/50 p-5 shadow-sm"
          aria-label={`Overall business health score: ${health.overall} out of 100`}
        >
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center" aria-hidden="true">
            {/* Background Circle */}
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="8"
                className="text-muted/30"
              />
              {/* Animated Foreground Circle */}
              <motion.circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                className={getScoreColor(health.overall)}
                initial={{ strokeDasharray: "251.2", strokeDashoffset: "251.2" }}
                whileInView={{ strokeDashoffset: 251.2 - (251.2 * health.overall) / 100 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <AnimatedCounter value={health.overall} colorClass={getScoreColor(health.overall)} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <Activity className={cn("h-4 w-4", getScoreColor(health.overall))} />
              <p className="text-overline text-muted-foreground">Overall Health</p>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Based on {health.metrics.length} key business dimensions. 
              <span className="mt-1 block font-medium text-foreground">
                Your business is operating normally.
              </span>
            </p>
          </div>
        </div>

        {/* Individual metrics */}
        <div className="space-y-4" role="list" aria-label="Business health metrics">
          {health.metrics.map((metric, i) => (
            <div key={metric.id} role="listitem">
              <MetricRow metric={metric} index={i} />
            </div>
          ))}
        </div>
      </SurfaceCard>
    </SectionLayout>
  );
}
