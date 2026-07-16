"use client";

import { motion } from "framer-motion";
import { Trophy, Star, Zap, Target, Flame, Medal, Lock } from "lucide-react";
import { SectionLayout } from "@/components/design-system/layout/page-layout";
import { Badge } from "@/components/design-system/ui/badge";
import { cn } from "@/lib/utils";
import type { Achievement } from "@/lib/mock-data/dashboard";

type AchievementsSectionProps = {
  achievements: Achievement[];
  className?: string;
};

const iconMap = { Trophy, Star, Zap, Target, Flame, Medal };

function AchievementChip({
  achievement,
  index,
}: {
  achievement: Achievement;
  index: number;
}) {
  const Icon = iconMap[achievement.icon] ?? Trophy;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay: 0.05 + index * 0.06, ease: "easeOut" }}
      whileHover={achievement.earned ? { scale: 1.04 } : undefined}
      className={cn(
        "flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-colors",
        achievement.earned
          ? "border-primary/20 bg-primary/5"
          : "border-border bg-muted/30 opacity-50",
      )}
      aria-label={
        achievement.earned
          ? `Achievement earned: ${achievement.title} — ${achievement.description}`
          : `Achievement locked: ${achievement.title} — ${achievement.description}`
      }
      role="img"
    >
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full",
          achievement.earned
            ? "bg-primary/10 text-primary"
            : "bg-muted text-muted-foreground",
        )}
        aria-hidden="true"
      >
        {achievement.earned ? (
          <Icon className="h-5 w-5" />
        ) : (
          <Lock className="h-4 w-4" />
        )}
      </div>
      <div className="space-y-0.5">
        <p className="text-caption font-semibold leading-snug">{achievement.title}</p>
        <p className="text-[11px] leading-tight text-muted-foreground">
          {achievement.description}
        </p>
        {achievement.earned && achievement.earnedAt && (
          <Badge variant="success" className="mt-1 text-[10px]">
            {achievement.earnedAt}
          </Badge>
        )}
      </div>
    </motion.div>
  );
}

export function AchievementsSection({
  achievements,
  className,
}: AchievementsSectionProps) {
  const earned = achievements.filter((a) => a.earned).length;

  return (
    <SectionLayout
      title="Achievements"
      description={`${earned} of ${achievements.length} unlocked`}
      className={className}
    >
      <div
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6"
        role="list"
        aria-label="Achievements"
      >
        {achievements.map((achievement, i) => (
          <div key={achievement.id} role="listitem">
            <AchievementChip achievement={achievement} index={i} />
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
