"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Sparkles,
  Calendar,
  Activity,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/design-system/ui/button";
import { Badge } from "@/components/design-system/ui/badge";
import { cn } from "@/lib/utils";

type WelcomeHeaderProps = {
  businessName?: string;
  persona?: string;
  stage?: string;
  healthScore?: number;
  confidenceScore?: number;
  className?: string;
};

const stageLabel: Record<string, string> = {
  exploring: "Exploring",
  project: "Class Project",
  side: "Side Idea",
  idea: "Idea Stage",
  validating: "Validating",
  prelaunch: "Pre-launch",
  preseed: "Pre-seed",
  seed: "Seed Stage",
  growth: "Growth Stage",
  running: "Running Ops",
  stable: "Stable & Profitable",
  growing: "Ready to Grow",
};

const personaLabel: Record<string, string> = {
  student: "Student",
  aspiring: "Aspiring Entrepreneur",
  founder: "Startup Founder",
  smb: "Small Business Owner",
};

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function formatDate(): string {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function WelcomeHeader({
  businessName,
  persona,
  stage,
  healthScore = 0,
  confidenceScore = 0,
  className,
}: WelcomeHeaderProps) {
  const greeting = getGreeting();
  const displayName = businessName || "Your Business";
  const displayPersona = persona ? personaLabel[persona] : undefined;
  const displayStage = stage ? stageLabel[stage] : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn("relative overflow-hidden rounded-2xl bg-card border shadow-sm p-6 sm:p-8", className)}
    >
      {/* Background gradients */}
      <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 h-48 w-48 rounded-full bg-brand-accent/5 blur-3xl" aria-hidden="true" />

      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-4">
          {/* AI Status & Date */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border bg-background/50 px-3 py-1 shadow-sm backdrop-blur-md">
              <div className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500"></span>
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">AI Systems Online</span>
            </div>
            <div className="flex items-center gap-1.5 text-caption text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <time dateTime={new Date().toISOString()}>{formatDate()}</time>
            </div>
          </div>

          {/* Greeting & Name */}
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{greeting},</p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {displayName}
            </h1>
          </div>

          {/* Stage + Persona chips */}
          {(displayStage || displayPersona) && (
            <div className="flex flex-wrap gap-2">
              {displayPersona && (
                <Badge variant="outline" className="bg-background/50 backdrop-blur-md">
                  {displayPersona}
                </Badge>
              )}
              {displayStage && (
                <Badge variant="secondary" className="bg-secondary/50 backdrop-blur-md">
                  {displayStage}
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Right side: Scores and CTA */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
          <div className="flex items-center gap-4 rounded-xl border bg-background/40 p-3 shadow-inner backdrop-blur-md">
            <div className="flex items-center gap-3 pr-4 border-r">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Health</p>
                <p className="text-lg font-bold leading-none">{healthScore}<span className="text-sm font-normal text-muted-foreground">/100</span></p>
              </div>
            </div>
            <div className="flex items-center gap-3 pl-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-accent/10 text-brand-accent">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Confidence</p>
                <p className="text-lg font-bold leading-none">{confidenceScore}%</p>
              </div>
            </div>
          </div>

          <Button size="lg" className="w-full sm:w-auto shadow-md group" asChild>
            <Link href="/decisions/1">
              <Sparkles className="mr-2 h-4 w-4 text-primary-foreground/80 transition-transform group-hover:scale-110" />
              Continue Current Decision
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
